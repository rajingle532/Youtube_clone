import React, { useState, useRef, useEffect, useCallback } from "react";

const DUMMY_RESULTS = [
  {
    id: 1,
    title: "React - A JavaScript library for building user interfaces",
    url: "react.dev",
    description:
      "Learn about React, a declarative, efficient, and flexible JavaScript library for building user interfaces with components.",
    thumbnail: "https://via.placeholder.com/200x120?text=React",
  },
  {
    id: 2,
    title: "Web Development Tutorial - MDN Web Docs",
    url: "developer.mozilla.org",
    description:
      "Comprehensive guide to web development including HTML, CSS, JavaScript, and modern frameworks.",
    thumbnail: "https://via.placeholder.com/200x120?text=MDN",
  },
  {
    id: 3,
    title: "Tailwind CSS - Utility-First CSS Framework",
    url: "tailwindcss.com",
    description:
      "A utility-first CSS framework for rapidly building custom designs.",
    thumbnail: "https://via.placeholder.com/200x120?text=Tailwind",
  },
  {
    id: 4,
    title: "JavaScript Guide - Learn JavaScript Online",
    url: "javascript.info",
    description:
      "Modern JavaScript tutorial covering basics to advanced concepts.",
    thumbnail: "https://via.placeholder.com/200x120?text=JavaScript",
  },
  {
    id: 5,
    title: "Web Performance Optimization Tips",
    url: "web.dev",
    description:
      "Best practices for optimizing web performance and user experience.",
    thumbnail: "https://via.placeholder.com/200x120?text=Performance",
  },
];

function ResultCard({ result }) {
  return (
    <div className="mb-6 pb-6 border-b border-gray-200 hover:bg-gray-50 p-2 rounded transition">
      <div className="flex gap-4">
        {/* Thumbnail */}
        <img
          src={result.thumbnail}
          alt={result.title}
          className="w-40 h-24 rounded object-cover flex-shrink-0 hidden sm:block border border-gray-200"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* URL */}
          <div className="text-sm text-green-700 mb-1 truncate">
            {result.url}
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold text-blue-600 hover:underline cursor-pointer mb-2 line-clamp-2">
            {result.title}
          </h3>

          {/* Description */}
          <p className="text-gray-700 text-sm line-clamp-2">
            {result.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        placeholder="Search the web..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button
        onClick={onSearch}
        className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-semibold"
      >
        🔍 Search
      </button>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="animate-pulse">
          <div className="h-3 bg-gray-300 rounded w-24 mb-3"></div>
          <div className="h-6 bg-gray-300 rounded w-3/4 mb-3"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6"></div>
        </div>
      ))}
    </div>
  );
}

function GoogleSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef(null);

  // Search handler
  const handleSearch = useCallback(() => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setResults([]);
    setPage(1);
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setResults(DUMMY_RESULTS);
      setLoading(false);
      setHasMore(true);
    }, 500);
  }, [searchQuery]);

  // Load more results (infinite scroll)
  const loadMoreResults = useCallback(() => {
    if (!isSearching || loading || !hasMore) return;

    setLoading(true);

    // Simulate API call for next page
    setTimeout(() => {
      const newPage = page + 1;
      const newResults = DUMMY_RESULTS.map((r) => ({
        ...r,
        id: r.id + newPage * 100,
      }));
      setResults((prev) => [...prev, ...newResults]);
      setPage(newPage);
      setLoading(false);

      // Stop infinite scroll after 3 pages
      if (newPage >= 3) {
        setHasMore(false);
      }
    }, 500);
  }, [page, loading, hasMore, isSearching]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && isSearching) {
          loadMoreResults();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [loadMoreResults, hasMore, loading, isSearching]);

  return (
    <div className="min-h-screen bg-white">
      {!isSearching ? (
        // Landing Page
        <div className="min-h-screen flex flex-col items-center justify-center px-4">
          {/* Logo */}
          <div className="text-6xl font-bold mb-8 text-center">
            <span className="text-blue-600">G</span>
            <span className="text-red-600">o</span>
            <span className="text-yellow-600">o</span>
            <span className="text-blue-600">g</span>
            <span className="text-green-600">l</span>
            <span className="text-red-600">e</span>
          </div>

          {/* Search Bar */}
          <div className="w-full max-w-2xl mb-8">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
            />
          </div>

          {/* Quick Links */}
          <div className="flex gap-4 text-sm">
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded transition">
              Google Search
            </button>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded transition">
              I'm Feeling Lucky
            </button>
          </div>

          {/* Language Links */}
          <div className="absolute bottom-4 left-0 right-0 text-center text-sm text-gray-600">
            <span>Google offered in: </span>
            <button className="text-blue-600 hover:underline">Español</button>
            <span> • </span>
            <button className="text-blue-600 hover:underline">Français</button>
            <span> • </span>
            <button className="text-blue-600 hover:underline">العربية</button>
          </div>
        </div>
      ) : (
        // Results Page
        <div className="bg-white">
          {/* Sticky Header */}
          <div className="sticky top-0 z-40 bg-white border-b border-gray-200 p-4">
            <div className="max-w-6xl mx-auto flex items-center gap-4">
              {/* Logo */}
              <div
                onClick={() => setIsSearching(false)}
                className="text-2xl font-bold cursor-pointer hover:opacity-80 transition"
              >
                <span className="text-blue-600">G</span>
                <span className="text-red-600">o</span>
                <span className="text-yellow-600">o</span>
                <span className="text-blue-600">g</span>
                <span className="text-green-600">l</span>
                <span className="text-red-600">e</span>
              </div>

              {/* Search Bar */}
              <div className="flex-1 max-w-md">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold text-sm"
              >
                🔍
              </button>
            </div>
          </div>

          {/* Results Container */}
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="text-sm text-gray-600 mb-6">
              About {results.length * 1000} results
            </div>

            {/* Results List */}
            <div>
              {results.map((result) => (
                <ResultCard key={result.id} result={result} />
              ))}
            </div>

            {/* Loading Skeleton */}
            {loading && <LoadingSkeleton />}

            {/* Infinite Scroll Trigger */}
            <div ref={observerTarget} className="h-10 flex items-center justify-center">
              {loading && <div className="text-gray-600 text-sm">Loading more results...</div>}
              {!hasMore && results.length > 0 && (
                <div className="text-gray-600 text-sm">No more results</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GoogleSearch;
