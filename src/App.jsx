import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

const HomePage = lazy(() => import('./pages/HomePage'));
const MateriPage = lazy(() => import('./pages/MateriPage'));
const KuisPage = lazy(() => import('./pages/KuisPage'));

function PageFallback() {
  return (
    <div className="glass-panel rounded-2xl p-10 text-center text-sm text-slate-600 font-mono">
      Memuat halaman...
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <div className="mineral-canvas flex flex-col min-h-screen">
        <Navbar />
        <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/materi" element={<MateriPage />} />
              <Route path="/kuis" element={<KuisPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
