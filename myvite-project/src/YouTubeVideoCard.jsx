import React from "react";

function YouTubeVideoCard({ video, onVideoClick }) {
  return (
    <div 
      className="group cursor-pointer hover:opacity-90 transition"
      onClick={() => onVideoClick(video)}
    >
      {/* Thumbnail Container */}
      <div className="relative overflow-hidden rounded-xl bg-gray-800 mb-3 aspect-video shadow-lg">
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-200 bg-gray-700"
        />

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-90 px-2 py-1 rounded text-white text-xs font-bold">
          {video.duration}
        </div>

        {/* Hover Overlay - Play Button */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition flex items-center justify-center">
          <div className="text-white text-4xl opacity-0 group-hover:opacity-100 transition">
            ▶
          </div>
        </div>
      </div>

      {/* Video Info */}
      <div className="flex gap-3 px-0">
        {/* Channel Avatar */}
        <img
          src={video.channelAvatar}
          alt={video.channel}
          className="w-9 h-9 rounded-full object-cover flex-shrink-0 bg-gray-600"
        />

        {/* Video Details */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-gray-100 transition leading-5">
            {video.title}
          </h3>

          {/* Channel Name */}
          <p className="text-xs text-gray-400 mt-1 hover:text-gray-200 line-clamp-1">
            {video.channel}
          </p>

          {/* Views and Time */}
          <p className="text-xs text-gray-500 mt-1">
            {video.views} • {video.uploadedAt}
          </p>
        </div>

        {/* Menu Icon */}
        <button className="p-1 opacity-0 group-hover:opacity-100 hover:bg-gray-700 rounded transition">
          ⋮
        </button>
      </div>
    </div>
  );
}

export default YouTubeVideoCard;
