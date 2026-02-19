import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ onToggleApp }) {
  const [search, setSearch] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter" && search.trim()) {
      navigate(`/?search=${encodeURIComponent(search)}`);
      setSearch("");
    }
  };

  const handleSearchClick = () => {
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search)}`);
      setSearch("");
    }
  };

  const handleSignIn = () => {
    setIsSignedIn(true);
    setShowSignIn(false);
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
  };

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-full px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo Section */}
            <div
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
              onClick={() => navigate("/")}
            >
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-bold">▶</span>
              </div>
              <span className="text-2xl font-bold text-black hidden sm:inline">
                MyTube
              </span>
            </div>

            {/* Search Bar - Main */}
            <div className="flex-1 max-w-md">
              <div className="flex items-center bg-gray-100 border border-gray-300 rounded-full px-4 py-2 hover:bg-white hover:border-gray-400 transition">
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={handleSearch}
                  className="bg-transparent outline-none w-full text-sm text-black placeholder-gray-500"
                />
                <button
                  onClick={handleSearchClick}
                  className="ml-2 text-gray-600 hover:text-black transition"
                >
                  🔍
                </button>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              {/* YouTube Homepage Button */}
              <button
                onClick={() => onToggleApp("youtube-home")}
                className="px-3 py-1 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition text-sm font-semibold hidden md:inline-block"
                title="YouTube Homepage"
              >
                📺 Home
              </button>

              {/* Toggle Google Search */}
              <button
                onClick={() => onToggleApp("google")}
                className="px-3 py-1 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition text-sm font-semibold hidden md:inline-block"
                title="Switch to Google Search"
              >
                🔍 Google
              </button>

              {/* Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 hover:bg-gray-100 rounded-full transition hidden md:block"
                title="Menu"
              >
                ☰
              </button>

              {/* Sign In / User Profile */}
              {isSignedIn ? (
                <div className="relative group">
                  <button className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center hover:ring-2 hover:ring-red-400 transition text-sm font-bold text-white">
                    U
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl hidden group-hover:block z-50">
                    <div className="p-3 border-b border-gray-200">
                      <p className="font-semibold text-gray-900">User Account</p>
                      <p className="text-sm text-gray-600">user@example.com</p>
                    </div>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-900 transition">
                      👤 Channel
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-900 transition">
                      ⚙️ Settings
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-900 transition">
                      📞 Help
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 font-semibold rounded-b-lg transition"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowSignIn(true)}
                  className="px-6 py-2 border border-red-600 text-red-600 font-semibold rounded-full hover:bg-red-50 transition"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 md:hidden">
              <div className="flex flex-col gap-3">
                <button className="hover:bg-gray-200 p-2 rounded text-left transition">
                  📺 Home
                </button>
                <button className="hover:bg-gray-200 p-2 rounded text-left transition">
                  🔥 Trending
                </button>
                <button className="hover:bg-gray-200 p-2 rounded text-left transition">
                  🎬 Subscriptions
                </button>
                <button className="hover:bg-gray-200 p-2 rounded text-left transition">
                  📚 Library
                </button>
                <div className="border-t border-gray-300 pt-3 space-y-2">
                  <button
                    onClick={() => onToggleApp("youtube-home")}
                    className="hover:bg-purple-100 p-2 rounded text-left transition font-semibold text-purple-600 w-full"
                  >
                    📺 YouTube Home
                  </button>
                  <button
                    onClick={() => onToggleApp("google")}
                    className="hover:bg-blue-100 p-2 rounded text-left transition font-semibold text-blue-600 w-full"
                  >
                    🔍 Google Search
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Sign In Modal */}
      {showSignIn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4 shadow-2xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h2>
              <p className="text-gray-600 mb-6">Welcome to MyTube</p>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <button
                onClick={handleSignIn}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Sign In
              </button>
            </div>

            <div className="mt-4 text-center">
              <button
                onClick={() => setShowSignIn(false)}
                className="text-gray-600 hover:text-gray-900 text-sm"
              >
                ✕ Cancel
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 text-sm">
                Don't have an account?{" "}
                <button className="text-red-600 font-semibold hover:underline">
                  Create one
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
