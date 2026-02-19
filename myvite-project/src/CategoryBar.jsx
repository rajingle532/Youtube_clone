import React, { useState, useRef, useEffect } from "react";

const CATEGORIES = [
  "All",
  "Gaming",
  "Trending",
  "Music",
  "Programming",
  "React",
  "JavaScript",
  "Web Development",
  "Tutorial",
  "Comedy",
  "Sports",
  "Entertainment",
];

function CategoryBar() {
  const [activeCategory, setActiveCategory] = useState("All");
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-gray-900 border-b border-gray-800 px-2 py-3 sticky top-14 z-20 w-full overflow-x-auto">
      <div className="flex items-center gap-2 w-full">
        {/* Left Scroll Button */}
        <button
          onClick={() => scroll("left")}
          className="p-2 hover:bg-gray-800 rounded-full transition flex-shrink-0 hidden md:block text-white"
        >
          ◀
        </button>

        {/* Categories Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide flex-1 pb-2"
          style={{ scrollBehavior: "smooth" }}
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition font-semibold flex-shrink-0 ${
                activeCategory === category
                  ? "bg-white text-gray-900 hover:bg-gray-100"
                  : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => scroll("right")}
          className="p-2 hover:bg-gray-800 rounded-full transition flex-shrink-0 hidden md:block text-white"
        >
          ▶
        </button>
      </div>
    </div>
  );
}

export default CategoryBar;
