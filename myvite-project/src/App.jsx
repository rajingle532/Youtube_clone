import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import VideoCard from "./VideoCard";
import Shimmer from "./Shimmer";
import Navbar from "./Navbar";
import GoogleSearch from "./GoogleSearch";
import YouTubeHomepage from "./YouTubeHomepage";

function App() {
  const [appMode, setAppMode] = useState("youtube-home"); // Default to YouTube Homepage
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");

  // Toggle between apps
  const toggleApp = (mode) => {
    setAppMode(mode);
  };

  useEffect(() => {
    async function fetchVideos() {
      try {
        setLoading(true);
        const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
        console.log("API Key present:", !!apiKey);
        
        if (!apiKey) {
          throw new Error("YouTube API key not configured");
        }

        let url;
        
        if (searchQuery) {
          // Search for videos based on query
          url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&maxResults=20&key=${apiKey}`;
        } else {
          // Fetch popular videos
          url = `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=US&maxResults=20&key=${apiKey}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        
        let formattedVideos;
        if (searchQuery) {
          // Map search results
          formattedVideos = data.items.map((item) => ({
            id: item.id.videoId,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
            thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium.url,
            description: item.snippet.description,
          }));
        } else {
          // Map popular videos
          formattedVideos = data.items.map((video) => ({
            id: video.id,
            title: video.snippet.title,
            channel: video.snippet.channelTitle,
            thumbnail: video.snippet.thumbnails.high.url,
            description: video.snippet.description,
          }));
        }

        setVideos(formattedVideos);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    if (appMode === "youtube") {
      fetchVideos();
    }
  }, [searchQuery, appMode]);

  // YouTube Homepage Clone
  if (appMode === "youtube-home") {
    return <YouTubeHomepage />;
  }

  // Google Search Clone
  if (appMode === "google") {
    return <GoogleSearch />;
  }

  // YouTube Search Results
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar onToggleApp={toggleApp} />
      
      <div className="max-w-7xl mx-auto">
        {/* Search Results Header */}
        {searchQuery && (
          <div className="p-4 border-b border-gray-200 bg-white">
            <h2 className="text-2xl font-bold text-gray-900">
              Search results for: <span className="text-red-600">"{searchQuery}"</span>
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              {videos.length} videos found
            </p>
          </div>
        )}

        {/* Videos Grid */}
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {loading ? (
            Array(12)
              .fill(0)
              .map((_, i) => <Shimmer key={i} />)
          ) : error ? (
            <div className="col-span-full text-center py-12">
              <p className="text-red-600 text-lg font-semibold">❌ {error}</p>
              <p className="text-gray-600 mt-2">Please check your YouTube API key</p>
            </div>
          ) : videos.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600 text-lg">No videos found</p>
            </div>
          ) : (
            videos.map((v) => <VideoCard key={v.id} video={v} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default App;




