const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');
const { protect, memberOnly } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ status: 'aprovado' }).sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao carregar testemunhos', error });
  }
});

router.post('/', async (req, res) => {
  try {
    const newTestimonial = new Testimonial({
      name: req.body.name,
      occupation: req.body.occupation,
      message: req.body.message,
      image: req.body.image,
      status: 'pendente' 
    });
    const savedTestimonial = await newTestimonial.save();
    res.status(201).json({ message: 'Testemunho enviado para aprovação!', data: savedTestimonial });
  } catch (error) {
    res.status(400).json({ message: 'Erro ao enviar testemunho', error });
  }
});

router.get('/admin', protect, memberOnly, async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao carregar lista admin', error });
  }
});

router.put('/:id/status', protect, memberOnly, async (req, res) => {
  try {
    const { status } = req.body; 
    const updatedTestimonial = await Testimonial.findByIdAndUpdate(
      req.params.id, 
      { status }, 
      { returnDocument: 'after' }
    );
    if (!updatedTestimonial) return res.status(404).json({ message: 'Testemunho não encontrado' });
    res.json(updatedTestimonial);
  } catch (error) {
    res.status(400).json({ message: 'Erro ao atualizar estado', error });
  }
});

router.delete('/:id', protect, memberOnly, async (req, res) => {
  try {
    const deletedTestimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deletedTestimonial) return res.status(404).json({ message: 'Testemunho não encontrado' });
    res.json({ message: 'Testemunho eliminado com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao eliminar testemunho', error });
  }
});

module.exports = router;