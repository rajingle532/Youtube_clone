import React from "react";

const SIDEBAR_ITEMS = [
  { id: 1, icon: "🏠", label: "Home" },
  { id: 2, icon: "📹", label: "Shorts" },
  { id: 3, icon: "🔔", label: "Subscriptions" },
  { id: 4, icon: "📚", label: "Library" },
];

const SIDEBAR_ITEMS_BOTTOM = [
  { id: 5, icon: "⚙️", label: "Settings" },
  { id: 6, icon: "📞", label: "Help" },
];

function YouTubeSidebar({ isOpen }) {
  return (
    <>
      {/* Desktop Sidebar - Always visible on md and up */}
      <div className="hidden md:flex md:flex-col w-64 bg-gray-900 text-white border-r border-gray-800 overflow-y-auto">
        {/* Main Items */}
        <div className="space-y-1 p-3">{SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-gray-800 transition ${
                item.id === 1 ? "bg-gray-800" : ""
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t border-gray-800 my-4"></div>

        {/* Bottom Items */}
        <div className="space-y-1 p-3">
          {SIDEBAR_ITEMS_BOTTOM.map((item) => (
            <button
              key={item.id}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-gray-800 transition text-gray-400 hover:text-white"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Sidebar - Toggle overlay */}
      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"></div>
          <div className="fixed left-0 top-0 mt-14 w-64 h-screen bg-gray-900 text-white border-r border-gray-800 overflow-y-auto z-30 md:hidden">
            {/* Main Items */}
            <div className="space-y-1 p-3">
              {SIDEBAR_ITEMS.map((item) => (
                <button
                  key={item.id}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-gray-800 transition ${
                    item.id === 1 ? "bg-gray-800" : ""
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="border-t border-gray-800 my-4"></div>

            {/* Bottom Items */}
            <div className="space-y-1 p-3">
              {SIDEBAR_ITEMS_BOTTOM.map((item) => (
                <button
                  key={item.id}
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-gray-800 transition text-gray-400 hover:text-white"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default YouTubeSidebar;
