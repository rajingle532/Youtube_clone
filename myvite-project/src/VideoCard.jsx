import { useState } from "react";

function VideoCard({ video }) {
  const [play, setPlay] = useState(false);
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "John Dev",
      avatar: "J",
      text: "Great video! Very helpful.",
      likes: 245,
      timestamp: "2 days ago",
    },
    {
      id: 2,
      author: "Sarah Code",
      avatar: "S",
      text: "This tutorial is exactly what I needed!",
      likes: 128,
      timestamp: "1 day ago",
    },
    {
      id: 3,
      author: "Mike Tech",
      avatar: "M",
      text: "Could you make more videos on this topic?",
      likes: 89,
      timestamp: "5 hours ago",
    },
  ]);
  const [newComment, setNewComment] = useState("");
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(1250);

  if (!video) return null;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: "You",
        avatar: "U",
        text: newComment,
        likes: 0,
        timestamp: "now",
      };
      setComments([comment, ...comments]);
      setNewComment("");
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <>
      {play ? (
        <div className="fixed inset-0 bg-gray-900 z-50 overflow-hidden">
          {/* Close Button */}
          <button
            onClick={() => setPlay(false)}
            className="absolute top-4 left-4 z-50 text-white text-2xl hover:bg-gray-700 p-2 rounded-full transition"
          >
            ✕
          </button>

          <div className="w-screen h-screen flex flex-col md:flex-row">
            {/* LEFT SIDE - Video Player (takes more space) */}
            <div className="w-full md:w-3/5 bg-black p-4 flex flex-col overflow-y-auto">
              {/* Video Player */}
              <div className="w-full bg-black rounded-lg overflow-hidden mb-4">
                <div className="w-full" style={{ paddingBottom: "56.25%", position: "relative" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                    title={video.title}
                    allowFullScreen
                    allow="autoplay"
                  ></iframe>
                </div>
              </div>

              {/* Video Info Below Player */}
              <div className="text-white">
                <h1 className="text-xl font-bold mb-3 line-clamp-2">
                  {video.title}
                </h1>

                {/* Channel & Subscribe */}
                <div className="flex items-center justify-between bg-gray-800 p-3 rounded-lg mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                      {video.channel[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">
                        {video.channel}
                      </p>
                      <p className="text-xs text-gray-300">2.5M subscribers</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition text-sm">
                    Subscribe
                  </button>
                </div>

                {/* Like, Dislike, Share */}
                <div className="flex gap-2">
                  <button
                    onClick={handleLike}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition text-sm ${
                      liked
                        ? "bg-red-600 text-white"
                        : "bg-gray-700 text-white hover:bg-gray-600"
                    }`}
                  >
                    👍 {likes}
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 rounded-full font-semibold bg-gray-700 text-white hover:bg-gray-600 transition text-sm">
                    👎
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 rounded-full font-semibold bg-gray-700 text-white hover:bg-gray-600 transition text-sm">
                    ↗️ Share
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Comments Panel */}
            <div className="w-full md:w-2/5 bg-white overflow-hidden flex flex-col">
              {/* Tabs Header */}
              <div className="border-b border-gray-200 px-4 py-3 flex-shrink-0">
                <button className="font-semibold text-gray-900 border-b-2 border-red-600 pb-2 px-4 text-sm">
                  Comments ({comments.length})
                </button>
              </div>

              {/* Comments Area - Scrollable */}
              <div className="flex-1 overflow-y-auto">
                {/* Add Comment */}
                <div className="p-4 border-b border-gray-200 flex-shrink-0 bg-white sticky top-0 z-10">
                  <form onSubmit={handleAddComment}>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        U
                      </div>
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder="Add a comment..."
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          className="w-full bg-transparent border-b border-gray-300 focus:border-red-600 outline-none py-1 text-gray-900 placeholder-gray-500 transition text-sm"
                        />
                        <div className="flex gap-2 justify-end mt-2">
                          <button
                            type="button"
                            onClick={() => setNewComment("")}
                            className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-xs transition"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition font-semibold"
                          >
                            Comment
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>

                {/* Comments List */}
                <div className="p-4 space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3 pb-4 border-b border-gray-100">
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {comment.avatar}
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-gray-900">
                            {comment.author}
                          </p>
                          <p className="text-xs text-gray-600">
                            {comment.timestamp}
                          </p>
                        </div>
                        <p className="text-gray-800 text-xs mb-2 leading-relaxed">
                          {comment.text}
                        </p>
                        <div className="flex gap-3 text-xs text-gray-600">
                          <button className="hover:text-red-600 transition font-semibold">
                            👍 {comment.likes}
                          </button>
                          <button className="hover:text-red-600 transition font-semibold">
                            👎
                          </button>
                          <button className="hover:text-red-600 transition font-semibold">
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div onClick={() => setPlay(true)} className="cursor-pointer group">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="rounded-lg w-full group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition flex items-center justify-center">
              <div className="text-white text-4xl opacity-0 group-hover:opacity-100 transition">
                ▶
              </div>
            </div>
          </div>
        </div>
      )}

      {!play && (
        <>
          <h3 className="mt-2 font-semibold text-sm line-clamp-2">
            {video.title}
          </h3>
          <p className="text-gray-600 text-sm">{video.channel}</p>
          <p className="text-gray-600 text-xs mt-1">1.2M views • 2 days ago</p>
        </>
      )}
    </>
  );
}

export default VideoCard;



// import { useNavigate } from "react-router-dom";

// function VideoCard({ video }) {
//     const navigate = useNavigate();

//     return (
//         <div
//             onClick={() => navigate(`/watch/${video.id}`)}
//             className="bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
//         >
//             <div className="w-full aspect-video bg-gray-800">
//                 <img
//                     src={video.thumbnail}
//                     alt={video.title}
//                     className="w-full h-full object-cover"
//                 />
//             </div>

//             <div className="p-3">
//                 <h3 className="font-semibold text-sm line-clamp-2">
//                     {video.title}
//                 </h3>
//                 <p className="text-gray-400 text-xs mt-1">
//                     {video.channel}
//                 </p>
//             </div>
//         </div>
//     );
// }

// export default VideoCard;

