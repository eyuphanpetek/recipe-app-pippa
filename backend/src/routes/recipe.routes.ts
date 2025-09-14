import express from 'express';
import { Recipe } from '../models/recipe.model';

const router = express.Router();

// GET - Tüm tarifleri listeleme
router.get('/', async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.json(recipes);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
});

// POST - Yeni bir tarif oluşturma
router.post('/', async (req, res) => {
    const recipe = new Recipe({
        title: req.body.title,
        description: req.body.description,
        ingredients: req.body.ingredients,
        steps: req.body.steps
    });

    try {
        const newRecipe = await recipe.save();
        res.status(201).json(newRecipe);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// GET - Belirli bir tarifi ID ile alma
router.get('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (recipe == null) {
            return res.status(404).json({ message: 'Tarif bulunamadı.' });
        }
        res.json(recipe);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
});

// PUT - Belirli bir tarifi ID ile güncelleme
router.put('/:id', async (req, res) => {
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (updatedRecipe == null) {
            return res.status(404).json({ message: 'Tarif bulunamadı.' });
        }
        res.json(updatedRecipe);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE - Belirli bir tarifi ID ile silme
router.delete('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findByIdAndDelete(req.params.id);
        if (recipe == null) {
            return res.status(404).json({ message: 'Tarif bulunamadı.' });
        }
        res.json({ message: 'Tarif başarıyla silindi.' });
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
});

export default router;