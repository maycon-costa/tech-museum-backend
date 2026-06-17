const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  author: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  replies: [{
    author: { type: String, required: true },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  }]
});

const blogPostSchema = new mongoose.Schema({
  title: {
    pt: { type: String, required: true },
    en: { type: String, required: true },
    ja: { type: String, required: true }
  },
  content: { 
    pt: { type: String, required: true },
    en: { type: String, required: true },
    ja: { type: String, required: true }
  },
  author: { type: String, required: true },
  imageUrl: { type: String },
  comments: [commentSchema]
}, { 
  timestamps: true 
});

module.exports = mongoose.model('BlogPost', blogPostSchema);