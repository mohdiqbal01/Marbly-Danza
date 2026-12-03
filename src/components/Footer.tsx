import { CONTACT_INFO, COURSE_INFO } from '../data/marblyData';
import type { PageId, AboutSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId, options?: { aboutSection?: AboutSectionId; memberId?: string | null }) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E5DDD5] bg-[#F3EFEA] text-[#574B44]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E5DDD5]">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/marbly-logo.png"
                alt="Marbly Danza emblem"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-[#E5DDD5] bg-white"
              />
              <div>
                <div className="font-display text-lg font-semibold text-[#1E1916]">
                  {COURSE_INFO.companyName}
                </div>
                <div className="text-xs text-[#78685E]">
                  {COURSE_INFO.tagline} · {COURSE_INFO.brandSubtitle}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-md">
              A student-run food and beverage venture under {COURSE_INFO.courseCode} ({COURSE_INFO.courseTitle}),{' '}
              {COURSE_INFO.section}, {COURSE_INFO.group} at {COURSE_INFO.university}.
            </p>
            <p className="text-xs text-[#78685E]">
              Supervised by {COURSE_INFO.lecturer} · Report Date: {COURSE_INFO.reportDate}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-sm font-semibold text-[#1E1916] font-sans">Site Pages</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#1E1916] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about', { aboutSection: 'profile' })}
                  className="hover:text-[#1E1916] transition-colors cursor-pointer"
                >
                  About us & BMC
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('achievement', { memberId: null })}
                  className="hover:text-[#1E1916] transition-colors cursor-pointer"
                >
                  Personal Achievement
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('appendix')}
                  className="hover:text-[#1E1916] transition-colors cursor-pointer"
                >
                  Appendix & Survey
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#1E1916] transition-colors cursor-pointer"
                >
                  Contact & Order
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-sm font-semibold text-[#1E1916] font-sans">Order & Social Channels</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                WhatsApp Orders:{' '}
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[#8B4513] hover:underline"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                Instagram:{' '}
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#8B4513] hover:underline"
                >
                  {CONTACT_INFO.instagramHandle}
                </a>
              </li>
              <li>
                TikTok:{' '}
                <a
                  href={CONTACT_INFO.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#8B4513] hover:underline"
                >
                  {CONTACT_INFO.tiktokHandle}
                </a>
              </li>
              <li>
                Facebook:{' '}
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#8B4513] hover:underline"
                >
                  {CONTACT_INFO.facebookLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78685E]">
          <span>Marbly Danza · Universiti Malaysia Sabah · Section 15 Group 1</span>
          <span>Cash on Delivery (UMS & 1Borneo) · Self-Pickup Available</span>
        </div>
      </div>
    </footer>
  );
}
