// backend/server.ts
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import restaurantsRoutes from './routes/restaurantsRoutes';
import restaurant_configRoutes from './routes/restaurant_configRoutes';
import menuItemsRoutes from './routes/menuItemsRoutes';
import menuImagesRoutes from './routes/menuImagesRoutes';
import menuCategoriesRoutes from './routes/menuCategoriesRoutes';
import hero_bannersRoutes from './routes/hero_BannersRoutes';
import branchesRoutes from './routes/branchesRoutes';
import developerRoutes from './routes/developerRoutes';
import branchAdminRoutes from './routes/branchAdminRoutes';
import featuredItemsRoutes from './routes/featuredItemsRoutes';
import uploadRoutes from './routes/uploadRoutes';


const app: Application = express();

// Middleware setup
app.use(cors()); // السماح بطلبات من مصادر مختلفة (frontend مثلاً)
app.use(bodyParser.json()); // لتحليل بيانات JSON القادمة من الطلبات
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (uploads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes

// Restaurants Routes
app.use('/api/restaurants', restaurantsRoutes);

// Branches Routes
app.use('/api/branches', branchesRoutes);

// Branch Admins Routes
app.use('/api/branch-admins', branchAdminRoutes);

// Hero Banners Routes
app.use('/api/hero-banners', hero_bannersRoutes);

// Featured Items Routes
app.use('/api/featured-items', featuredItemsRoutes);

// Menu Categories Routes
app.use('/api/menu-categories', menuCategoriesRoutes);

// Menu Items Routes
app.use('/api/menu-items', menuItemsRoutes);

// Menu Images Routes
app.use('/api/menu-images', menuImagesRoutes);

// Restaurant Configuration Routes
app.use('/api/restaurant-config', restaurant_configRoutes);

// Upload Routes
app.use('/api/upload', uploadRoutes);

app.use('/api', developerRoutes);

// اختبار نقطة البداية
app.get('/', (req: Request, res: Response) => {
  res.send('🍽️ Restaurant API is running...');
});

// Server setup
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});