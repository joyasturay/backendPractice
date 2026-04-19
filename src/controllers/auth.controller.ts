import { NextFunction,Request,Response } from "express";
import { AuthService } from "../config/services/auth.service";
export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = await AuthService.registerUser(req.body)
        res.status(201).json({
      success: true,
      data: result,
    });
    } catch (error) {
        res.status(400)
        next(error)
   }
    
}
export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await AuthService.loginUser(req.body);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(401);
    next(error);
  }
};