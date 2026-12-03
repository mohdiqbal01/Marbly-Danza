import { useState } from 'react';
import {
  BATCH_COST_ITEMS,
  BATCH_SUMMARY,
  BMC_ELEMENTS,
  CONTINGENCY_AND_FUTURE,
  COURSE_INFO,
  RISK_ITEMS,
  VISION_MISSION_OBJECTIVES,
} from '../data/marblyData';
import type { AboutSectionId } from '../components/Navbar';
import ResilientImage from '../components/ResilientImage';

interface AboutPageProps {
  activeSection: AboutSectionId;
  onSelectSection: (section: AboutSectionId) => void;
}

const TABS: { id: AboutSectionId; label: string }[] = [
  { id: 'profile', label: 'Company Profile' },
  { id: 'bmc', label: 'Business Model Canvas' },
  { id: 'financials', label: 'Cost & Revenue' },
  { id: 'risk', label: 'Risk & Future Plan' },
];

export default function AboutPage({ activeSection, onSelectSection }: AboutPageProps) {
  const [batchCount, setBatchCount] = useState<number>(12);
  const [showOriginalBmc, setShowOriginalBmc] = useState<boolean>(false);

  const totalBoxes = batchCount * BATCH_SUMMARY.boxesPerBatch;
  const totalCost = batchCount * BATCH_SUMMARY.totalCostPerBatchRm;
  const totalGrossRevenue = totalBoxes * BATCH_SUMMARY.sellingPriceRm;
  const totalNetProfit = totalGrossRevenue - totalCost;
  const targetProgress = Math.min(100, Math.round((totalBoxes / COURSE_INFO.targetBoxes) * 100));

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Page Header + Segmented Sub-navigation */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DDD5]">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[#8B4513]">
              About Us · {COURSE_INFO.courseCode} {COURSE_INFO.section} ({COURSE_INFO.group})
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E1916]">
              Marbly Danza Business Blueprint
            </h1>
            <p className="text-sm sm:text-base text-[#574B44]">
              Complete company background, nine-block Business Model Canvas, unit cost breakdown,
              and risk management roadmap presented to {COURSE_INFO.lecturer}.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE9E1] rounded-lg shrink-0"
            role="tablist"
            aria-label="About us sections"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeSection === tab.id}
                onClick={() => onSelectSection(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeSection === tab.id
                    ? 'bg-white text-[#1E1916] shadow-sm'
                    : 'text-[#574B44] hover:text-[#1E1916]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Section 1: Company Profile */}
        {activeSection === 'profile' && (
          <div className="space-y-12">
            {/* Academic & Brand Identity Header */}
            <div className="bg-white border border-[#E5DDD5] rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 flex items-center justify-center gap-6 border-b md:border-b-0 md:border-r border-[#E5DDD5] pb-6 md:pb-0 md:pr-6">
                <ResilientImage
                  src="/images/ums-logo.png"
                  alt="Universiti Malaysia Sabah crest"
                  className="h-20 w-auto object-contain"
                />
                <ResilientImage
                  src="/images/marbly-logo.png"
                  alt="Marbly Danza logo"
                  className="h-24 w-24 rounded-full object-cover border border-[#E5DDD5]"
                />
              </div>

              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-[#78685E]">Company Name & Slogan</div>
                  <div className="font-semibold text-[#1E1916] mt-0.5">
                    {COURSE_INFO.companyName} — “{COURSE_INFO.tagline}”
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#78685E]">Course & Section</div>
                  <div className="font-semibold text-[#1E1916] mt-0.5">
                    {COURSE_INFO.courseCode} · {COURSE_INFO.courseTitle} ({COURSE_INFO.section})
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#78685E]">Lecturer</div>
                  <div className="font-semibold text-[#1E1916] mt-0.5">{COURSE_INFO.lecturer}</div>
                </div>
                <div>
                  <div className="text-xs text-[#78685E]">Business Type & Team</div>
                  <div className="font-semibold text-[#1E1916] mt-0.5">
                    F&B Resale Venture · 7 Student Founders ({COURSE_INFO.group})
                  </div>
                </div>
              </div>
            </div>

            {/* 1.1 – 1.4 Narrative Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#1E1916]">
                  1.1 Company Background & Brand Story
                </h2>
                <p className="text-sm sm:text-base text-[#574B44] leading-relaxed">
                  Marbly Danza is a student-run food and beverage (F&B) venture selling ready-to-eat
                  chocolate Kek Batik sourced from trusted third-party bakers. Rich in cocoa flavor
                  with a crisp biscuit crunch, it requires zero preparation before eating.
                </p>
                <p className="text-sm sm:text-base text-[#574B44] leading-relaxed">
                  The name <strong>“Marbly”</strong> comes from the signature marble-like cross-section
                  pattern of Kek Batik, while <strong>“Danza”</strong> is the Spanish word for dance—captured
                  in our slogan, <em>“Every Bite Makes You Dance.”</em>
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#1E1916]">
                  1.2 Resale Model & Campus Opportunity
                </h2>
                <p className="text-sm sm:text-base text-[#574B44] leading-relaxed">
                  Rather than baking in-house, our seven-member team operates an agile resale model:
                  we procure whole loyang trays of ready-made Kek Batik, cut each tray hygienically
                  into uniform pieces, and pack <strong>4 slices per food-grade box</strong>.
                </p>
                <p className="text-sm sm:text-base text-[#574B44] leading-relaxed">
                  Many UMS students are pressed for time between classes and assignments to travel to
                  cafés. Marbly Danza brings an affordable, grab-and-go dessert straight to hostels and
                  campus blocks at <strong>RM4 per box</strong>.
                </p>
              </div>
            </div>

            {/* 1.5 Vision, Mission, Objectives */}
            <div className="bg-white border border-[#E5DDD5] rounded-xl divide-y divide-[#E5DDD5]">
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-3 font-display text-lg font-semibold text-[#1E1916]">
                  Objectives
                </div>
                <p className="md:col-span-9 text-sm sm:text-base text-[#574B44] leading-relaxed">
                  {VISION_MISSION_OBJECTIVES.objectives}
                </p>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-3 font-display text-lg font-semibold text-[#1E1916]">
                  Mission
                </div>
                <p className="md:col-span-9 text-sm sm:text-base text-[#574B44] leading-relaxed">
                  {VISION_MISSION_OBJECTIVES.mission}
                </p>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-3 font-display text-lg font-semibold text-[#1E1916]">
                  Vision
                </div>
                <ol className="md:col-span-9 space-y-2 text-sm sm:text-base text-[#574B44] list-decimal list-inside">
                  {VISION_MISSION_OBJECTIVES.vision.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* 1.7 Target Customers & 1.8 Business Goals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div className="bg-[#F3EFEA] rounded-xl p-6 sm:p-8 space-y-2">
                <div className="text-xs font-medium text-[#8B4513]">1.7 Target Customers</div>
                <h3 className="font-display text-xl font-semibold text-[#1E1916]">
                  UMS Students, Local Villagers & General Public
                </h3>
                <p className="text-sm text-[#574B44] leading-relaxed">
                  Serving UMS students, 1Borneo residents, villagers, family, and friends seeking
                  affordable, delicious treats that are effortless to order, transport, and enjoy
                  anywhere at any time.
                </p>
              </div>

              <div className="bg-[#F3EFEA] rounded-xl p-6 sm:p-8 space-y-2">
                <div className="text-xs font-medium text-[#8B4513]">1.8 Short-Term Business Goals</div>
                <h3 className="font-display text-xl font-semibold text-[#1E1916]">
                  263 Boxes Sold & Trusted Campus Reputation
                </h3>
                <p className="text-sm text-[#574B44] leading-relaxed">
                  Achieve our short-term target of <strong>263 boxes (RM1,050 revenue)</strong> while
                  upholding consistent food hygiene, convenient campus delivery, and transparent
                  communication.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Section 2: Business Model Canvas */}
        {activeSection === 'bmc' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1E1916]">
                  Nine Building Blocks of Marbly Danza
                </h2>
                <p className="text-sm text-[#574B44] mt-1">
                  Structured evaluation of how value is sourced, packaged, marketed, and delivered.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#EFE9E1] rounded-lg self-start">
                <button
                  type="button"
                  onClick={() => setShowOriginalBmc(false)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    !showOriginalBmc ? 'bg-white text-[#1E1916] shadow-sm' : 'text-[#574B44]'
                  }`}
                >
                  Interactive Cards
                </button>
                <button
                  type="button"
                  onClick={() => setShowOriginalBmc(true)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    showOriginalBmc ? 'bg-white text-[#1E1916] shadow-sm' : 'text-[#574B44]'
                  }`}
                >
                  Original BMC Sheet
                </button>
              </div>
            </div>

            {showOriginalBmc ? (
              <div className="bg-white border border-[#E5DDD5] rounded-xl p-4 sm:p-6 space-y-4">
                <ResilientImage
                  src="/images/bmc-canvas.jpg"
                  alt="Official Marbly Danza Business Model Canvas diagram"
                  className="w-full h-auto rounded-lg"
                />
                <p className="text-xs text-[#78685E]">
                  Original Group 1 Business Model Canvas submitted for UW00302 Section 15 (7 total members).
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {BMC_ELEMENTS.map((block) => (
                  <div
                    key={block.number}
                    className="bg-white border border-[#E5DDD5] rounded-xl p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-[#1E1916]">
                          {block.number}. {block.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#8B4513] font-medium leading-relaxed">
                        {block.summary}
                      </p>
                      <ul className="space-y-2 text-sm text-[#574B44] pt-2 border-t border-[#F3EFEA]">
                        {block.items.map((item) => (
                          <li key={item} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Section 3: Cost & Revenue Structure */}
        {activeSection === 'financials' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Cost Structure Table */}
              <div className="lg:col-span-7 bg-white border border-[#E5DDD5] rounded-xl overflow-hidden">
                <div className="px-6 py-5 border-b border-[#E5DDD5] flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#1E1916]">
                      4.1 Batch Cost Structure (1 Loyang = 23 Boxes)
                    </h2>
                    <p className="text-xs text-[#78685E] mt-0.5">
                      Itemized production, packaging, and supplier transport expenses
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-[#FAF8F5] text-xs text-[#78685E] border-b border-[#E5DDD5]">
                      <tr>
                        <th className="py-3 px-6 font-semibold">Cost Component</th>
                        <th className="py-3 px-4 font-semibold">Quantity</th>
                        <th className="py-3 px-6 font-semibold text-right">Cost (RM)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F3EFEA]">
                      {BATCH_COST_ITEMS.map((row) => (
                        <tr key={row.item}>
                          <td className="py-3.5 px-6 text-[#1E1916] font-medium">{row.item}</td>
                          <td className="py-3.5 px-4 text-[#574B44] font-mono tabular-nums">
                            {row.quantity}
                          </td>
                          <td className="py-3.5 px-6 text-right font-mono tabular-nums text-[#1E1916]">
                            {row.costRm.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-[#FAF8F5] border-t border-[#E5DDD5] text-sm">
                      <tr>
                        <td colSpan={2} className="py-3 px-6 font-semibold text-[#1E1916]">
                          Total Cost per Batch
                        </td>
                        <td className="py-3 px-6 text-right font-mono font-semibold tabular-nums text-[#1E1916]">
                          RM {BATCH_SUMMARY.totalCostPerBatchRm.toFixed(2)}
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2} className="py-2.5 px-6 text-[#574B44]">
                          Total Cost per Unit (÷ 23 boxes)
                        </td>
                        <td className="py-2.5 px-6 text-right font-mono tabular-nums text-[#574B44]">
                          RM {BATCH_SUMMARY.costPerUnitRm.toFixed(2)}
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2} className="py-2.5 px-6 text-[#574B44]">
                          Markup Margin ({BATCH_SUMMARY.markupPercent}%)
                        </td>
                        <td className="py-2.5 px-6 text-right font-mono tabular-nums text-[#8B4513]">
                          + RM {BATCH_SUMMARY.markupAmountRm.toFixed(2)}
                        </td>
                      </tr>
                      <tr className="border-t border-[#E5DDD5] bg-[#F3EFEA]">
                        <td colSpan={2} className="py-3.5 px-6 font-semibold text-[#1E1916]">
                          Calculated Unit Price / Final Retail Price
                        </td>
                        <td className="py-3.5 px-6 text-right font-mono font-semibold tabular-nums text-[#8B4513]">
                          RM {BATCH_SUMMARY.calculatedPriceRm.toFixed(2)} → RM {BATCH_SUMMARY.sellingPriceRm.toFixed(2)} / box
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Interactive Batch Target Simulator */}
              <div className="lg:col-span-5 bg-white border border-[#E5DDD5] rounded-xl p-6 space-y-6">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#8B4513]">Interactive Batch Calculator</div>
                  <h3 className="font-display text-xl font-semibold text-[#1E1916]">
                    4.2 Revenue & Sales Target Simulator
                  </h3>
                  <p className="text-sm text-[#574B44]">
                    Adjust batch volume (1 loyang = 23 boxes) to inspect cost, revenue, and progress
                    toward Group 1’s 263-box / RM1,050 goal.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="batch-range" className="font-medium text-[#1E1916]">
                      Loyang Batches Ordered
                    </label>
                    <span className="font-mono font-semibold text-[#8B4513] tabular-nums">
                      {batchCount} {batchCount === 1 ? 'batch' : 'batches'} ({totalBoxes} boxes)
                    </span>
                  </div>
                  <input
                    id="batch-range"
                    type="range"
                    min={1}
                    max={15}
                    value={batchCount}
                    onChange={(e) => setBatchCount(Number(e.target.value))}
                    className="w-full accent-[#8B4513] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[#78685E] font-mono tabular-nums">
                    <span>1 batch (23)</span>
                    <span>12 batches (276)</span>
                    <span>15 batches (345)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#E5DDD5]">
                  <div>
                    <div className="text-xs text-[#78685E]">Total Batch Cost</div>
                    <div className="font-mono text-lg font-semibold text-[#1E1916] tabular-nums mt-0.5">
                      RM {totalCost.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#78685E]">Gross Sales (RM4/box)</div>
                    <div className="font-mono text-lg font-semibold text-[#1E1916] tabular-nums mt-0.5">
                      RM {totalGrossRevenue.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#78685E]">Estimated Net Profit</div>
                    <div className="font-mono text-lg font-semibold text-[#8B4513] tabular-nums mt-0.5">
                      RM {totalNetProfit.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#78685E]">Goal Coverage (263 boxes)</div>
                    <div className="font-mono text-lg font-semibold text-[#1E1916] tabular-nums mt-0.5">
                      {targetProgress}%
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="w-full h-2.5 bg-[#F3EFEA] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#8B4513] transition-all duration-150"
                      style={{ width: `${targetProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#574B44]">
                    {totalBoxes >= COURSE_INFO.targetBoxes
                      ? `Target achieved! ${totalBoxes} boxes exceeds the 263-box / RM1,050 group threshold.`
                      : `${COURSE_INFO.targetBoxes - totalBoxes} more boxes needed to hit the RM1,050 group target.`}
                  </p>
                </div>
              </div>
            </div>

            {/* Original Cost Sheet Image Preview */}
            <div className="bg-white border border-[#E5DDD5] rounded-xl p-6 space-y-3">
              <div className="text-sm font-semibold text-[#1E1916]">
                Original Cost Structure Presentation Slide
              </div>
              <ResilientImage
                src="/images/cost-structure.jpg"
                alt="Marbly Danza Cost Structure slide"
                className="w-full max-w-4xl rounded-lg border border-[#F3EFEA]"
              />
            </div>
          </div>
        )}

        {/* Section 4: Risk Management & Future Plan */}
        {activeSection === 'risk' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RISK_ITEMS.map((risk) => (
                <div
                  key={risk.number}
                  className="bg-white border border-[#E5DDD5] rounded-xl p-6 space-y-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#8B4513]">Risk Area {risk.number}</div>
                    <h3 className="font-display text-xl font-semibold text-[#1E1916]">
                      {risk.title}
                    </h3>
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed">
                    <div>
                      <span className="font-semibold text-[#1E1916]">Identified Risk: </span>
                      <span className="text-[#574B44]">{risk.riskDescription}</span>
                    </div>
                    <div className="pt-3 border-t border-[#F3EFEA]">
                      <span className="font-semibold text-[#8B4513]">Mitigation Protocol: </span>
                      <span className="text-[#574B44]">{risk.mitigation}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 bg-[#F3EFEA] rounded-xl p-6 sm:p-8 space-y-4">
                <div className="text-xs font-medium text-[#8B4513]">5.5 Risk Tolerance & 5.6 Contingency</div>
                <h3 className="font-display text-2xl font-semibold text-[#1E1916]">
                  Moderate Tolerance & Backup Protocols
                </h3>
                <p className="text-sm text-[#574B44] leading-relaxed">
                  {CONTINGENCY_AND_FUTURE.riskTolerance}
                </p>
                <ul className="space-y-2.5 text-sm text-[#574B44] pt-2 border-t border-[#E5DDD5]">
                  {CONTINGENCY_AND_FUTURE.contingencyPlan.map((step) => (
                    <li key={step} className="leading-relaxed">
                      • {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#E5DDD5] rounded-xl p-6 sm:p-8 space-y-4">
                <div className="text-xs font-medium text-[#8B4513]">5.7 Future Plan & 6.0 Conclusion</div>
                <h3 className="font-display text-2xl font-semibold text-[#1E1916]">
                  Post-BMC Growth & Continuous Improvement
                </h3>
                <ol className="space-y-3 text-sm text-[#574B44] list-decimal list-inside leading-relaxed">
                  {CONTINGENCY_AND_FUTURE.futurePlan.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
                <div className="pt-4 border-t border-[#E5DDD5] text-sm text-[#574B44] leading-relaxed">
                  <strong className="text-[#1E1916]">Conclusion:</strong> By aligning nine BMC
                  building blocks with validated campus demand, disciplined unit economics, and
                  proactive risk mitigation, Marbly Danza is positioned for sustainable student
                  entrepreneurship and recurring sales across UMS and Kota Kinabalu.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
