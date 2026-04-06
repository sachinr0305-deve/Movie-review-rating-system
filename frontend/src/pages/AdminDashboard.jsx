import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, Edit, Plus, GripVertical } from 'lucide-react';

const AdminDashboard = () => {
  const { user, token, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '', description: '', genre: '', releaseYear: '', poster: '', trailer: '', cast: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  useEffect(() => {
    if (!loading && (!user || !user.isAdmin)) {
      navigate('/');
    }
  }, [user, loading, navigate]);

  const fetchMovies = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/movies');
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const config = { headers: { 'x-auth-token': token } };
      const dataToSubmit = {
        ...formData,
        cast: formData.cast.split(',').map(item => item.trim()).filter(i => i)
      };

      if (isEditing) {
        await axios.put(`http://localhost:5000/api/movies/${editId}`, dataToSubmit, config);
      } else {
        await axios.post('http://localhost:5000/api/movies', dataToSubmit, config);
      }
      
      setFormData({ title: '', description: '', genre: '', releaseYear: '', poster: '', trailer: '', cast: '' });
      setIsEditing(false);
      setEditId(null);
      fetchMovies();
    } catch (err) {
      console.error(err.response?.data?.msg || 'Error saving movie');
    }
  };

  const editMovie = (movie) => {
    setFormData({
      title: movie.title,
      description: movie.description,
      genre: movie.genre,
      releaseYear: movie.releaseYear,
      poster: movie.poster || '',
      trailer: movie.trailer || '',
      cast: movie.cast.join(', ')
    });
    setIsEditing(true);
    setEditId(movie._id);
    window.scrollTo(0, 0);
  };

  const deleteMovie = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        const config = { headers: { 'x-auth-token': token } };
        await axios.delete(`http://localhost:5000/api/movies/${id}`, config);
        fetchMovies();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading || !user || !user.isAdmin) return null;

  return (
    <div className="max-w-7xl mx-auto py-8">
      <h1 className="text-4xl font-extrabold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">Admin Dashboard</h1>
      
      <div className="glass-effect p-8 rounded-3xl mb-12 shadow-2xl border border-gray-700/50">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          {isEditing ? <><Edit className="text-yellow-500" /> Edit Movie</> : <><Plus className="text-green-500" /> Add New Movie</>}
        </h2>
        
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-gray-400 text-sm font-semibold mb-2 tracking-wide">Title</label>
            <input type="text" name="title" value={formData.title} onChange={onChange} required className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white" />
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <label className="block text-gray-400 text-sm font-semibold mb-2 tracking-wide">Description</label>
            <textarea name="description" value={formData.description} onChange={onChange} required rows="3" className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white resize-none"></textarea>
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-2 tracking-wide">Genre</label>
            <input type="text" name="genre" value={formData.genre} onChange={onChange} required className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white" />
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-2 tracking-wide">Release Year</label>
            <input type="number" name="releaseYear" value={formData.releaseYear} onChange={onChange} required className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white" />
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-2 tracking-wide">Poster URL</label>
            <input type="text" name="poster" value={formData.poster} onChange={onChange} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white" />
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-2 tracking-wide">Trailer URL (YouTube)</label>
            <input type="text" name="trailer" value={formData.trailer} onChange={onChange} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white" />
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-gray-400 text-sm font-semibold mb-2 tracking-wide">Cast (comma separated)</label>
            <input type="text" name="cast" value={formData.cast} onChange={onChange} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white" />
          </div>
          
          <div className="col-span-1 md:col-span-2 flex gap-4 mt-2">
            <button type="submit" className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98]">
              {isEditing ? 'Update Movie' : 'Add Movie'}
            </button>
            {isEditing && (
              <button 
                type="button" 
                onClick={() => { setIsEditing(false); setFormData({ title: '', description: '', genre: '', releaseYear: '', poster: '', trailer: '', cast: '' }); setEditId(null); }}
                className="px-8 bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><GripVertical className="text-gray-500" /> Manage Movies ({movies.length})</h2>
      <div className="glass-effect rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-800/80 border-b border-gray-700">
                <th className="p-5 font-semibold text-gray-300">Movie</th>
                <th className="p-5 font-semibold text-gray-300">Genre</th>
                <th className="p-5 font-semibold text-gray-300">Year</th>
                <th className="p-5 font-semibold text-gray-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.map(movie => (
                <tr key={movie._id} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      {movie.poster && <img src={movie.poster} alt="" className="w-12 h-16 object-cover rounded-md shadow-md" />}
                      <span className="font-bold text-lg text-white">{movie.title}</span>
                    </div>
                  </td>
                  <td className="p-5 text-gray-300">
                    <span className="bg-gray-700/50 px-3 py-1 rounded-full text-sm font-medium">{movie.genre}</span>
                  </td>
                  <td className="p-5 text-gray-300 font-medium">{movie.releaseYear}</td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => editMovie(movie)} className="p-2 text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition-colors" title="Edit">
                        <Edit size={20} />
                      </button>
                      <button onClick={() => deleteMovie(movie._id)} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors" title="Delete">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
