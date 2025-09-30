import mongoose, { Schema, InferSchemaType, Model } from 'mongoose';

const urlSchema = new Schema(
    {
        code: { type: String, required: true, unique: true, index: true },
        originalUrl: { type: String, required: true },
        shortUrl: { type: String, required: true },
        clicks: { type: Number, required: true, default: 0 },
    },
    { timestamps: true }
);

export type Url = InferSchemaType<typeof urlSchema>;

export const UrlModel: Model<Url> =
    mongoose.models.Url || mongoose.model<Url>('Url', urlSchema);


