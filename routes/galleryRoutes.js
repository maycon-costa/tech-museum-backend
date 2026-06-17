const express = require('express');
const router = express.Router();
const GalleryItem = require('../models/GalleryItem');
const { protect, memberOnly } = require('../middleware/authMiddleware');

router.post('/', protect, memberOnly, async (req, res, next) => {
  try {
    const newItem = new GalleryItem(req.body);
    const createdItem = await newItem.save();
    res.status(201).json(createdItem);
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const items = await GalleryItem.find().skip(skip).limit(limit);
    const totalItems = await GalleryItem.countDocuments();

    res.status(200).json({
      data: items,
      currentPage: page,
      totalPages: Math.ceil(totalItems / limit),
      totalItems
    });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, memberOnly, async (req, res, next) => {
  try {
    const updatedItem = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    
    if (!updatedItem) {
      res.status(404);
      throw new Error('Peça não encontrada');
    }
    
    res.status(200).json(updatedItem);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', protect, memberOnly, async (req, res, next) => {
  try {
    const item = await GalleryItem.findByIdAndDelete(req.params.id);
    
    if (!item) {
      res.status(404);
      throw new Error('Peça não encontrada');
    }
    
    res.status(200).json({ message: 'Peça removida com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;