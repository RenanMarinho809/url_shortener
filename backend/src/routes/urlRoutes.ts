import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { UrlModel } from '../models/Url.js';
import { customAlphabet } from 'nanoid';

export const urlRouter = Router();

const nano = customAlphabet('123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', 7);

const CreateSchema = z.object({
    url: z.string().url(),
});

urlRouter.post('/shorten', async (req: Request, res: Response) => {
    const parsed = CreateSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: 'Invalid url' });
    }
    const { url } = parsed.data;

    const baseUrl = process.env.BASE_URL ?? `http://localhost:${process.env.PORT ?? 4000}`;

    let code = nano();
    // ensure unique code
    // regenerate if collision (rare)
    // eslint-disable-next-line no-constant-condition
    for (let attempt = 0; attempt < 3; attempt++) {
        // eslint-disable-next-line no-await-in-loop
        const exists = await UrlModel.findOne({ code }).exec();
        if (!exists) break;
        code = nano();
    }

    const shortUrl = `${baseUrl}/${code}`;

    const created = await UrlModel.create({ code, originalUrl: url, shortUrl });
    return res.status(201).json(created);
});

urlRouter.get('/list', async (_req: Request, res: Response) => {
    const items = await UrlModel.find().sort({ createdAt: -1 }).limit(100).exec();
    return res.json(items);
});

urlRouter.delete('/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const deleted = await UrlModel.findByIdAndDelete(id).exec();
        if (!deleted) {
            return res.status(404).json({ error: 'Not found' });
        }
        return res.json({ ok: true });
    } catch (e) {
        return res.status(400).json({ error: 'Invalid id' });
    }
});


