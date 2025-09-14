import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import recipeRoutes from './routes/recipe.routes';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/foodie';

// Ara yazılımlar (Middleware)
app.use(cors());
app.use(express.json());

// Ana yönlendiricimizi ekleme
app.use('/api/recipes', recipeRoutes);

// Veritabanı bağlantısı
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('[veritabanı]: MongoDB veritabanına başarıyla bağlanıldı.');
        app.listen(port, () => {
            console.log(`[sunucu]: Sunucu http://localhost:${port} adresinde çalışıyor`);
        });
    })
    .catch((error) => {
        console.error('[veritabanı]: MongoDB bağlantı hatası:', error.message);
        process.exit(1);
    });

// İlk API uç noktamız
app.get('/', (req: Request, res: Response) => {
    res.send('Merhaba Dünya! Bu benim MEAN Stack backend uygulamam.');
});