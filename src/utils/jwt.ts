import jwt from 'jsonwebtoken';
import config from '../config/env';

export const generateToken = (userId: string): string => {
  return jwt.sign({ id: userId }, config.jwt_secret as string, {
    expiresIn: '1d', 
  });
};