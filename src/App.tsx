/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Timer, History } from 'lucide-react';
import Home from './pages/Home';
import Coding from './pages/Coding';
import Design from './pages/Design';
import Contact from './pages/Contact';
import Study from './pages/Study';

const TOP_NAV = [
  { label: 'CODING', value: 'coding' },
  { label: 'DESIGN', value: 'design' },
  { label: 'STUDY', value: 'study' },
];

const FOOTER_LINKS = [
  { label: 'ARCHIVE', href: '#' },
  { label: 'SPECS', href: '#' },
  { label: 'STADIUM', href: '#' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'coding':
        return <Coding />;
      case 'design':
        return <Design onNavigate={setCurrentPage} />;
      case 'contact':
        return <Contact />;
      case 'study':
        return <Study />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Header */}
      <header className="fixed top-0 left-0 w-full h-24 z-50 bg-track-green/90 backdrop-blur-sm border-b-2 border-track-white flex items-center justify-between px-8">
        <div 
          onClick={() => setCurrentPage('home')}
          className="text-4xl font-black italic tracking-widest leading-none cursor-pointer hover:scale-105 transition-transform"
        >
          PORTFOLIO.
        </div>
        
        <nav className="hidden md:flex items-center gap-12">
          {TOP_NAV.map((item) => (
            <button
              key={item.label}
              onClick={() => setCurrentPage(item.value)}
              className={`text-label-sm text-track-white hover:text-track-white transition-colors flex items-center gap-2 group ${currentPage === item.value ? 'opacity-100' : 'opacity-60'}`}
            >
              <div className={`w-2 h-2 rounded-full border border-track-white group-hover:bg-track-white transition-all ${currentPage === item.value ? 'bg-track-white' : ''}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setCurrentPage('contact')}
          className="bg-track-red border-2 border-track-white px-8 py-2 font-black italic text-sm hover:bg-track-white hover:text-track-red transition-all"
        >
          CONTACT
        </button>
      </header>

      {/* Page transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-grow min-h-screen"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* Global Marquee (Optional: only if you want it on all pages, or keep it per page) */}
      {currentPage === 'home' && (
        <div className="w-full h-12 bg-track-white overflow-hidden flex items-center whitespace-nowrap shrink-0">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex gap-20 text-track-green font-black italic uppercase tracking-widest text-sm"
          >
            <span>Discipline is the bridge between goals and accomplishment • Stay on track • High octane visual systems • </span>
            <span>Discipline is the bridge between goals and accomplishment • Stay on track • High octane visual systems • </span>
          </motion.div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full h-20 bg-track-green border-t-2 border-track-white flex items-center justify-between px-8 shrink-0">
        <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">
          ©1970 ATHLETIC DEPT. ALL RIGHTS RESERVED.
        </div>

        <div className="hidden sm:flex gap-8">
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[10px] font-black uppercase tracking-[0.2em] hover:underline decoration-2 underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6 opacity-60">
          <History className="w-5 h-5 pointer-events-none" />
          <Trophy className="w-5 h-5 pointer-events-none" />
          <Timer className="w-5 h-5 pointer-events-none" />
        </div>
      </footer>
    </div>
  );
}

