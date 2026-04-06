import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Star, Clock, Calendar, Video, List, Film } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import ReviewSection from '../components/ReviewSection';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/movies/${id}`);
        setMovie(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );
  
  if (!movie) return <div className="text-center text-3xl text-gray-400 py-20 font-bold">Movie not found</div>;

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="glass-effect rounded-3xl overflow-hidden shadow-2xl relative mb-12">
        <div className="absolute inset-0 z-0">
          <img src={movie.poster} alt="" className="w-full h-full object-cover opacity-20 filter blur-xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-12 p-8 md:p-12">
          <div className="md:w-1/3 flex-shrink-0">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-gray-700/50">
              <img src={movie.poster} alt={movie.title} className="w-full h-auto object-cover transform transition-transform hover:scale-105 duration-700" />
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass-effect p-4 rounded-xl text-center">
                <Star className="text-yellow-400 mx-auto mb-2" size={28} />
                <div className="text-3xl font-bold text-white">{movie.averageRating > 0 ? movie.averageRating : 'N/A'}</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Rating</div>
              </div>
              <div className="glass-effect p-4 rounded-xl text-center">
                <Calendar className="text-indigo-400 mx-auto mb-2" size={28} />
                <div className="text-2xl font-bold text-white">{movie.releaseYear}</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Year</div>
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3 flex flex-col justify-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 text-sm font-semibold uppercase tracking-wider mb-6 w-fit backdrop-blur-md">
              {movie.genre}
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              {movie.title}
            </h1>
            
            <div className="prose prose-invert prose-lg max-w-none text-gray-300 mb-10">
              <p className="leading-relaxed">{movie.description}</p>
            </div>
            
            {movie.cast && movie.cast.length > 0 && (
              <div className="mb-10">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2"><Film className="text-indigo-500" /> Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((actor, idx) => (
                    <span key={idx} className="bg-gray-800/80 border border-gray-700 px-4 py-2 rounded-lg text-gray-300 font-medium hover:bg-gray-700 transition-colors cursor-default">
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {movie.trailer && (
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2"><Video className="text-red-500" /> Trailer</h3>
                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-700/50">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={movie.trailer.replace("watch?v=", "embed/")} 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-16">
        <ReviewSection movieId={id} />
      </div>
    </div>
  );
};

export default MovieDetail;
