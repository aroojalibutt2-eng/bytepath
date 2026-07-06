import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import LessonPage from "./pages/Lesson";
import QuizPage from "./pages/Quiz";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";

// Context
import { AuthProvider, useAuth } from "./context/AuthContext";

function AppContent() {
  const { isAuthenticated, profile, login, logout, updateProfile } = useAuth();

  // Sync profile from localStorage on mount (if needed)
  useEffect(() => {
    if (isAuthenticated) {
      // Ensure profile is up‑to‑date (login already loads it)
    }
  }, [isAuthenticated]);

  const handleLoginSuccess = () => {
    // AuthProvider already loads token/profile from localStorage
    login();
  };

  const handleLogout = () => {
    logout();
  };

  const handleUpdatePoints = (pointsAwarded: number) => {
    if (isAuthenticated) return;
    updateProfile({
      points: profile.points + pointsAwarded,
    });
  };

  const handleSyncProgress = (data: { points?: number; streakDays?: number; completedQuizzes?: number }) => {
    updateProfile(data);
  };

  return (
    <Router>
      <Routes>
        {/* Public landing page */}
        <Route
          path="/"
          element={
            <Home
              profile={profile}
              isAuthenticated={isAuthenticated}
              onLogout={handleLogout}
            />
          }
        />
        {/* Auth pages */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Auth onLoginSuccess={handleLoginSuccess} />
            )
          }
        />
        <Route
          path="/signup"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Auth onLoginSuccess={handleLoginSuccess} />
            )
          }
        />
        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Dashboard profile={profile} isAuthenticated={isAuthenticated} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        {/* Lesson */}
        <Route
          path="/lesson"
          element={
            <LessonPage
              profile={profile}
              isAuthenticated={isAuthenticated}
              onUpdatePoints={handleUpdatePoints}
              onSyncProgress={handleSyncProgress}
            />
          }
        />
        {/* Quiz page */}
        <Route
          path="/quiz/:lessonId"
          element={
            <QuizPage
              profile={profile}
              isAuthenticated={isAuthenticated}
              onUpdatePoints={handleUpdatePoints}
              onSyncProgress={handleSyncProgress}
            />
          }
        />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}