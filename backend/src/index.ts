import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { urlRouter } from './routes/urlRoutes.js';

const app = express();

const port = Number(process.env.PORT ?? 4000);
const mongoUri = process.env.MONGODB_URI ?? 'mongodb://root:example@localhost:27017/url_shortener?authSource=admin';
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';

app.use(cors({ origin: clientOrigin }));
app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
});

app.use('/api', urlRouter);

app.get('/:code', async (req: Request, res: Response) => {
    const { UrlModel } = await import('./models/Url.js');
    const { code } = req.params;
    const urlDoc = await UrlModel.findOne({ code }).exec();
    if (!urlDoc) {
        return res.status(404).send('Not found');
    }
    urlDoc.clicks += 1;
    await urlDoc.save();
    return res.redirect(urlDoc.originalUrl);
});

async function start() {
    try {
        await mongoose.connect(mongoUri);
        app.listen(port, () => {
            console.log(`Backend listening on http://localhost:${port}`);
        });
    } catch (err) {
        console.error('Failed to start server', err);
        process.exit(1);
    }
}

start();


