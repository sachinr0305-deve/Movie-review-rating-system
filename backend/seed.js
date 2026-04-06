const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Movie = require('./models/Movie');

const seedDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/movierating');
    console.log('MongoDB connected for seeding...');

    // Clear existing
    await User.deleteMany();
    await Movie.deleteMany();

    // Create Admin Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    await User.create({
      username: 'Admin',
      email: 'admin@cinemax.com',
      password: hashedPassword,
      isAdmin: true
    });

    console.log('Admin user created: admin@cinemax.com / admin123');

    // Create Some Movies
    const movies = [
      {
        title: 'Inception',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        genre: 'Sci-Fi',
        releaseYear: 2010,
        poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg',
        trailer: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
        cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'],
        averageRating: 4.8
      },
      {
        title: 'The Dark Knight',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        genre: 'Action',
        releaseYear: 2008,
        poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg',
        trailer: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
        cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
        averageRating: 4.9
      },
      {
        title: 'Interstellar',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        genre: 'Sci-Fi',
        releaseYear: 2014,
        poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDItN2IxOS00MTFiLTgwMzIyMTVjZjhiZGNhXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_FMjpg_UX1000_.jpg',
        trailer: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
        cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
        averageRating: 4.7
      },
      {
        title: 'The Matrix',
        description: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.',
        genre: 'Sci-Fi',
        releaseYear: 1999,
        poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
        trailer: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
        cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
        averageRating: 4.8
      },
      {
        title: 'Avengers: Endgame',
        description: 'After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.',
        genre: 'Action',
        releaseYear: 2019,
        poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_FMjpg_UX1000_.jpg',
        trailer: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
        cast: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
        averageRating: 4.5
      }
    ];

    await Movie.insertMany(movies);
    console.log('Movies seeded successfully!');
    
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
  }
};

seedDB();
