//      src/server.ts
import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// تصدير الرواتر

import menuCategoryRoutes from './routers/menuCategoriesRoutes';
import menuItemRoutes from './routers/menuItemsRoutes';
import menuImageRoutes from './routers/menuImagesRoutes';

// import routes from './routers/';
// hero_bannersRoutes, branchesRoutes, restaurant_configRoutes, restauarantsRoutes


dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;


// CORS
app.use(cors());

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



//  Health Check 
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

//  Routes 

// Menu Routes
app.use('/api/menu', menuCategoryRoutes);
app.use('/api/menu', menuItemRoutes);
app.use('/api/menu', menuImageRoutes);

//  Global Error Handling Middleware 

// 404 Not Found
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});

// Error Handler
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', error);

  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? error : {}
  });
});

//  Start Server 
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
});