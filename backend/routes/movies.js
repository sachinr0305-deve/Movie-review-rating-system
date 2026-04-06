const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Movie = require('../models/Movie');
const Review = require('../models/Review');

// @route   GET api/movies
// @desc    Get all movies
// @access  Public
router.get('/', async (req, res) => {
  try {
    const title = req.query.title;
    const genre = req.query.genre;
    let query = {};
    if (title) query.title = { $regex: title, $options: 'i' };
    if (genre) query.genre = { $regex: genre, $options: 'i' };
    
    const movies = await Movie.find(query).sort({ createdAt: -1 });
    res.json(movies);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/movies/:id
// @desc    Get movie by id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ msg: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Movie not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/movies
// @desc    Add new movie
// @access  Private Admin
router.post('/', auth, async (req, res) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ msg: 'Access denied. Admin only.' });
  }

  try {
    const newMovie = new Movie(req.body);
    const movie = await newMovie.save();
    res.json(movie);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/movies/:id
// @desc    Update movie
// @access  Private Admin
router.put('/:id', auth, async (req, res) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ msg: 'Access denied. Admin only.' });
  }

  try {
    let movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ msg: 'Movie not found' });

    movie = await Movie.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(movie);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/movies/:id
// @desc    Delete movie
// @access  Private Admin
router.delete('/:id', auth, async (req, res) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ msg: 'Access denied. Admin only.' });
  }

  try {
    let movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ msg: 'Movie not found' });

    await Movie.findByIdAndRemove(req.params.id);
    // Delete all reviews associated with this movie
    await Review.deleteMany({ movie: req.params.id });
    res.json({ msg: 'Movie removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
