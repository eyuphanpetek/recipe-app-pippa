import mongoose, { Schema, Document, Model } from 'mongoose';

// TypeScript arabirimi ile dökümanın yapısını tanımlama
export interface IRecipe extends Document {
    title: string;
    description: string;
    ingredients: string[];
    steps: string[];
    createdAt: Date;
}

// Mongoose Şeması ile veritabanı yapısını tanımlama
const RecipeSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    ingredients: [{ type: String, required: true }],
    steps: [{ type: String, required: true }],
    createdAt: { type: Date, default: Date.now }
});

// Mongoose Modeli oluşturma ve dışa aktarma
export const Recipe: Model<IRecipe> = mongoose.model<IRecipe>('Recipe', RecipeSchema);