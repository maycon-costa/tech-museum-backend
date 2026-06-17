const express = require('express');
const router = express.Router();
const BlogPost = require('../models/BlogPost');
const { protect, memberOnly } = require('../middleware/authMiddleware');

router.post('/', protect, memberOnly, async (req, res, next) => {
  try {
    const newPost = new BlogPost(req.body);
    const createdPost = await newPost.save();
    res.status(201).json(createdPost);
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await BlogPost.find().skip(skip).limit(limit).sort({ createdAt: -1 }); 
    const totalPosts = await BlogPost.countDocuments();

    res.status(200).json({
      data: posts,
      currentPage: page,
      totalPages: Math.ceil(totalPosts / limit),
      totalPosts
    });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, memberOnly, async (req, res, next) => {
  try {
    const updatedPost = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    
    if (!updatedPost) {
      res.status(404);
      throw new Error('Post não encontrado');
    }
    
    res.status(200).json(updatedPost);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', protect, memberOnly, async (req, res, next) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    
    if (!post) {
      res.status(404);
      throw new Error('Post não encontrado');
    }
    
    res.status(200).json({ message: 'Post removido com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/comments', protect, async (req, res, next) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error('Post não encontrado para comentar');
    }
    
    const novoComentario = {
      author: req.user.name || req.body.author, 
      text: req.body.text
    };

    post.comments.push(novoComentario);
    await post.save();
    
    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
});

module.exports = router;