import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import CarouselManager from './pages/CarouselManager';
import BlogManager from './pages/BlogManager';
import BlogPostDetail from './pages/BlogPostDetail';
import FounderManager from './pages/FounderManager';
import OpportunitiesManager from './pages/OpportunitiesManager';

// Layout
import Sidebar from './components/Sidebar';
import Header from './components/Header';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
        <Toaster position="top-right" toastClassName="glass" />
      </BrowserRouter>
    </AuthProvider>
  );
}

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#000000] text-[#e5e1e4]">
      {!isLoginPage && (
        <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      )}
      <div className={!isLoginPage ? 'md:ml-[280px]' : ''}>
        {!isLoginPage && <Header />}
        <main className="p-4 lg:p-6 xl:p-8">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/carousel" element={
              <ProtectedRoute>
                <CarouselManager />
              </ProtectedRoute>
            } />
            <Route path="/posts" element={
              <ProtectedRoute>
                <BlogManager />
              </ProtectedRoute>
            } />
            <Route path="/posts/:slug" element={
              <ProtectedRoute>
                <BlogPostDetail />
              </ProtectedRoute>
            } />
            <Route path="/founder" element={
              <ProtectedRoute>
                <FounderManager />
              </ProtectedRoute>
            } />
            <Route path="/opportunities" element={
              <ProtectedRoute>
                <OpportunitiesManager />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;