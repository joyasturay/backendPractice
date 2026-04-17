import { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
   _next: NextFunction
) {
    console.log(err.stack);
    const statusCode = err.status || 500;
  return res.status(statusCode).json({
    success: false,
    status: 500,
    message: err.message || "Internal Server Error",
  });
}
