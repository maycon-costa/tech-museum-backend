const mongoose = require('mongoose');

const galleryItemSchema = new mongoose.Schema({
  title: {
    pt: { type: String, required: true },
    en: { type: String, required: true },
    ja: { type: String, required: true }
  },
  description: {
    pt: { type: String, required: true },
    en: { type: String, required: true },
    ja: { type: String, required: true }
  },
  category: { 
    type: String, 
    required: true 
  },
  imageUrl: { 
    type: String, 
    required: true
  },
  releaseYear: { 
    type: Number 
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('GalleryItem', galleryItemSchema);