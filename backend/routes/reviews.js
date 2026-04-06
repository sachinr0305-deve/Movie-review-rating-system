const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Review = require('../models/Review');
const Movie = require('../models/Movie');

// Helper function to update average rating
const updateAverageRating = async (movieId) => {
  const reviews = await Review.find({ movie: movieId });
  if (reviews.length > 0) {
    const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
    const avg = totalRating / reviews.length;
    await Movie.findByIdAndUpdate(movieId, { averageRating: avg.toFixed(1) });
  } else {
    await Movie.findByIdAndUpdate(movieId, { averageRating: 0 });
  }
};

// @route   GET api/reviews/movie/:movieId
// @desc    Get all reviews for a movie
// @access  Public
router.get('/movie/:movieId', async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId }).populate('user', 'username').sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/reviews/:movieId
// @desc    Add a review
// @access  Private
router.post('/:movieId', auth, async (req, res) => {
  try {
    const user = req.user.id;
    const movie = req.params.movieId;
    const { rating, reviewText } = req.body;

    // Check if user already reviewed
    let existingReview = await Review.findOne({ user, movie });
    if (existingReview) {
      return res.status(400).json({ msg: 'You have already reviewed this movie' });
    }

    const newReview = new Review({
      user,
      movie,
      rating,
      reviewText
    });

    const review = await newReview.save();
    await updateAverageRating(movie);

    const populatedReview = await Review.findById(review._id).populate('user', 'username');
    res.json(populatedReview);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/reviews/:id
// @desc    Delete a review
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ msg: 'Review not found' });

    // Make sure user owns review or is admin
    if (review.user.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    const movieId = review.movie;
    await Review.findByIdAndDelete(req.params.id);
    
    await updateAverageRating(movieId);

    res.json({ msg: 'Review removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
