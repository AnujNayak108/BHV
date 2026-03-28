import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import Card from '../components/ui/Card';
import { Search, Filter } from 'lucide-react';

const Gallery = () => {
  const [uploads, setUploads] = useState([]);
  const [search, setSearch] = useState('');
  const [emotion, setEmotion] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUploads = async () => {
    try {
      setLoading(true);
      const res = await api.get('/uploads', {
        params: { search, emotion }
      });
      setUploads(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUploads();
  }, [search, emotion]);

  const emotionOptions = ['Happy', 'Sad', 'Anxious', 'Calm'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Your Vault</h1>
          <p className="mt-2 text-gray-500">Explore your documented experiences and thoughts.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search narratives..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 w-full sm:w-64 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none"
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-gray-400" />
            </div>
            <select
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              className="pl-10 w-full sm:w-40 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none appearance-none bg-white"
            >
              <option value="">All Emotions</option>
              {emotionOptions.map((em) => (
                <option key={em} value={em}>
                  {em}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-pulse flex space-x-2">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      ) : uploads.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {uploads.map((upload) => (
            <Card
              key={upload.id}
              title={upload.title}
              narrative={upload.narrative}
              imageUrl={`http://localhost:5000/uploads/${upload.image_path}`}
              emotion={upload.emotion}
              authorInfo={upload.author_email}
              timestamp={upload.timestamp}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <h3 className="text-lg font-medium text-gray-900">No memories found</h3>
          <p className="mt-2 text-sm text-gray-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

export default Gallery;
