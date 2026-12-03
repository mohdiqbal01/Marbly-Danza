import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/marblyData';

export type PageId = 'home' | 'about' | 'achievement' | 'appendix' | 'contact';
export type AboutSectionId = 'profile' | 'bmc' | 'financials' | 'risk';

interface NavbarProps {
  currentPage: PageId;
  aboutSection: AboutSectionId;
  selectedMemberId: string | null;
  onNavigate: (page: PageId, options?: { aboutSection?: AboutSectionId; memberId?: string | null }) => void;
}

const ABOUT_SUBPAGES: { id: AboutSectionId; label: string }[] = [
  { id: 'profile', label: 'Company Profile & Vision' },
  { id: 'bmc', label: 'Business Model Canvas' },
  { id: 'financials', label: 'Cost & Revenue Structure' },
  { id: 'risk', label: 'Risk & Future Plan' },
];

export default function Navbar({
  currentPage,
  aboutSection,
  selectedMemberId,
  onNavigate,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<'about' | 'achievement' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    page: PageId,
    options?: { aboutSection?: AboutSectionId; memberId?: string | null }
  ) => {
    onNavigate(page, options);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5DDD5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xl font-semibold tracking-tight text-[#1E1916] hover:text-[#8B4513] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Marbly Danza
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#574B44]">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              currentPage === 'home'
                ? 'text-[#1E1916] border-[#8B4513]'
                : 'border-transparent hover:text-[#1E1916] hover:border-[#D5C9BE]'
            }`}
          >
            Home
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
              aria-expanded={openDropdown === 'about'}
              className={`py-1 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPage === 'about'
                  ? 'text-[#1E1916] border-[#8B4513]'
                  : 'border-transparent hover:text-[#1E1916] hover:border-[#D5C9BE]'
              }`}
            >
              <span>About us</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full mt-2 w-60 bg-white border border-[#E5DDD5] rounded-lg shadow-lg py-1.5 z-50">
                {ABOUT_SUBPAGES.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleLinkClick('about', { aboutSection: sub.id })}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                      currentPage === 'about' && aboutSection === sub.id
                        ? 'bg-[#F3EFEA] text-[#1E1916] font-semibold'
                        : 'text-[#574B44] hover:bg-[#FAF8F5] hover:text-[#1E1916]'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'achievement' ? null : 'achievement')}
              aria-expanded={openDropdown === 'achievement'}
              className={`py-1 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPage === 'achievement'
                  ? 'text-[#1E1916] border-[#8B4513]'
                  : 'border-transparent hover:text-[#1E1916] hover:border-[#D5C9BE]'
              }`}
            >
              <span>Personal Achievement</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'achievement' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'achievement' && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-white border border-[#E5DDD5] rounded-lg shadow-lg py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => handleLinkClick('achievement', { memberId: null })}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer border-b border-[#F3EFEA] ${
                    currentPage === 'achievement' && !selectedMemberId
                      ? 'bg-[#F3EFEA] text-[#1E1916] font-semibold'
                      : 'text-[#574B44] hover:bg-[#FAF8F5] hover:text-[#1E1916]'
                  }`}
                >
                  All 7 Group 1 Members
                </button>
                {TEAM_MEMBERS.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => handleLinkClick('achievement', { memberId: member.id })}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      currentPage === 'achievement' && selectedMemberId === member.id
                        ? 'bg-[#F3EFEA] text-[#1E1916] font-semibold'
                        : 'text-[#574B44] hover:bg-[#FAF8F5] hover:text-[#1E1916]'
                    }`}
                  >
                    <span className="truncate">{member.shortName}</span>
                    <span className="text-xs text-[#8C7B70] shrink-0">{member.role}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('appendix')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              currentPage === 'appendix'
                ? 'text-[#1E1916] border-[#8B4513]'
                : 'border-transparent hover:text-[#1E1916] hover:border-[#D5C9BE]'
            }`}
          >
            Appendix
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              currentPage === 'contact'
                ? 'text-[#1E1916] border-[#8B4513]'
                : 'border-transparent hover:text-[#1E1916] hover:border-[#D5C9BE]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#FAF8F5] bg-[#8B4513] rounded-md hover:bg-[#72380F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Kek Batik
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1E1916] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5DDD5] bg-white px-4 py-4 space-y-4">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`block w-full text-left py-2 text-sm font-semibold cursor-pointer ${
              currentPage === 'home' ? 'text-[#8B4513]' : 'text-[#1E1916]'
            }`}
          >
            Home
          </button>

          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#8C7B70] py-1">About us</div>
            <div className="pl-3 space-y-1 border-l border-[#E5DDD5]">
              {ABOUT_SUBPAGES.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleLinkClick('about', { aboutSection: sub.id })}
                  className={`block w-full text-left py-1.5 text-sm cursor-pointer ${
                    currentPage === 'about' && aboutSection === sub.id
                      ? 'text-[#8B4513] font-semibold'
                      : 'text-[#574B44]'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleLinkClick('achievement', { memberId: null })}
              className={`block w-full text-left py-1.5 text-sm font-semibold cursor-pointer ${
                currentPage === 'achievement' ? 'text-[#8B4513]' : 'text-[#1E1916]'
              }`}
            >
              Personal Achievement (All 7 Members)
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('appendix')}
            className={`block w-full text-left py-2 text-sm font-semibold cursor-pointer ${
              currentPage === 'appendix' ? 'text-[#8B4513]' : 'text-[#1E1916]'
            }`}
          >
            Appendix
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`block w-full text-left py-2 text-sm font-semibold cursor-pointer ${
              currentPage === 'contact' ? 'text-[#8B4513]' : 'text-[#1E1916]'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="w-full py-2.5 px-4 text-sm font-semibold text-[#FAF8F5] bg-[#8B4513] rounded-md hover:bg-[#72380F] transition-colors cursor-pointer"
          >
            Order Kek Batik · RM4/Box
          </button>
        </div>
      )}
    </header>
  );
}
