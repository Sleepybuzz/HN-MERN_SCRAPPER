import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosInstance";
import StoryCard from "../components/StoryCard";

const BookmarkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
  </svg>
);

const BookmarksPage = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookmarks = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/auth/me");
        setBookmarks(data.user.bookmarks || []);
      } catch {
        setError("Failed to load bookmarks.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, []);

  const handleBookmarkChange = (storyId, isBookmarked) => {
    if (!isBookmarked) {
      setBookmarks((prev) => prev.filter((s) => s._id !== storyId));
    }
  };

  if (loading) {
    return (
      <div className="page-content">
        <div className="loading-container"><div className="spinner" /></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-content">
        <div className="error-msg">{error}</div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="stories-header">
        <span className="stories-title">Your Bookmarks — {bookmarks.length}</span>
      </div>

      {bookmarks.length === 0 ? (
        <div className="bookmarks-empty">
          <BookmarkIcon />
          <h3>No bookmarks yet</h3>
          <p>Browse <Link to="/" style={{ color: "var(--orange)" }}>stories</Link> and bookmark the ones you like.</p>
        </div>
      ) : (
        bookmarks.map((story, i) => (
          <StoryCard
            key={story._id}
            story={story}
            rank={i + 1}
            onBookmarkChange={handleBookmarkChange}
          />
        ))
      )}
    </div>
  );
};

export default BookmarksPage;
