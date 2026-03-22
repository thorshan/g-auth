import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../model/User.js";
import { asyncHandler } from "../service/asyncHandler.js";
import { Request, Response } from "express";
// import { attempHandler } from "../middleware/authMiddleware.js";

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: "1d",
  });
};

export const registerUser = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;
    const hashedPass = await bcrypt.hash(password, 10);
    const existing = await User.findOne({ email });
    if (existing)
      return res.json({
        success: false,
        message: `User already exist with this : ${email}`,
      });
    const user = await User.create({
      name,
      email,
      password: hashedPass,
      role,
    });

    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token: generateToken(user._id.toString()),
    });
  },
);

export const userAuthentication = asyncHandler(
  async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select(
      "+password +attempts +status +lockUntil",
    );

    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    const currentTime = Date.now();

    if (user.status === "temporary blocked" && currentTime > user.lockUntil) {
      user.status = "active";
      user.attempts = 0;
      user.lockUntil = 0;
      await user.save();
    }

    if (user.status === "temporary blocked") {
      const remaining = Math.ceil((user.lockUntil - currentTime) / 1000);
      return res.status(429).json({
        success: false,
        message: `Account locked. Try again in ${remaining}s!`,
        duration: remaining,
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      user.attempts += 1;

      if (user.attempts >= 10) {
        user.status = "temporary blocked";
        user.lockUntil = currentTime + 60000;
      }

      await user.save();
      return res.status(401).json({
        success: false,
        message: `Invalid Credentials. ${10 - user.attempts} tries left.`,
      });
    }

    user.attempts = 0;
    user.status = "active";
    user.lockUntil = 0;
    await user.save();

    res.json({ success: true, token: generateToken(user._id.toString()) });
  },
);

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user;
  if (!user)
    return res.json({
      success: false,
      message: "User not found",
    });
  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});
