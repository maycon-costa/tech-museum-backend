const express = require('express');
const router = express.Router();
const GalleryItem = require('../models/GalleryItem'); 
const upload = require('../middleware/uploadMiddleware'); 
const { protect, memberOnly } = require('../middleware/authMiddleware'); 

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12; 
    const skip = (page - 1) * limit;

    const items = await GalleryItem.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await GalleryItem.countDocuments();

    res.json({
      items,
      page,
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Erro ao buscar as peças da galeria.', 
      error: error.message 
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await GalleryItem.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ message: 'Peça não encontrada no acervo.' });
    }
    
    res.json(item);
  } catch (error) {
    res.status(500).json({ 
      message: 'Erro ao buscar os detalhes da peça.', 
      error: error.message 
    });
  }
});

router.post('/', protect, memberOnly, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'É obrigatório enviar uma imagem da peça.' });
    }

    const imageUrlOnCloudinary = req.file.path;

    const itemData = {
      title: JSON.parse(req.body.title), 
      description: JSON.parse(req.body.description), 
      category: req.body.category,
      releaseYear: req.body.releaseYear,
      imageUrl: imageUrlOnCloudinary
    };

    const newItem = new GalleryItem(itemData);
    const savedItem = await newItem.save();

    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ 
      message: 'Erro interno ao salvar a peça no banco de dados.', 
      error: error.message 
    });
  }
});

router.delete('/:id', protect, memberOnly, async (req, res) => {
  try {
    const itemDeleted = await GalleryItem.findByIdAndDelete(req.params.id);
    
    if (!itemDeleted) {
      return res.status(404).json({ message: 'Peça não encontrada para exclusão.' });
    }
    
    res.json({ message: 'Peça removida com sucesso do acervo!' });
  } catch (error) {
    res.status(500).json({ 
      message: 'Erro ao tentar deletar a peça.', 
      error: error.message 
    });
  }
});

router.put('/:id', protect, memberOnly, upload.single('image'), async (req, res) => {
  try {
    let item = await GalleryItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Peça não encontrada.' });

    const title = req.body.title ? JSON.parse(req.body.title) : item.title;
    const description = req.body.description ? JSON.parse(req.body.description) : item.description;

    const updatedData = {
      title,
      description,
      category: req.body.category || item.category,
      releaseYear: req.body.releaseYear || item.releaseYear,
      imageUrl: req.file ? req.file.path : item.imageUrl 
    };

    const updatedItem = await GalleryItem.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar peça', error: error.message });
  }
});

module.exports = router;