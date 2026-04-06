import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Star, MessageCircle, Send, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ReviewSection = ({ movieId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');
  const { user, token } = useContext(AuthContext);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/reviews/movie/${movieId}`);
      setReviews(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [movieId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return setError('You must be logged in to review');

    try {
      const config = { headers: { 'x-auth-token': token } };
      const res = await axios.post(`http://localhost:5000/api/reviews/${movieId}`, { rating, reviewText }, config);
      setReviews([res.data, ...reviews]);
      setReviewText('');
      setRating(5);
      setError('');
    } catch (err) {
      setError(err.response?.data?.msg || 'Error adding review');
    }
  };

  const handleDelete = async (id) => {
    try {
      const config = { headers: { 'x-auth-token': token } };
      await axios.delete(`http://localhost:5000/api/reviews/${id}`, config);
      setReviews(reviews.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-gray-400 text-center animate-pulse py-10">Loading reviews...</div>;

  return (
    <div className="glass-effect p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl pointer-events-none"></div>
      
      <h2 className="text-4xl font-extrabold mb-10 flex items-center gap-4 text-white">
        <MessageCircle className="text-indigo-500 w-10 h-10" /> User Reviews
      </h2>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-14 bg-gray-900/50 p-6 md:p-8 rounded-2xl border border-gray-700/50 backdrop-blur-sm">
          <h3 className="text-xl font-semibold mb-6 text-gray-200">Write your review</h3>
          {error && <div className="text-red-400 bg-red-500/10 p-4 rounded-lg mb-6 border border-red-500/20">{error}</div>}
          
          <div className="mb-6 flex items-center gap-4">
            <label className="text-gray-400 font-medium">Your Rating</label>
            <div className="flex bg-gray-800 p-2 rounded-xl">
              {[1, 2, 3, 4, 5].map(num => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setRating(num)}
                  className={`p-2 rounded-lg transition-all ${rating >= num ? 'text-yellow-400 scale-110' : 'text-gray-600 hover:text-gray-400'}`}
                >
                  <Star size={24} className={rating >= num ? 'fill-yellow-400' : ''} />
                </button>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <textarea
              className="w-full bg-gray-800/80 text-white border border-gray-700 rounded-xl p-5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-500 resize-none"
              rows="4"
              placeholder="What did you think about the movie? Share your thoughts..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full md:w-auto md:px-10 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-500/30 active:scale-95"
          >
            <Send size={18} /> Publish Review
          </button>
        </form>
      ) : (
        <div className="mb-14 p-8 glass-effect rounded-2xl text-center border border-gray-800 border-dashed">
          <MessageCircle className="mx-auto w-12 h-12 text-gray-500 mb-4" />
          <p className="text-gray-400 text-lg mb-6">Join our community to write a review and participate in the discussion.</p>
          <Link to="/login" className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg shadow-indigo-500/20 hover:scale-105 transition-all">
            Login to Review
          </Link>
        </div>
      )}

      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center text-gray-500 py-10 bg-gray-900/30 rounded-2xl">
            No reviews yet. Be the first to review this movie!
          </div>
        ) : (
          reviews.map(review => (
            <div key={review._id} className="bg-gray-800/50 p-6 md:p-8 rounded-2xl border border-gray-700/30 hover:bg-gray-800 transition-colors shadow-lg">
              <div className="flex justify-between items-start mb-4 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-inner">
                    {review.user?.username ? review.user.username[0].toUpperCase() : 'U'}
                  </div>
                  <div>
                    <div className="font-bold text-lg text-white">{review.user?.username || 'Unknown User'}</div>
                    <div className="text-xs text-gray-500 tracking-wide mt-1">
                      {new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex items-center bg-gray-900/80 px-3 py-1.5 rounded-lg border border-gray-700">
                    <span className="font-bold text-yellow-400 mr-1.5">{review.rating}</span>
                    <Star className="fill-yellow-400 text-yellow-400" size={14} />
                  </div>
                  {(user && (user.id === review.user?._id || user.isAdmin)) && (
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="text-gray-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-400/10 transition-colors"
                      title="Delete review"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-gray-300 leading-relax whitespace-pre-line pl-16">
                {review.reviewText}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
