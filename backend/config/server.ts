//            src/server.ts 
import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// تصدير الرواتر

import menuCategoryRoutes from '../routers/menuCategoriesRoutes';
import menuItemRoutes from '../routers/menuImagesRoutes';
import menuImageRoutes from '../routers/menuItemsRoutes';

