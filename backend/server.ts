// backend/server.ts
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import restaurantsRoutes from './routes/restaurantsRoutes';
import restautant_config from './routes/restaurant_configRoutes';
import menuItemsRoutes from './routes/menuItemsRoutes';
import menuImagesRoutes from './routes/menuImagesRoutes';
import menuCategoriesRoutes from './routes/menuCategoriesRoutes';
import hero_bannersRoutes from './routes/hero_BannersRoutes';
import branchesRoutes from './routes/branchesRoutes';
import developerRoutes from './routes/developerRoutes';
import restaurantAdminRoutes from './routes/restaurantAdminRoutes';


const app: Application = express();

// Middleware setup
app.use(cors()); // السماح بطلبات من مصادر مختلفة (frontend مثلاً)
app.use(bodyParser.json()); // لتحليل بيانات JSON القادمة من الطلبات
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
//  الآن جميع المسارات تبدأ بـ /api
// مثال: GET /api/restaurants  أو  GET /api/restaurants/3
app.use('/api', restaurantsRoutes); 
app.use('/api', restautant_config);
app.use('/api', menuItemsRoutes);
app.use('/api', menuImagesRoutes);
app.use('/api', menuCategoriesRoutes);
app.use('/api', hero_bannersRoutes);
app.use('/api', branchesRoutes);
app.use('/api', developerRoutes);
app.use('/api', restaurantAdminRoutes);

// اختبار نقطة البداية
app.get('/', (req: Request, res: Response) => {
  res.send('🍽️ Restaurant API is running...');
});

// Server setup
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});