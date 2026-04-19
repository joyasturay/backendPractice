import { Request, Response, NextFunction } from 'express';
import { ZodTypeAny } from "zod";
export const validate = (schema: ZodTypeAny) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<void>=>{
        try {
            await schema.parseAsync({
                body: req.body,
                params: req.params,
                query:req.query
            })
            next()
        } catch (err:any) {
            res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: err.errors, 
      });
        }
    }
}
