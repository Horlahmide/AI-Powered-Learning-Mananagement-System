import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ScrollToTop from "./components/Layout/ScrollToTop";

// Lazy load components for professional performance
const Dashboard = lazy(() => import("./components/Dashboard/Dashboard"));
const Analytics = lazy(() => import("./components/Analytics/Analytics"));
const PracticeQuizzes = lazy(() => import("./components/PracticeQuizzes/PracticeQuizzes"));
const UploadContent = lazy(() => import("./components/UploadContent/UploadContent"));
const ResultsViewer = lazy(() => import("./components/ResultsViewer/ResultsViewer"));
const HistoryVault = lazy(() => import("./components/HistoryVault/HistoryVault"));
const NotFound = lazy(() => import("./components/Layout/NotFound"));

// Professional loading fallback
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '60vh',
    flexDirection: 'column',
    gap: '16px'
  }}>
    <div className="spinner" style={{
      width: '40px',
      height: '40px',
      border: '3px solid var(--color-surface-container)',
      borderTop: '3px solid var(--color-secondary)',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }}></div>
    <p style={{ color: 'var(--color-outline)', fontWeight: 500 }}>Loading Study Space...</p>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="/upload" element={<UploadContent />} />
          <Route path="/results" element={<ResultsViewer />} />
          <Route path="/practice" element={<PracticeQuizzes />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/history" element={<HistoryVault />} />
          
          {/* Professional 404 Handling */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
