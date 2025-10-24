import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import restaurantsRoutes from './routers/restaurantsRoutes';
import restautant_config from './routers/restaurant_configRoutes';
import menuItemsRoutes from './routers/menuItemsRoutes';
import menuImagesRoutes from './routers/menuImagesRoutes';
import menuCategoriesRoutes from './routers/menuCategoriesRoutes';
import hero_bannersRoutes from './routers/hero_BannersRoutes';
import branchesRoutes from './routers/branchesRoutes';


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

// اختبار نقطة البداية
app.get('/', (req: Request, res: Response) => {
  res.send('🍽️ Restaurant API is running...');
});

// Server setup
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});