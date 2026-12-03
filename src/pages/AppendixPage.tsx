import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import {
  GALLERY_ASSETS,
  SURVEY_QUESTIONS,
  type GalleryAsset,
} from '../data/marblyData';
import ResilientImage from '../components/ResilientImage';

type FilterCategory = 'All' | 'Product' | 'Promotional' | 'Business & Data';

const CATEGORIES: FilterCategory[] = ['All', 'Product', 'Promotional', 'Business & Data'];

export default function AppendixPage() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredAssets: GalleryAsset[] =
    filter === 'All'
      ? GALLERY_ASSETS
      : GALLERY_ASSETS.filter((item) => item.category === filter);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DDD5]">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[#8B4513]">
              Appendix & Market Validation
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E1916]">
              Product Gallery, Posters & Survey Data
            </h1>
            <p className="text-sm sm:text-base text-[#574B44]">
              Official marketing posters, actual Kek Batik batch photos, business diagrams, and
              customer validation results from 65 online respondents.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE9E1] rounded-lg shrink-0">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === category
                    ? 'bg-white text-[#1E1916] shadow-sm'
                    : 'text-[#574B44] hover:text-[#1E1916]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssets.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: asset.imageSrc,
                  title: asset.title,
                  caption: asset.caption,
                })
              }
              className="group bg-white border border-[#E5DDD5] rounded-xl overflow-hidden text-left flex flex-col hover:border-[#B9A79B] transition-colors cursor-zoom-in"
            >
              <div className="relative h-64 w-full bg-[#F3EFEA] overflow-hidden">
                <ResilientImage
                  src={asset.imageSrc}
                  alt={asset.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5 space-y-1.5 flex-1">
                <div className="text-xs text-[#8B4513] font-medium">{asset.category}</div>
                <h2 className="font-display text-lg font-semibold text-[#1E1916]">
                  {asset.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#574B44] leading-relaxed">
                  {asset.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Section 7.0: 65-Response Customer Feedback Survey */}
        <section className="pt-8 border-t border-[#E5DDD5] space-y-8">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[#8B4513]">Section 7.0 · References</div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1916]">
              Customer Survey Results (65 Responses)
            </h2>
            <p className="text-sm text-[#574B44]">
              Online customer feedback collected prior to launch to validate flavor preference,
              4-piece RM4 pricing, COD vs. self-pickup demand, and residential delivery hubs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SURVEY_QUESTIONS.map((survey) => (
              <div
                key={survey.id}
                className="bg-white border border-[#E5DDD5] rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-[#1E1916]">
                      {survey.question}
                    </h3>
                    <span className="text-xs font-mono text-[#78685E] tabular-nums shrink-0">
                      n = {survey.totalResponses}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {survey.findings.map((finding) => (
                      <div key={finding.label} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                          <span className="text-[#1E1916] font-medium">{finding.label}</span>
                          <span className="font-mono text-[#8B4513] font-semibold tabular-nums shrink-0">
                            {finding.value}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-[#F3EFEA] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#8B4513]"
                            style={{ width: `${Math.min(100, finding.sharePercent)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F3EFEA] flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: survey.imageSrc,
                        title: survey.question,
                        caption: `Original Google Forms chart (${survey.totalResponses} responses)`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B4513] hover:text-[#68320C] cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>View Original Chart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close image preview"
            className="fixed top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto p-4 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FAF8F5] rounded-lg overflow-hidden flex items-center justify-center">
              <ResilientImage
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div>
              <h3 id="lightbox-title" className="font-display text-xl font-semibold text-[#1E1916]">
                {lightboxImage.title}
              </h3>
              <p className="text-sm text-[#574B44] mt-1">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
