import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

const DB_URI: any = process.env.DB_URI;

export const connectionToDb = () => {
  try {
    if (DB_URI) {
      mongoose.connect(DB_URI);
      console.log(`SERVER : MONGODB IS CONNECTED...`);
    }
  } catch (err) {
    console.error(err);
  }
};
