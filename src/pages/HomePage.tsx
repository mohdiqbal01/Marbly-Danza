import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, MessageCircle, ShoppingBag, Users } from 'lucide-react';
import ResilientImage from '../components/ResilientImage';
import { CONTACT_INFO, COURSE_INFO, SURVEY_QUESTIONS, TEAM_MEMBERS } from '../data/marblyData';
import type { AboutSectionId, PageId } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageId, options?: { aboutSection?: AboutSectionId; memberId?: string | null }) => void;
}

type ShowcaseView = 'box' | 'tray' | 'poster';

const SHOWCASE_CONTENT: Record<
  ShowcaseView,
  { title: string; subtitle: string; image: string; alt: string; notes: { label: string; detail: string }[] }
> = {
  box: {
    title: 'The RM4 Ready-to-Eat Box',
    subtitle: '4 generous chocolate biscuit slices packed fresh on a lace paper doily',
    image: '/images/kek-batik-box.png',
    alt: '4 slices of Kek Batik packed in clear food-grade container with paper doily',
    notes: [
      { label: '01. Rich Cocoa Glaze', detail: 'Smooth dark chocolate coating layered throughout every bite.' },
      { label: '02. Crunchy Marie Biscuit', detail: 'Crisp biscuit mosaic creating the signature Marbly pattern.' },
      { label: '03. Hygienic Clamshell Pack', detail: 'Food-grade container lined with paper doily for clean grab-and-go.' },
    ],
  },
  tray: {
    title: 'Whole Loyang Artisan Batch',
    subtitle: 'Hand-portioned from freshly delivered trays into 23 uniform student boxes',
    image: '/images/kek-batik-tray.png',
    alt: 'Full loyang tray of freshly sliced Kek Batik',
    notes: [
      { label: '01. Trusted Supplier Craft', detail: 'Sourced whole from vetted third-party bakers for consistent taste.' },
      { label: '02. 23 Boxes Per Loyang', detail: 'Precision-sliced using sanitized tools into 92 individual pieces.' },
      { label: '03. Zero-Spoilage Storage', detail: 'Kept cool and dispatched promptly via UMS & 1Borneo slots.' },
    ],
  },
  poster: {
    title: 'Official Campus Campaign',
    subtitle: 'Every Bite Makes You Dance — scan, tap WhatsApp, or pick up between lectures',
    image: '/images/poster-teaser.png',
    alt: 'Marbly Danza Every Bite Makes You Dance campaign visual',
    notes: [
      { label: '01. Student-Friendly Price', detail: '61.5% of surveyed buyers chose 4 slices for RM4.00 as the sweet spot.' },
      { label: '02. Instant WhatsApp Orders', detail: 'Confirm your slot directly on 011-1208-2692 with zero app clutter.' },
      { label: '03. 4 Campus Pickup Hubs', detail: 'Lobby Tower A, Kafe TPAR, Depan Block KN, and FST.' },
    ],
  },
};

