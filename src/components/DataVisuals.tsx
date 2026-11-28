import React from 'react';

export const DataVisuals: React.FC = () => {
  return (
    <section
      aria-label="Key quantitative findings"
      className="border-t border-[#E5E0D5] py-12"
    >
      <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#57534E]">
            Fig. 01 · Quantitative Evidence Summary
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl">
            Key Data Points Across Both Case Studies
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#57534E]">
          Verified figures extracted directly from the case citations (Steward Redqueen 2025, WEF 2025, and Alibaba FY 2025 Form 20-F).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left Visual: Coca-Cola Africa Localization & Impact */}
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/60 p-6 sm:p-8">
          <div className="border-b border-[#E5E0D5] pb-4">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-serif text-sm italic font-bold tracking-wide text-[#B90E18]">
                  Coca-Cola · Africa Operations
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
                  Local Procurement &amp; Value-Chain Footprint
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#57534E]">
                2024–2025
              </span>
            </div>
            {/* Subtle Coca-Cola Dynamic Ribbon Accent */}
            <svg
              className="mt-3 h-2 w-full text-[#E61D2B]"
              viewBox="0 0 400 8"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 5 C 100 0, 220 9, 400 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              />
            </svg>
          </div>

          <div className="mt-6 space-y-6">
            {/* Bar 1: Local Procurement 83% */}
            <div>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-[#1C1917]">
                  African Supplier Procurement Share
                </span>
                <span className="font-mono font-semibold tabular-nums text-[#B90E18]">
                  83% ($4.3B)
                </span>
              </div>
              <div
                className="mt-2 h-3 w-full overflow-hidden bg-[#E5E0D5]"
                role="img"
                aria-label="83% of Coca-Cola procurement in Africa goes to local suppliers, totaling 4.3 billion dollars"
              >
                <div
                  className="h-full bg-[#E61D2B]"
                  style={{ width: '83%' }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-xs text-[#57534E] font-mono tabular-nums">
                <span>Local African Suppliers: 83%</span>
                <span>Imported / Non-Local: 17%</span>
              </div>
            </div>

            {/* Bar 2: WEF Upskilling Benchmark 85% */}
            <div>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-[#1C1917]">
                  Global Employers Prioritizing Workforce Upskilling
                </span>
                <span className="font-mono font-semibold tabular-nums text-[#B90E18]">
                  85% (WEF 2025)
                </span>
              </div>
              <div
                className="mt-2 h-3 w-full overflow-hidden bg-[#E5E0D5]"
                role="img"
                aria-label="85% of surveyed global employers prioritize workforce upskilling according to World Economic Forum 2025"
              >
                <div
                  className="h-full bg-[#B90E18]"
                  style={{ width: '85%' }}
                />
              </div>
              <p className="mt-1.5 text-xs text-[#57534E]">
                Supports Q5 recommendation to partner with African universities on digital ops &amp; supply chain reskilling.
              </p>
            </div>

            {/* 3-stat architectural strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#E5E0D5] pt-5">
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#B90E18]">
                  $10.4B
                </p>
                <p className="mt-1 text-xs leading-snug text-[#57534E]">
                  Value-chain economic impact
                </p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#1C1917]">
                  1M+
                </p>
                <p className="mt-1 text-xs leading-snug text-[#57534E]">
                  Jobs supported across Africa
                </p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#1C1917]">
                  ~2M / 54
                </p>
                <p className="mt-1 text-xs leading-snug text-[#57534E]">
                  5by20 women / African markets
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Visual: Alibaba Global Growth vs Profitability */}
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/60 p-6 sm:p-8">
          <div className="border-b border-[#E5E0D5] pb-4">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-sans text-sm font-bold tracking-tight text-[#C2410C]">
                  Alibaba Group · Global Expansion
                </p>
                <h3 className="mt-1 font-sans text-xl font-bold tracking-tight text-[#1C1917]">
                  Commercial Scale vs. Profitability Gap
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#57534E]">
                FY 2025 Results
              </span>
            </div>
            {/* Clean Alibaba Geometric Accent Rule */}
            <div className="mt-3 flex h-1.5 w-full gap-1" aria-hidden="true">
              <div className="h-full w-2/3 bg-[#FF6A00]" />
              <div className="h-full w-1/3 bg-[#E5E0D5]" />
            </div>
          </div>

          <div className="mt-6 space-y-6">
            {/* Diverging metric comparison */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#E5E0D5] bg-[#FBF9F5] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                  Top-Line Expansion
                </p>
                <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#C2410C]">
                  +33%
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  International retail commerce revenue growth in FY 2025, aided by Lazada &amp; Trendyol localization.
                </p>
              </div>

              <div className="border border-[#E5E0D5] bg-[#FBF9F5] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                  Operating Profit Gap
                </p>
                <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#1C1917]">
                  -RMB 15.1B
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  International digital commerce division adjusted EBITA loss despite Lazada narrowing losses.
                </p>
              </div>
            </div>

            {/* Strategic Takeaway Scale Bar */}
            <div>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-[#1C1917]">
                  IBM SkillsBuild Global Benchmark (Q5)
                </span>
                <span className="font-mono font-semibold tabular-nums text-[#C2410C]">
                  30M+ Learners
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                Cited alongside Microsoft’s localized D&amp;I and Employee Resource Groups (ERGs) as models for Alibaba regional learning centers—provided practices are adapted rather than copied verbatim.
              </p>
            </div>

            <div className="border-t border-[#E5E0D5] pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Core Analytical Takeaway
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                Acquisitions deliver rapid market access (+33% growth), but sustainable profitability requires two-way cultural integration, subsidiary autonomy, and geocentric leadership.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
