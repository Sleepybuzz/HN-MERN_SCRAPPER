import { useEffect, useState, useCallback } from "react";
import api from "../api/axiosInstance";
import StoryCard from "../components/StoryCard";
import Pagination from "../components/Pagination";

const StoriesPage = ({ refreshTrigger }) => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const LIMIT = 10;

  const fetchStories = useCallback(async (currentPage) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/stories?page=${currentPage}&limit=${LIMIT}`);
      setStories(data.stories);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch {
      setError("Failed to load stories. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStories(page);
  }, [page, fetchStories, refreshTrigger]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
        <span className="stories-title">
          Top Stories — {total} total
        </span>
        <span className="stories-title" style={{ color: "var(--orange)" }}>
          Sorted by points
        </span>
      </div>

      {stories.length === 0 ? (
        <div className="bookmarks-empty">
          <p>No stories yet. Click "↺ Scrape" to fetch from Hacker News.</p>
        </div>
      ) : (
        stories.map((story, i) => (
          <StoryCard
            key={story._id}
            story={story}
            rank={(page - 1) * LIMIT + i + 1}
          />
        ))
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );
};

export default StoriesPage;
