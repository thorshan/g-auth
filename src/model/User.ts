import mongoose from "mongoose";

const userSchema = mongoose.Schema.create(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      trim: true,
      validate: {
        validator: (v: string) => {
          return /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/.test(
            v.trim(),
          );
        },
        message:
          "Password must be at least 8 characters and include a letter, number, and special character.",
      },
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    status: {
      type: String,
      enum: [
        "temporary blocked",
        "deactivated",
        "deleted",
        "blocked",
        "active",
      ],
      default: "active",
    },
    attempts: { type: Number, default: 0 },
    lockUntil: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
