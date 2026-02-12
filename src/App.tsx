import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

// Lazy load pages to reduce initial bundle size
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const Signup = lazy(() => import('./pages/Signup').then(m => ({ default: m.Signup })));
const BookDetails = lazy(() => import('./pages/BookDetails').then(m => ({ default: m.BookDetails })));
const AddEditBook = lazy(() => import('./pages/AddEditBook').then(m => ({ default: m.AddEditBook })));
const Profile = lazy(() => import('./pages/Profile').then(m => ({ default: m.Profile })));
const NotFoundRedirect = lazy(() => import('./pages/NotFoundRedirect').then(m => ({ default: m.NotFoundRedirect })));

// Loading component
function PageLoader() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827] flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#1E3A8A] border-r-transparent"></div>
        <p className="mt-4 text-[#6B7280] dark:text-[#9CA3AF]">Loading...</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/book/:id" element={<BookDetails />} />
                  <Route path="/add-book" element={<AddEditBook />} />
                  <Route path="/edit-book/:id" element={<AddEditBook />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<NotFoundRedirect />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <Toaster 
              position="top-right"
              toastOptions={{
                classNames: {
                  success: 'bg-[#10B981] text-[#FFFFFF]',
                  error: 'bg-[#DC2626] text-[#FFFFFF]',
                },
              }}
            />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
