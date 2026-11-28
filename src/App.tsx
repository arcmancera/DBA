import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Presentation,
} from 'lucide-react';
import {
  CASE_STUDIES,
  COMPARISON_MATRIX,
  HERO_METRICS,
} from './data/caseStudyData';
import { DataVisuals } from './components/DataVisuals';
import { SlideDeckModal } from './components/SlideDeckModal';
import { SlideVisuals } from './components/SlideVisuals';

export function App() {
  const [activeCaseId, setActiveCaseId] = useState<'coca-cola' | 'alibaba'>(
    'coca-cola'
  );
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [deckOpen, setDeckOpen] = useState<boolean>(false);
  const [deckStartSlide, setDeckStartSlide] = useState<number>(0);

  const activeCase =
    CASE_STUDIES.find((c) => c.id === activeCaseId) ?? CASE_STUDIES[0];
  const activeQuestion =
    activeCase.questions[activeQuestionIndex] ?? activeCase.questions[0];

  const handleSelectCase = (id: 'coca-cola' | 'alibaba') => {
    setActiveCaseId(id);
    setActiveQuestionIndex(0);
  };

  const openDeckAt = (slideIndex: number) => {
    setDeckStartSlide(slideIndex);
    setDeckOpen(true);
  };

  const currentQuestionSlideIndex =
    (activeCaseId === 'coca-cola' ? 2 : 7) + activeQuestionIndex;

  const isCocaCola = activeCaseId === 'coca-cola';

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Dual-Brand Accent Rule */}
      <div className="grid h-1 w-full grid-cols-2" aria-hidden="true">
        <div className="bg-[#E61D2B]" />
        <div className="bg-[#FF6A00]" />
      </div>

      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E5E0D5] bg-[#FBF9F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#overview"
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B90E18]"
          >
            Case Briefing
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#57534E] md:flex"
          >
            <a
              href="#overview"
              className="transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#data-proof"
              className="transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Key Data
            </a>
            <a
              href="#case-explorer"
              className="transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Case Studies
            </a>
            <a
              href="#comparison"
              className="transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Comparison
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openDeckAt(0)}
              className="inline-flex items-center gap-2 bg-[#B90E18] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90E18] whitespace-nowrap shrink-0"
            >
              <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Start Slide Deck</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero Section */}
        <section id="overview" className="py-12 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Hero Editorial Lead */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                  Global HRM Case Analysis · 2 Case Studies · 10 Questions
                </p>
                <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1C1917] sm:text-5xl">
                  Cross-Cultural Management:{' '}
                  <span className="italic text-[#B90E18]">Coca-Cola</span>{' '}
                  <span className="text-[#57534E] font-normal">&amp;</span>{' '}
                  <span className="font-sans font-bold tracking-tight text-[#C2410C]">
                    Alibaba
                  </span>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534E]">
                  An executive synthesis of your case presentation file covering{' '}
                  <span className="font-serif italic font-semibold text-[#B90E18]">
                    Coca-Cola’s glocalization across 54 African markets
                  </span>{' '}
                  and{' '}
                  <span className="font-sans font-bold text-[#C2410C]">
                    Alibaba’s acquisition-led expansion
                  </span>{' '}
                  through Lazada and Trendyol—distilled into key figures, HRM frameworks, and speaker-ready slides.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#case-explorer"
                  className="inline-flex items-center gap-2 border border-[#1C1917] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#FBF9F5] focus-visible:outline-2 focus-visible:outline-[#B90E18] whitespace-nowrap shrink-0"
                >
                  <span>Explore Question Findings</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => openDeckAt(12)}
                  className="inline-flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-[#C2410C] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#C2410C] whitespace-nowrap shrink-0"
                >
                  <span>Jump to Comparison Slide</span>
                </button>
              </div>
            </div>

            {/* Hero Right Column: Presentation Index */}
            <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-6 lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3">
                  <span className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                    Presentation Structure
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#57534E]">
                    13 Slides
                  </span>
                </div>

                <ol className="mt-4 divide-y divide-[#E5E0D5] text-sm">
                  <li className="py-2.5 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => openDeckAt(1)}
                      className="text-left font-medium text-[#1C1917] hover:underline transition-colors"
                    >
                      01. Executive Quantitative Snapshot
                    </button>
                    <span className="font-mono text-xs tabular-nums text-[#57534E] shrink-0">
                      Slide 02
                    </span>
                  </li>
                  <li className="py-2.5 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => openDeckAt(2)}
                      className="text-left font-serif italic font-semibold text-[#B90E18] hover:underline transition-colors"
                    >
                      02. Coca-Cola Africa (Glocalization &amp; CSV)
                    </button>
                    <span className="font-mono text-xs tabular-nums text-[#B90E18] shrink-0">
                      Slides 03–07
                    </span>
                  </li>
                  <li className="py-2.5 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => openDeckAt(7)}
                      className="text-left font-sans font-bold text-[#C2410C] hover:underline transition-colors"
                    >
                      03. Alibaba Global (M&amp;A &amp; Cultural Trust)
                    </button>
                    <span className="font-mono text-xs tabular-nums text-[#C2410C] shrink-0">
                      Slides 08–12
                    </span>
                  </li>
                  <li className="py-2.5 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => openDeckAt(12)}
                      className="text-left font-medium text-[#1C1917] hover:underline transition-colors"
                    >
                      04. Cross-Case Synthesis &amp; Takeaways
                    </button>
                    <span className="font-mono text-xs tabular-nums text-[#57534E] shrink-0">
                      Slide 13
                    </span>
                  </li>
                </ol>
              </div>

              <div className="mt-5 border-t border-[#E5E0D5] pt-3 text-xs text-[#57534E]">
                Click any chapter above to open directly in Slide Deck Mode.
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column KPI Strip Below Hero */}
          <div className="mt-10 grid grid-cols-1 border border-[#E5E0D5] bg-[#F4F0E8]/40 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D5]">
            {HERO_METRICS.map((metric) => {
              const isCC = metric.caseId === 'coca-cola';
              return (
                <div key={metric.id} className="p-5 sm:p-6">
                  <p
                    className={`text-xs tracking-wide ${
                      isCC
                        ? 'font-serif italic font-bold text-[#B90E18]'
                        : 'font-sans font-bold text-[#C2410C]'
                    }`}
                  >
                    {isCC ? 'Coca-Cola Africa' : 'Alibaba Global'}
                  </p>
                  <p
                    className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${
                      isCC ? 'text-[#B90E18]' : 'text-[#C2410C]'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#1C1917]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                    {metric.context}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quantitative Data Visualizations */}
        <div id="data-proof">
          <DataVisuals />
        </div>

        {/* Interactive Case Study Explorer */}
        <section id="case-explorer" className="border-t border-[#E5E0D5] py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                Section 02 · Question-by-Question Findings
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                Detailed Case Findings &amp; Talking Points
              </h2>
            </div>

            {/* Segmented Case Selector with Brand Colors & Fonts */}
            <div
              role="tablist"
              aria-label="Select case study"
              className="inline-flex border border-[#E5E0D5] bg-[#F4F0E8] p-1 self-start md:self-auto"
            >
              {CASE_STUDIES.map((study) => {
                const isActive = study.id === activeCaseId;
                const activeStyles =
                  study.id === 'coca-cola'
                    ? 'bg-[#B90E18] text-[#FFFFFF] font-serif italic font-bold'
                    : 'bg-[#C2410C] text-[#FFFFFF] font-sans font-bold';
                return (
                  <button
                    key={study.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCase(study.id)}
                    className={`px-4 py-2 text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1C1917] ${
                      isActive
                        ? activeStyles
                        : 'font-semibold text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {study.id === 'coca-cola'
                      ? '01. Coca-Cola Africa'
                      : '02. Alibaba Global'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Case Context Summary Bar */}
          <div className="mt-8 border border-[#E5E0D5] bg-[#F4F0E8]/50 p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <p
                  className={`text-xs tracking-wide ${
                    isCocaCola
                      ? 'font-serif italic font-bold text-[#B90E18]'
                      : 'font-sans font-bold text-[#C2410C]'
                  }`}
                >
                  {activeCase.indexLabel} · {activeCase.regionLabel}
                </p>
                <h3
                  className={`mt-1 text-xl text-[#1C1917] sm:text-2xl ${
                    isCocaCola
                      ? 'font-serif font-semibold'
                      : 'font-sans font-bold tracking-tight'
                  }`}
                >
                  {activeCase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {activeCase.executiveSummary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openDeckAt(currentQuestionSlideIndex)}
                className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-semibold transition-colors self-start shrink-0 whitespace-nowrap ${
                  isCocaCola
                    ? 'border-[#B90E18] text-[#B90E18] hover:bg-[#B90E18] hover:text-[#FFFFFF]'
                    : 'border-[#C2410C] text-[#C2410C] hover:bg-[#C2410C] hover:text-[#FFFFFF]'
                }`}
              >
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Present {activeQuestion.number}</span>
              </button>
            </div>
          </div>

          {/* Asymmetric 2-Column Question Navigator + Reading Canvas */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Rail: 5 Questions */}
            <div
              role="tablist"
              aria-label="Case study questions"
              className="space-y-2 lg:col-span-4"
            >
              {activeCase.questions.map((q, idx) => {
                const isSelected = idx === activeQuestionIndex;
                const activeQuestionStyle = isCocaCola
                  ? 'border-[#B90E18] bg-[#B90E18] text-[#FFFFFF]'
                  : 'border-[#C2410C] bg-[#C2410C] text-[#FFFFFF]';
                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveQuestionIndex(idx)}
                    className={`w-full border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#1C1917] ${
                      isSelected
                        ? activeQuestionStyle
                        : 'border-[#E5E0D5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#F4F0E8]'
                    }`}
                  >
                    <p
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-[#FBF9F5]/85' : 'text-[#57534E]'
                      }`}
                    >
                      {q.number}
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-snug">
                      {q.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Canvas: Active Question Analysis */}
            <article className="border border-[#E5E0D5] bg-[#FBF9F5] p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D5] pb-4 text-xs">
                <span
                  className={
                    isCocaCola
                      ? 'font-serif italic font-bold text-[#B90E18]'
                      : 'font-sans font-bold text-[#C2410C]'
                  }
                >
                  {activeCase.indexLabel} · {activeQuestion.number}
                </span>
                <span className="font-mono tabular-nums text-[#57534E]">
                  {activeQuestion.hrmConcepts.slice(0, 2).join(' · ')}
                </span>
              </div>

              <h3
                className={`mt-5 text-2xl leading-snug text-[#1C1917] ${
                  isCocaCola
                    ? 'font-serif font-semibold'
                    : 'font-sans font-bold tracking-tight'
                }`}
              >
                {activeQuestion.question}
              </h3>

              <p className="mt-4 max-w-prose text-base leading-relaxed text-[#1C1917]">
                {activeQuestion.coreFinding}
              </p>

              {/* Adjacent Data Highlight */}
              {activeQuestion.dataHighlight && (
                <div className="mt-6 flex flex-col gap-1 border-y border-[#E5E0D5] bg-[#F4F0E8]/60 p-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <span
                    className={`font-mono text-base font-semibold tabular-nums ${
                      isCocaCola ? 'text-[#B90E18]' : 'text-[#C2410C]'
                    }`}
                  >
                    {activeQuestion.dataHighlight.stat}
                  </span>
                  <span className="text-xs leading-relaxed text-[#57534E] sm:max-w-md sm:text-right">
                    {activeQuestion.dataHighlight.caption}
                  </span>
                </div>
              )}

              {/* Interactive Question GUI Visual */}
              <div className="mt-6">
                <SlideVisuals key={activeQuestion.id} slideId={activeQuestion.id} />
              </div>

              {/* Presenter Talking Points */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                  Key Presentation Talking Points
                </h4>
                <ul className="mt-3 space-y-3">
                  {activeQuestion.talkingPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline gap-3 text-sm leading-relaxed text-[#1C1917]"
                    >
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          isCocaCola ? 'text-[#B90E18]' : 'text-[#C2410C]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Critical Caveat */}
              <div className="mt-6 border border-[#E5E0D5] bg-[#F4F0E8]/50 p-4">
                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    isCocaCola ? 'text-[#B90E18]' : 'text-[#C2410C]'
                  }`}
                >
                  Critical Caveat / Evaluation Note
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#1C1917]">
                  {activeQuestion.riskOrCaveat}
                </p>
              </div>

              {/* HRM Concepts & References */}
              <div className="mt-6 border-t border-[#E5E0D5] pt-5">
                <p className="text-xs text-[#57534E]">
                  <span className="font-semibold text-[#1C1917]">
                    HRM Concepts:{' '}
                  </span>
                  {activeQuestion.hrmConcepts.join(' · ')}
                </p>

                <div className="mt-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Source Citations</span>
                  </p>
                  <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#57534E]">
                    {activeQuestion.references.map((ref, idx) => (
                      <li key={idx} className="flex items-baseline gap-2">
                        <span className="font-mono tabular-nums shrink-0">
                          [{idx + 1}]
                        </span>
                        <span>
                          {ref.citation}{' '}
                          {ref.url && (
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-0.5 font-medium hover:underline ${
                                isCocaCola ? 'text-[#B90E18]' : 'text-[#C2410C]'
                              }`}
                            >
                              <span>Source</span>
                              <ArrowUpRight
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Cross-Case Synthesis Table */}
        <section id="comparison" className="border-t border-[#E5E0D5] py-12">
          <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                Section 03 · Cross-Case Synthesis
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                <span className="italic text-[#B90E18]">Coca-Cola</span> vs.{' '}
                <span className="font-sans font-bold text-[#C2410C]">Alibaba</span>: Comparative Matrix
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openDeckAt(12)}
              className="inline-flex items-center gap-2 border border-[#E5E0D5] bg-[#F4F0E8] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#1C1917] self-start md:self-auto whitespace-nowrap shrink-0"
            >
              <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Matrix Slide</span>
            </button>
          </div>

          <div className="overflow-x-auto border border-[#E5E0D5] bg-[#FBF9F5]">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#F4F0E8]/70 text-xs uppercase tracking-wider text-[#57534E]">
                  <th className="py-4 px-5 font-semibold text-[#1C1917] w-1/5">
                    Dimension
                  </th>
                  <th className="py-4 px-5 font-serif italic font-bold text-[#B90E18] w-2/5">
                    Coca-Cola (Africa)
                  </th>
                  <th className="py-4 px-5 font-sans font-bold text-[#C2410C] w-2/5">
                    Alibaba (Global Expansion)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D5]">
                {COMPARISON_MATRIX.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <th
                      scope="row"
                      className="py-4 px-5 font-medium text-[#1C1917]"
                    >
                      {row.dimension}
                    </th>
                    <td className="py-4 px-5 leading-relaxed text-[#57534E]">
                      {row.cocaCola}
                    </td>
                    <td className="py-4 px-5 leading-relaxed text-[#57534E]">
                      {row.alibaba}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5E0D5] bg-[#F4F0E8]/40">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#57534E] sm:flex-row sm:items-center">
          <p>
            Source Document: MANCERA_Finals_b6aee490.pdf · 10 Pages · Coca-Cola Africa &amp; Alibaba Global Case Studies
          </p>
          <div className="flex items-center gap-6">
            <a href="#overview" className="hover:text-[#1C1917] hover:underline">
              Back to Top
            </a>
            <button
              type="button"
              onClick={() => openDeckAt(0)}
              className="font-semibold text-[#B90E18] hover:underline whitespace-nowrap shrink-0"
            >
              Open Full Slide Deck
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Presentation Slide Deck */}
      <SlideDeckModal
        isOpen={deckOpen}
        initialSlideIndex={deckStartSlide}
        onClose={() => setDeckOpen(false)}
      />
    </div>
  );
}

export default App;
