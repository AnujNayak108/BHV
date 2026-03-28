import React from 'react';

const Card = ({ title, narrative, imageUrl, emotion, authorInfo, timestamp }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="aspect-w-16 aspect-h-12 w-full bg-gray-100 relative group">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-64 object-cover"
        />
        {emotion && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 uppercase tracking-wide">
            {emotion}
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {narrative}
        </p>
        <div className="flex items-center justify-between mt-4 text-xs text-gray-400 border-t border-gray-50 pt-4">
          <span className="truncate max-w-[150px]">{authorInfo}</span>
          <span>{new Date(timestamp).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
