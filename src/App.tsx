import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { BookingModal } from './components/BookingModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { FilmGrain } from './components/motion/FilmGrain';
import { BackToTop } from './components/motion/BackToTop';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isDesktop;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedBookingService, setSelectedBookingService] = useState<string>('Bridal Hair Styling');
  const isDesktop = useIsDesktop();

  // Handle browser back/forward or simple URL hash sync if useful
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (['home', 'services', 'gallery', 'about', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setSelectedBookingService(serviceName);
    }
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
  };

  return (
      <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#211B22] selection:bg-[#3D1E43] selection:text-white relative">
        {/* Global Navigation */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Main Page Content with Smooth Page Transitions */}
        <main className="flex-1 w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {currentPage === 'home' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onOpenBooking={handleOpenBooking}
                />
              )}
              {currentPage === 'services' && (
                <ServicesPage
                  onNavigate={handleNavigate}
                  onOpenBooking={handleOpenBooking}
                />
              )}
              {currentPage === 'gallery' && (
                <GalleryPage
                  onNavigate={handleNavigate}
                  onOpenBooking={handleOpenBooking}
                />
              )}
              {currentPage === 'about' && (
                <AboutPage
                  onNavigate={handleNavigate}
                  onOpenBooking={() => handleOpenBooking()}
                />
              )}
              {currentPage === 'contact' && (
                <ContactPage
                  onNavigate={handleNavigate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Footer */}
        <Footer
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Fixed WhatsApp Floating Button */}
        <WhatsAppFloatingButton />

        {/* Signature motion layer */}
        {isDesktop && <ScrollProgress />}
        {isDesktop && <FilmGrain />}
        <BackToTop />

        {/* Quick Booking Modal */}
        <AnimatePresence>
          {isBookingModalOpen && (
            <BookingModal
              onClose={handleCloseBooking}
              preselectedService={selectedBookingService}
            />
          )}
        </AnimatePresence>
      </div>
      </MotionConfig>
  );
}
