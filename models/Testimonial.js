const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  occupation: { type: String, required: true },
  message: { type: String, required: true },
  image: { type: String },
  status: { 
    type: String, 
    enum: ['pendente', 'aprovado'], 
    default: 'pendente' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);