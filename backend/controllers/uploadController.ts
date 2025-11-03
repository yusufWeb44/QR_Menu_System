// backend/controllers/uploadController.ts
import { Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// تكوين مكان حفظ الملفات
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads/restaurant-logos');

    // التأكد من وجود المجلد
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // إنشاء اسم ملف فريد باستخدام timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'restaurant-logo-' + uniqueSuffix + ext);
  }
});

// فلترة أنواع الملفات المسموح بها
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  // السماح فقط بملفات الصور
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    cb(null, true);
  } else {
    cb(new Error('يجب أن يكون الملف صورة (jpeg, jpg, png, gif, webp)'));
  }
};

// إعداد multer
export const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // حد أقصى 5 ميجابايت
  },
  fileFilter: fileFilter
});

// Controller لرفع الصورة
export const uploadRestaurantLogo = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'لم يتم اختيار صورة'
      });
    }

    // إنشاء رابط الصورة
    const imageUrl = `/uploads/restaurant-logos/${req.file.filename}`;

    res.status(200).json({
      success: true,
      message: 'تم رفع الصورة بنجاح',
      data: {
        imageUrl: imageUrl,
        filename: req.file.filename
      }
    });
  } catch (error: any) {
    console.error('Error uploading image:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'حدث خطأ أثناء رفع الصورة'
    });
  }
};

// Controller لحذف الصورة
export const deleteRestaurantLogo = async (req: Request, res: Response) => {
  try {
    const { filename } = req.params;

    if (!filename) {
      return res.status(400).json({
        success: false,
        message: 'اسم الملف مطلوب'
      });
    }

    const filePath = path.join(__dirname, '../uploads/restaurant-logos', filename);

    // التحقق من وجود الملف
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'الملف غير موجود'
      });
    }

    // حذف الملف
    fs.unlinkSync(filePath);

    res.status(200).json({
      success: true,
      message: 'تم حذف الصورة بنجاح'
    });
  } catch (error: any) {
    console.error('Error deleting image:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'حدث خطأ أثناء حذف الصورة'
    });
  }
};
