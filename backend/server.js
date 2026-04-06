require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ extended: false }));

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/movies', require('./routes/movies'));
app.use('/api/reviews', require('./routes/reviews'));

// Try connecting to MongoDB. If not defined, will run without DB just for UI demo, but we should connect.
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/movierating';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected...'))
  .catch(err => {
    console.error('Failed to connect to MongoDB:', err.message);
    console.log('Ensure MongoDB is running or MONGO_URI is correctly set.');
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
