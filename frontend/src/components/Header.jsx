import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import { useState } from "react";

const Header = ({ onScrapeSuccess }) => {
  const { isAuthenticated, user, logout } = useAuth();
  const [scraping, setScraping] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleScrape = async () => {
    setScraping(true);
    try {
      const { data } = await api.post("/scrape");
      showToast(`✓ ${data.message}`);
      if (onScrapeSuccess) onScrapeSuccess();
    } catch {
      showToast("✗ Scrape failed");
    } finally {
      setScraping(false);
    }
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="header-logo">
            <span className="logo-box">Y</span>
            HN Reader
          </NavLink>

          <nav className="header-nav">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              Stories
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/bookmarks" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Bookmarks
              </NavLink>
            )}
          </nav>

          <div className="header-actions">
            <button className="btn btn-scrape" onClick={handleScrape} disabled={scraping}>
              {scraping ? "Scraping…" : "↺ Scrape"}
            </button>

            {isAuthenticated ? (
              <>
                <span className="header-username">{user?.username}</span>
                <button className="btn btn-ghost" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-ghost">Login</NavLink>
                <NavLink to="/register" className="btn btn-primary">Register</NavLink>
              </>
            )}
          </div>
        </div>
      </header>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
};

export default Header;
