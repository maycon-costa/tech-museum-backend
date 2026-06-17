const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact'); 

router.post('/', async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.status(201).json({ message: 'Mensagem recebida com sucesso pelo MuseuTech!' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao processar o formulário', error: error.message });
  }
});

module.exports = router;