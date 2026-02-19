import React, { useState } from "react";

function YouTubeNavbar({ onToggleSidebar, isSidebarOpen }) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <nav className="sticky top-0 z-40 bg-gray-900 text-white px-4 py-3 flex items-center justify-between border-b border-gray-800">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Hamburger Menu */}
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-gray-800 rounded-full transition"
          title="Menu"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>

        {/* Logo */}
        <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition">
          <div className="text-2xl font-bold">▶</div>
          <span className="text-xl font-bold hidden sm:inline">YouTube</span>
        </div>
      </div>

      {/* Center - Search Bar */}
      <div className="flex-1 max-w-2xl px-4">
        <div className="flex items-center bg-gray-800 border border-gray-700 rounded-full px-4 py-2 hover:border-gray-600 transition">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent outline-none w-full text-white placeholder-gray-500"
          />
          <button className="ml-2 p-2 hover:bg-gray-700 rounded-full transition">
            🔍
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Create Button */}
        <button
          className="p-2 hover:bg-gray-800 rounded-full transition"
          title="Create"
        >
          ➕
        </button>

        {/* Notifications */}
        <button
          className="p-2 hover:bg-gray-800 rounded-full transition relative"
          title="Notifications"
        >
          🔔
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
        </button>

        {/* Profile Avatar */}
        <button
          className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold hover:opacity-80 transition"
          title="Profile"
        >
          U
        </button>
      </div>
    </nav>
  );
}

export default YouTubeNavbar;
