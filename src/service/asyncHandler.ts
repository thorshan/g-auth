import { Request, Response, NextFunction } from "express";

export const asyncHandler =
  (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

export const attemHandler = (url: string) => {
  let count = 0;
  if (url) {
    count++;
    console.log(count);
  }
  return count;
};
