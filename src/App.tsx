/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import Navbar, { type AboutSectionId, type PageId } from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AchievementPage from './pages/AchievementPage';
import AppendixPage from './pages/AppendixPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [aboutSection, setAboutSection] = useState<AboutSectionId>('profile');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  const handleNavigate = (
    page: PageId,
    options?: { aboutSection?: AboutSectionId; memberId?: string | null }
  ) => {
    setCurrentPage(page);
    if (options?.aboutSection) {
      setAboutSection(options.aboutSection);
    }
    if (options && 'memberId' in options) {
      setSelectedMemberId(options.memberId ?? null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1916]">
      <Navbar
        currentPage={currentPage}
        aboutSection={aboutSection}
        selectedMemberId={selectedMemberId}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        <motion.div
          key={`${currentPage}-${currentPage === 'about' ? aboutSection : ''}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'about' && (
            <AboutPage activeSection={aboutSection} onSelectSection={setAboutSection} />
          )}
          {currentPage === 'achievement' && (
            <AchievementPage
              selectedMemberId={selectedMemberId}
              onSelectMember={setSelectedMemberId}
            />
          )}
          {currentPage === 'appendix' && <AppendixPage />}
          {currentPage === 'contact' && <ContactPage />}
        </motion.div>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
