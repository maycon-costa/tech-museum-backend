const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { protect, memberOnly } = require('../middleware/authMiddleware'); 

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const newContact = await Contact.create({ name, email, subject, message });
    res.status(201).json(newContact);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao guardar a mensagem.' });
  }
});

router.get('/', protect, memberOnly, async (req, res) => {
  try {
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar os contactos.' });
  }
});
router.delete('/:id', protect, memberOnly, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Mensagem apagada com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao apagar a mensagem.' });
  }
});

module.exports = router;