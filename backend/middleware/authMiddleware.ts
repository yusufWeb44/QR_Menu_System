// backend/middleware/authMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// إضافة developer_id للـ request
declare global {
  namespace Express {
    interface Request {
      developer_id?: number;
    }
  }
}

/**
 * التحقق من التوكن
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ 
        message: 'No token provided' 
      });
    }

    // استخراج التوكن من "Bearer TOKEN"
    const token = authHeader.split(' ')[1];

    // التحقق من صحة التوكن
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
    
    req.developer_id = decoded.developer_id;
    next();

  } catch (error) {
    res.status(401).json({ 
      message: 'Invalid or expired token' 
    });
  }
}