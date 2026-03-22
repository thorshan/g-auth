import { Request } from "express";

interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}
