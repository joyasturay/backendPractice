import { Router } from 'express';
import { register, login } from '../controllers/auth.controller';
import { validate } from '../middleware/validate.middleware';
import { signupSchema, loginSchema } from '../validators/auth.validator';

const router = Router();

// Flow: Request -> Validate Middleware -> Controller
router.post('/signup', validate(signupSchema), register);
router.post('/login', validate(loginSchema), login);

export default router;