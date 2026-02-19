import React, { useState } from "react";
import YouTubeNavbar from "./YouTubeNavbar";
import YouTubeSidebar from "./YouTubeSidebar";
import CategoryBar from "./CategoryBar";
import VideoGrid from "./VideoGrid";

function YouTubeHomepage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
      {/* Sidebar - Single instance, handled by component */}
      <YouTubeSidebar isOpen={isSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Navbar */}
        <YouTubeNavbar
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />

        {/* Category Bar */}
        <CategoryBar />

        {/* Videos Grid */}
        <div className="flex-1 overflow-y-auto bg-gray-900">
          <VideoGrid />
        </div>
      </div>

      {/* Close sidebar on overlay click */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default YouTubeHomepage;
