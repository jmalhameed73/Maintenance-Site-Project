import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { QuickRequestModal } from '@/components/QuickRequestModal';
import { ToastProvider } from '@/components/Toast';
import { RouterProvider, useLocation } from '@/lib/router';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { BlogPage } from '@/pages/BlogPage';
import { ContactPage } from '@/pages/ContactPage';
import { AdminPage } from '@/pages/AdminPage';
import { testConnection } from '@/lib/db';

const routes: Record<string, () => JSX.Element> = {
  '/': HomePage,
  '/about': AboutPage,
  '/services': ServicesPage,
  '/blog': BlogPage,
  '/contact': ContactPage,
  '/admin': AdminPage,
};

function Routes() {
  const path = useLocation();
  const Page = routes[path] ?? HomePage;
  const isAdmin = path.startsWith('/admin');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={path}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
      >
        {isAdmin ? (
          <AdminPage />
        ) : (
          <div className="flex min-h-screen flex-col bg-slate-950">
            <Page />
            <Footer />
            <WhatsAppButton />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [quickOpen, setQuickOpen] = useState(false);

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <ToastProvider>
      <RouterProvider>
        <div className="flex min-h-screen flex-col bg-slate-950">
          <Header onQuickRequest={() => setQuickOpen(true)} />
          <main className="flex-1">
            <Routes />
          </main>
        </div>
      </RouterProvider>
      <QuickRequestModal open={quickOpen} onClose={() => setQuickOpen(false)} />
    </ToastProvider>
  );
}