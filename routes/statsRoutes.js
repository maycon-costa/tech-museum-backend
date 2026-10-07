const express = require('express');
const router = express.Router();

const Gallery = require('../models/GalleryItem'); 
const User = require('../models/User');
const Donor = require('../models/Donor');
const Visitor = require('../models/Visitor');

router.post('/visit', async (req, res) => {
  try {
    await Visitor.create({}); 
    res.status(201).json({ message: 'Visita registrada com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao registrar visita' });
  }
});

router.get('/', async (req, res) => {
  try {
    const piecesCount = await Gallery.countDocuments();
    const membersCount = await User.countDocuments();
    const donorsCount = await Donor.countDocuments();
    const visitorsCount = await Visitor.countDocuments();
    
    res.json({
      pieces: piecesCount,
      members: membersCount,
      donors: donorsCount,
      visitors: visitorsCount
    });
  } catch (error) {
    console.error("Erro ao buscar estatísticas:", error);
    res.status(500).json({ message: 'Erro no servidor' });
  }
});

module.exports = router;