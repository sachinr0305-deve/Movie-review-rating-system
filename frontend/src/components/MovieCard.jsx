import { Link } from 'react-router-dom';
import { Star, Calendar } from 'lucide-react';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movies/${movie._id}`} className="group relative block overflow-hidden rounded-2xl bg-gray-800 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/20">
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img
          src={movie.poster || 'https://via.placeholder.com/400x600?text=No+Poster'}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80" />
      </div>
      
      <div className="absolute bottom-0 w-full p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="rounded-md bg-indigo-500/80 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {movie.genre}
          </span>
          <div className="flex items-center gap-1 bg-gray-900/80 rounded-full px-2 py-1 backdrop-blur-sm">
            <Star className="fill-yellow-400 text-yellow-400" size={14} />
            <span className="text-sm font-bold text-white">{movie.averageRating > 0 ? movie.averageRating : 'N/A'}</span>
          </div>
        </div>
        
        <h3 className="mb-1 text-xl font-bold leading-tight text-white line-clamp-1">{movie.title}</h3>
        
        <div className="flex items-center text-sm text-gray-400 gap-1 mt-1">
          <Calendar size={14} />
          <span>{movie.releaseYear}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