export default function HomePage({ onNavigate }: HomePageProps) {
  const [showcase, setShowcase] = useState<ShowcaseView>('box');
  const activeShowcase = SHOWCASE_CONTENT[showcase];

  const marqueePhrase =
    'EVERY BITE MAKES YOU DANCE · CLASSIC KEK BATIK · 4 CRUNCHY SLICES · RM4 PER BOX · UMS & 1BORNEO COD · SELF-PICKUP AVAILABLE · ';

  return (
    <div>
      {/* Hero Section — Warm Dark Cocoa Stage */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#19110D] via-[#241813] to-[#17100C] text-[#FAF8F5] border-b border-[#3A2B22]">
        <div
          className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #B45309 0%, transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-wide text-[#D9C7B8]">
                  <span>{COURSE_INFO.university}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {COURSE_INFO.courseCode} {COURSE_INFO.section}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{COURSE_INFO.group}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.06] text-balance">
                  Welcome to{' '}
                  <span className="text-[#F0B46A] italic font-medium">Marbly Danza</span>
                </h1>

                <p className="font-display text-xl sm:text-2xl text-[#E8DDD3]">
                  “{COURSE_INFO.tagline}”
                </p>

                <p className="text-base text-[#D6C8BC] leading-relaxed max-w-xl">
                  Rich, fudgy chocolate meets crisp Marie biscuit crunch in every 4-slice box.
                  Crafted for Universiti Malaysia Sabah students and 1Borneo residents who want an
                  affordable, ready-to-eat treat between classes.
                </p>
              </div>

              <div className="space-y-5 pt-2">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D97706] text-[#19110D] rounded-lg hover:bg-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-lg shadow-black/25"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Kek Batik · RM4/Box</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('about', { aboutSection: 'bmc' })}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#FAF8F5] border border-[#4E3C32] rounded-lg hover:bg-[#2C1F19] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Explore Business Model</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs text-[#BDA999] flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span>COD: UMS & 1Borneo (RM1)</span>
                  <span aria-hidden="true">·</span>
                  <span>Free Self-Pickup: Tower A, Kafe TPAR, Block KN, FST</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Layered Visual Collage Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex items-stretch"
            >
              <div className="relative w-full grid grid-cols-12 gap-3 min-h-[360px]">
                {/* Main Product Box Photo */}
                <div className="col-span-7 relative rounded-2xl overflow-hidden border border-[#4A382E] shadow-2xl">
                  <ResilientImage
                    src="/images/kek-batik-box.png"
                    alt="Marbly Danza 4-slice Kek Batik packed in clear box with paper doily"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5">
                    <div className="text-xs text-[#F0B46A] font-medium">Signature Pack</div>
                    <div className="font-display text-lg font-semibold text-white">
                      4 Slices on Paper Doily
                    </div>
                  </div>
                </div>

                {/* Right Stacked Logo Seal + Loyang Batch */}
                <div className="col-span-5 flex flex-col gap-3">
                  <div className="bg-[#FAF8F5] rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-[#E5DDD5] shadow-xl">
                    <ResilientImage
                      src="/images/marbly-logo.png"
                      alt="Marbly Danza official logo"
                      className="w-28 h-28 object-contain"
                    />
                    <div className="font-mono text-xs font-semibold text-[#8B4513] mt-1">
                      RM 4.00 / BOX
                    </div>
                  </div>

                  <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#4A382E] shadow-xl">
                    <ResilientImage
                      src="/images/kek-batik-tray.png"
                      alt="Whole tray of freshly sliced Kek Batik"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-3.5">
                      <div className="text-xs font-medium text-white">23 Boxes / Loyang</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Ticker Ribbon */}
      <div className="bg-[#2B1D16] text-[#F0B46A] border-b border-[#3A2B22] overflow-hidden py-2.5 select-none">
        <div className="animate-marquee font-mono text-xs tracking-widest">
          <span>{marqueePhrase}</span>
          <span>{marqueePhrase}</span>
        </div>
      </div>

      {/* Full-width 4-Column Key Numbers Strip */}
      <section className="bg-white border-b border-[#E5DDD5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <div className="text-xs text-[#78685E]">Retail Price</div>
              <div className="font-mono text-2xl font-semibold text-[#1E1916] tabular-nums">
                RM 4.00 <span className="text-sm font-normal text-[#78685E]">/ box</span>
              </div>
              <div className="text-xs text-[#574B44]">4 slices · paper doily lined</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-[#78685E]">Batch Yield</div>
              <div className="font-mono text-2xl font-semibold text-[#1E1916] tabular-nums">
                23 <span className="text-sm font-normal text-[#78685E]">boxes</span>
              </div>
              <div className="text-xs text-[#574B44]">Per whole loyang tray</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-[#78685E]">Group Sales Target</div>
              <div className="font-mono text-2xl font-semibold text-[#1E1916] tabular-nums">
                263 <span className="text-sm font-normal text-[#78685E]">boxes</span>
              </div>
              <div className="text-xs text-[#574B44]">RM1,050 total group goal</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-[#78685E]">Customer Validation</div>
              <div className="font-mono text-2xl font-semibold text-[#8B4513] tabular-nums">
                61.5%
              </div>
              <div className="text-xs text-[#574B44]">Chose 4 pcs for RM4 (n=65)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Explorer — "Inside Every RM4 Box" */}
      <section className="py-16 lg:py-20 border-b border-[#E5DDD5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-medium text-[#8B4513]">Product Spotlight</div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E1916] text-balance">
                Crafted for busy students who crave real chocolate crunch
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE9E1] rounded-lg self-start">
              {(
                [
                  { id: 'box', label: '4-Slice Box' },
                  { id: 'tray', label: 'Whole Loyang' },
                  { id: 'poster', label: 'Campaign Visual' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShowcase(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showcase === tab.id
                      ? 'bg-white text-[#1E1916] shadow-sm'
                      : 'text-[#574B44] hover:text-[#1E1916]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E5DDD5] bg-white shadow-sm min-h-[380px] max-h-[460px]">
              <ResilientImage
                src={activeShowcase.image}
                alt={activeShowcase.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 bg-white border border-[#E5DDD5] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1E1916]">
                    {activeShowcase.title}
                  </h3>
                  <p className="text-sm text-[#574B44] mt-1">{activeShowcase.subtitle}</p>
                </div>

                <div className="divide-y divide-[#F3EFEA] border-t border-[#F3EFEA]">
                  {activeShowcase.notes.map((note) => (
                    <div key={note.label} className="py-4 space-y-1">
                      <div className="text-sm font-semibold text-[#8B4513]">{note.label}</div>
                      <p className="text-sm text-[#574B44] leading-relaxed">{note.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DDD5]">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#8B4513] rounded-lg hover:bg-[#72380F] transition-colors cursor-pointer"
                >
                  <span>Order This Box · RM4</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('appendix')}
                  className="text-sm font-medium text-[#574B44] hover:text-[#1E1916] transition-colors cursor-pointer"
                >
                  Open full gallery & survey →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the 7 Founders Strip + Survey Proof */}
      <section className="py-16 bg-[#F3EFEA] border-b border-[#E5DDD5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B4513]">
                <Users className="w-3.5 h-3.5" />
                <span>UW00302 Section 15 · Group 1</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1916]">
                The 7 Students Behind Marbly Danza
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('achievement', { memberId: null })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B4513] hover:text-[#68320C] transition-colors cursor-pointer"
            >
              <span>Explore Personal Achievements</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {TEAM_MEMBERS.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => onNavigate('achievement', { memberId: member.id })}
                className="group bg-white border border-[#E5DDD5] rounded-xl p-3 text-left hover:-translate-y-0.5 hover:shadow-md hover:border-[#C9B7A8] transition-all cursor-pointer"
              >
                <div className="aspect-square rounded-lg overflow-hidden bg-[#FAF8F5] mb-2.5">
                  <ResilientImage
                    src={member.avatarSrc}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="text-sm font-semibold text-[#1E1916] truncate">
                  {member.shortName}
                </div>
                <div className="text-xs text-[#8B4513] truncate">{member.role}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Fulfillment & Campus Reach */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DDD5]">
            <div>
              <div className="text-xs font-medium text-[#8B4513]">How to Get Yours</div>
              <h2 className="font-display text-3xl font-semibold text-[#1E1916] mt-1">
                Flexible COD & Campus Self-Pickup
              </h2>
            </div>
            <p className="text-sm text-[#574B44] max-w-md">
              Built around {SURVEY_QUESTIONS[2].totalResponses} student survey responses—choose Cash
              on Delivery or quick campus pickup between classes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1E1916]">
                <MapPin className="w-4 h-4 text-[#8B4513]" />
                <span>Self-Pickup Locations</span>
              </div>
              <ul className="space-y-2 text-sm text-[#574B44]">
                {CONTACT_INFO.pickupPoints.map((spot) => (
                  <li key={spot} className="py-1.5 border-b border-[#F3EFEA]">
                    {spot}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1E1916]">
                <ShoppingBag className="w-4 h-4 text-[#8B4513]" />
                <span>Cash on Delivery (COD)</span>
              </div>
              <p className="text-sm text-[#574B44] leading-relaxed">
                Available within <strong>UMS Campus</strong> (KKTF, KKTM, KKTPAR, KKN, KKAKF) and{' '}
                <strong>1Borneo Hypermall</strong> (Towers A, B, and C).
              </p>
              <p className="text-sm text-[#574B44]">
                Standard delivery fee: <span className="font-mono font-semibold text-[#1E1916]">RM 1.00</span>{' '}
                depending on delivery area. Please be punctual at your confirmed slot.
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5DDD5] rounded-2xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1E1916]">
                  <MessageCircle className="w-4 h-4 text-[#8B4513]" />
                  <span>Direct WhatsApp Ordering</span>
                </div>
                <p className="text-sm text-[#574B44]">
                  Ready to order your RM4 box or reserve multiple packs for your hostel group?
                </p>
                <div className="font-mono text-xl font-semibold text-[#1E1916] pt-1">
                  {CONTACT_INFO.phoneDisplay}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#8B4513] rounded-lg hover:bg-[#72380F] transition-colors cursor-pointer"
              >
                Open Interactive Order Form
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
