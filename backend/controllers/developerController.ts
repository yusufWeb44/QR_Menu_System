// backend/controllers/developerController.ts
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

/**
 * تسجيل دخول المطور
 * POST /api/developers/login
 */
export async function loginDeveloper(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    // التحقق من المدخلات
    if (!email || !password) {
      return res.status(400).json({ 
        message: 'Email and password are required' 
      });
    }

    // التحقق من البيانات المشتركة
    if (email === process.env.DEVELOPER_EMAIL && 
        password === process.env.DEVELOPER_PASSWORD) {
      
      // توليد التوكن
      const token = jwt.sign(
        { developer_id: 1, email: email },
        process.env.JWT_SECRET as string,
        { expiresIn: '7d' }
      );

      return res.status(200).json({
        message: 'Login successful',
        token: token,
        developer: {
          developer_id: 1,
          email: email
        }
      });
    } else {
      return res.status(401).json({ 
        message: 'Invalid email or password' 
      });
    }

  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ 
      message: 'Error logging in' 
    });
  }
}

/**
 * الحصول على Dashboard الـ Developer
 * GET /api/developers/dashboard
 */
export async function getDeveloperDashboard(req: Request, res: Response) {
  try {
    const developer_id = req.developer_id;

    res.status(200).json({
      message: 'Welcome to Dashboard',
      developer: {
        developer_id: developer_id,
        email: process.env.DEVELOPER_EMAIL
      }
    });

  } catch (error) {
    console.error('Error fetching dashboard:', error);
    res.status(500).json({ 
      message: 'Error fetching dashboard' 
    });
  }
}