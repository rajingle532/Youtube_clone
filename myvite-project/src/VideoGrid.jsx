import React, { useState, useEffect, useRef, useCallback } from "react";
import YouTubeVideoCard from "./YouTubeVideoCard";

// Mock video data with real YouTube video IDs
const generateMockVideos = (startId) => {
  const videoTitles = [
    "Building a React App from Scratch",
    "Advanced JavaScript Tips",
    "Tailwind CSS Mastery Course",
    "Full Stack Web Development 2024",
    "React Hooks Deep Dive",
    "Next.js Performance Optimization",
    "TypeScript for Beginners",
    "Frontend Architecture Patterns",
    "Web Performance Best Practices",
    "Modern CSS Grid Tutorial",
    "JavaScript Async Programming",
    "React State Management Guide",
  ];

  const channels = [
    "Tech Academy",
    "Dev Learning",
    "Code Masters",
    "Frontend Hub",
    "Web Dev Daily",
  ];

  // Real YouTube video IDs
  const youtubeIds = [
    "dQw4w9WgXcQ",
    "jNQXAC9IVRw",
    "9bZkp7q19f0",
    "tYzMGcUty6s",
    "r6Rp-uo6HmI",
    "7VJJL-wk7mg",
    "AtyMECCFXJc",
    "OPf0YbXqDm0",
    "SLu7FFM9zxQ",
    "qSIJVzArDbc",
    "aqz-KE-bpKQ",
    "dLjKoHvTHeE",
  ];

  const videos = [];
  for (let i = 0; i < 12; i++) {
    videos.push({
      id: youtubeIds[i % youtubeIds.length],
      title: videoTitles[i % videoTitles.length],
      channel: channels[i % channels.length],
      channelAvatar: `https://via.placeholder.com/36?text=${channels[i % channels.length][0]}`,
      thumbnail: `https://img.youtube.com/vi/${youtubeIds[i % youtubeIds.length]}/hqdefault.jpg`,
      views: `${Math.floor(Math.random() * 1000) + 100}K views`,
      uploadedAt: `${Math.floor(Math.random() * 30) + 1} days ago`,
      duration: `${Math.floor(Math.random() * 30) + 5}:${Math.floor(Math.random() * 60)
        .toString()
        .padStart(2, "0")}`,
    });
  }
  return videos;
};

function VideoGrid() {
  const [videos, setVideos] = useState(generateMockVideos(1));
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const observerTarget = useRef(null);

  // Load more videos
  const loadMoreVideos = useCallback(() => {
    if (loading || !hasMore) return;

    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const newPage = page + 1;
      const newVideos = generateMockVideos(newPage * 100);
      setVideos((prev) => [...prev, ...newVideos]);
      setPage(newPage);
      setLoading(false);

      // Stop after 5 pages
      if (newPage >= 5) {
        setHasMore(false);
      }
    }, 500);
  }, [page, loading, hasMore]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreVideos();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [loadMoreVideos, hasMore, loading]);

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
  };

  const closePlayer = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="flex-1 w-full bg-gray-900">
      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-5xl bg-black rounded-lg overflow-hidden flex flex-col my-auto">
            {/* YouTube Player */}
            <div className="relative bg-black aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&controls=1`}
                title={selectedVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ position: "absolute", top: 0, left: 0 }}
              ></iframe>
            </div>

            {/* Video Info */}
            <div className="p-6 bg-gray-900 text-white max-h-96 overflow-y-auto">
              <h2 className="text-2xl font-bold mb-3">{selectedVideo.title}</h2>
              
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-700">
                <div>
                  <p className="text-gray-300 font-semibold mb-1">{selectedVideo.channel}</p>
                  <p className="text-sm text-gray-500">
                    {selectedVideo.views} • {selectedVideo.uploadedAt}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button className="bg-gray-700 hover:bg-gray-600 py-2 rounded px-4 font-semibold transition flex items-center justify-center gap-2">
                  👍 <span>Like</span>
                </button>
                <button className="bg-gray-700 hover:bg-gray-600 py-2 rounded px-4 font-semibold transition flex items-center justify-center gap-2">
                  👎 <span>Dislike</span>
                </button>
                <button className="bg-gray-700 hover:bg-gray-600 py-2 rounded px-4 font-semibold transition flex items-center justify-center gap-2">
                  ↗ <span>Share</span>
                </button>
              </div>

              {/* Description */}
              <div className="text-sm text-gray-300">
                <h3 className="font-semibold mb-2">Description</h3>
                <p>This is a great video about {selectedVideo.title.toLowerCase()}. Enjoy watching and don't forget to like and subscribe!</p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={closePlayer}
              className="absolute top-4 right-4 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700 transition z-10 hover:scale-110"
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Videos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 bg-gray-900">
        {videos.map((video) => (
          <YouTubeVideoCard 
            key={video.id} 
            video={video} 
            onVideoClick={handleVideoClick}
          />
        ))}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 bg-gray-900">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-800 rounded-xl aspect-video mb-3"></div>
              <div className="flex gap-3">
                <div className="w-9 h-9 bg-gray-800 rounded-full flex-shrink-0"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-gray-800 rounded w-full"></div>
                  <div className="h-2 bg-gray-800 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-800 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Infinite Scroll Trigger */}
      <div ref={observerTarget} className="h-10 flex items-center justify-center bg-gray-900">
        {loading && !videos.length && (
          <div className="text-gray-400 text-sm">Loading videos...</div>
        )}
        {loading && videos.length > 0 && (
          <div className="text-gray-400 text-sm">Loading more videos...</div>
        )}
        {!hasMore && videos.length > 0 && (
          <div className="text-gray-400 text-sm">No more videos</div>
        )}
      </div>
    </div>
  );
}

export default VideoGrid;
