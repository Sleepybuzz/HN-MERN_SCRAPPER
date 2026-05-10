import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import StoriesPage from "./pages/StoriesPage";
import BookmarksPage from "./pages/BookmarksPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleScrapeSuccess = () => setRefreshTrigger((n) => n + 1);

  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="app-shell">
          <Header onScrapeSuccess={handleScrapeSuccess} />
          <Routes>
            <Route path="/" element={<StoriesPage refreshTrigger={refreshTrigger} />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/bookmarks"
              element={
                <ProtectedRoute>
                  <BookmarksPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
