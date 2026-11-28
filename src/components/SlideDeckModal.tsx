import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Type,
  X,
} from 'lucide-react';
import {
  CASE_STUDIES,
  COMPARISON_MATRIX,
  HERO_METRICS,
} from '../data/caseStudyData';
import { SlideVisuals } from './SlideVisuals';

interface Slide {
  id: string;
  brand: 'coca-cola' | 'alibaba' | 'both';
  section: string;
  title: string;
  subtitle: string;
  statValue?: string;
  statCaption?: string;
  bullets: string[];
  frameworks: string[];
  caveat?: string;
  references: { citation: string; url?: string }[];
  isComparison?: boolean;
  isTitle?: boolean;
}

function buildSlides(): Slide[] {
  const slides: Slide[] = [
    {
      id: 'slide-title',
      brand: 'both',
      section: 'Global HRM Case Presentation',
      title: 'Cross-Cultural Management & Global Integration',
      subtitle:
        'A comparative analysis of Coca-Cola’s glocalization in Africa and Alibaba’s cross-border expansion across Southeast Asia and Türkiye.',
      statValue: '2 Cases · 10 Questions',
      statCaption:
        'Synthesizing empirical metrics, staffing models, brand equity, and strategic recommendations from MANCERA_Finals.',
      bullets: [
        'Case Study 1: Coca-Cola Africa — Glocalization across 54 markets, $10.4B value-chain impact, and Creating Shared Value.',
        'Case Study 2: Alibaba Global — M&A integration (Lazada & Trendyol), +33% revenue vs. RMB 15.1B EBITA loss, and country-of-origin trust.',
        'Cross-Case Synthesis: Moving from headquarters-centric control toward geocentric staffing and two-way cultural learning.',
      ],
      frameworks: [
        'Hofstede (2011)',
        'Keller (1993)',
        'Porter & Kramer (2011)',
        'Ang et al. (2007)',
        'Barkema & Vermeulen (1998)',
        'Verlegh & Steenkamp (1999)',
      ],
      references: [],
      isTitle: true,
    },
    {
      id: 'slide-metrics',
      brand: 'both',
      section: 'Executive Data Snapshot',
      title: 'Headline Quantitative Findings',
      subtitle:
        'Key performance indicators and socioeconomic figures underpinning both case studies.',
      bullets: HERO_METRICS.map(
        (m) => `${m.value} — ${m.label}: ${m.context}`
      ),
      frameworks: [
        'Steward Redqueen (2025)',
        'Alibaba FY 2025 Results',
        'World Economic Forum (2025)',
        'CCBA 5by20 Report',
      ],
      statValue: '83% vs. +33%',
      statCaption:
        'Coca-Cola sources 83% ($4.3B) locally in Africa; Alibaba grew international retail +33% in FY 2025 while absorbing a RMB 15.1B EBITA loss.',
      references: [],
    },
  ];

  CASE_STUDIES.forEach((study) => {
    study.questions.forEach((q) => {
      slides.push({
        id: q.id,
        brand: study.id,
        section: `${study.indexLabel} · ${study.id === 'coca-cola' ? 'Coca-Cola Africa' : 'Alibaba Global'} · ${q.number}`,
        title: q.shortTitle,
        subtitle: q.question,
        statValue: q.dataHighlight?.stat,
        statCaption: q.dataHighlight?.caption,
        bullets: q.talkingPoints,
        frameworks: q.hrmConcepts,
        caveat: q.riskOrCaveat,
        references: q.references,
      });
    });
  });

  slides.push({
    id: 'slide-comparison',
    brand: 'both',
    section: 'Cross-Case Synthesis',
    title: 'Coca-Cola vs. Alibaba: Strategic Comparison',
    subtitle:
      'Contrasting decentralized bottling partnerships with acquisition-led tech expansion.',
    bullets: COMPARISON_MATRIX.map(
      (row) => `${row.dimension} — Coca-Cola: ${row.cocaCola} | Alibaba: ${row.alibaba}`
    ),
    frameworks: [
      'Normative Integration',
      'Polycentric → Geocentric Shift',
      'Cultural Intelligence',
      'Context-Sensitive Benchmarking',
    ],
    caveat:
      'Both firms demonstrate that global scale fails without local trust, ethical accountability, and investment in regional leadership.',
    references: [],
    isComparison: true,
  });

  return slides;
}

const SLIDES = buildSlides();

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface SlideDeckModalProps {
  isOpen: boolean;
  initialSlideIndex?: number;
  onClose: () => void;
}

export const SlideDeckModal: React.FC<SlideDeckModalProps> = ({
  isOpen,
  initialSlideIndex = 0,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialSlideIndex);
  const [showNotes, setShowNotes] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [largeType, setLargeType] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialSlideIndex);
    setShowGrid(false);
  }, [initialSlideIndex, isOpen]);

  useEffect(() => {
    if (!timerRunning || !isOpen) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, isOpen]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showGrid) {
          setShowGrid(false);
        } else {
          onClose();
        }
      } else if (!showGrid && (e.key === 'ArrowRight' || e.key === ' ')) {
        e.preventDefault();
        setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
      } else if (!showGrid && e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, showGrid]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore if browser/iframe restricts fullscreen API
    }
  };

  if (!isOpen) return null;

  const slide = SLIDES[currentIndex];
  const progressPercent = ((currentIndex + 1) / SLIDES.length) * 100;

  const progressColor =
    slide.brand === 'coca-cola'
      ? 'bg-[#E61D2B]'
      : slide.brand === 'alibaba'
        ? 'bg-[#FF6A00]'
        : 'bg-gradient-to-r from-[#E61D2B] to-[#FF6A00]';

  const brandSectionColor =
    slide.brand === 'coca-cola'
      ? 'font-serif italic font-bold text-[#B90E18]'
      : slide.brand === 'alibaba'
        ? 'font-sans font-bold text-[#C2410C]'
        : 'font-sans font-semibold text-[#1C1917]';

  const brandHeadingFont =
    slide.brand === 'alibaba'
      ? 'font-sans font-bold tracking-tight'
      : 'font-serif font-semibold';

  const bulletNumColor =
    slide.brand === 'alibaba' ? 'text-[#C2410C]' : 'text-[#B90E18]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Presentation Slide Deck"
      className="fixed inset-0 z-50 flex flex-col bg-[#1C1917] text-[#FBF9F5]"
    >
      {/* Top Progress Bar */}
      <div className="h-1.5 w-full bg-[#292524]">
        <div
          className={`h-full transition-transform duration-200 origin-left ${progressColor}`}
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Presentation Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#292524] px-6 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs tabular-nums text-[#A8A29E] whitespace-nowrap shrink-0">
            Slide {String(currentIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-[#57534E]">·</span>
          <span className="truncate text-xs font-medium tracking-wider uppercase text-[#D6CEBE]">
            {slide.section}
          </span>
        </div>

        {/* Interactive Presenter GUI Toolbar */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Live Stopwatch Controls */}
          <div className="inline-flex items-center border border-[#44403C] bg-[#292524]/70">
            <span
              aria-label="Presentation elapsed time"
              className="px-2.5 py-1.5 font-mono text-xs tabular-nums text-[#FBF9F5]"
            >
              {formatTimer(elapsedSeconds)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
              className="border-l border-[#44403C] px-2 py-1.5 text-[#E7E5E4] hover:bg-[#44403C] transition-colors"
            >
              {timerRunning ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setElapsedSeconds(0);
              }}
              aria-label="Reset timer"
              className="border-l border-[#44403C] px-2 py-1.5 text-[#E7E5E4] hover:bg-[#44403C] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              showGrid
                ? 'border-[#FBF9F5] bg-[#FBF9F5] text-[#1C1917]'
                : 'border-[#44403C] text-[#E7E5E4] hover:bg-[#292524]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Slide Grid</span>
          </button>

          <button
            type="button"
            onClick={() => setLargeType((v) => !v)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              largeType
                ? 'border-[#FBF9F5] bg-[#FBF9F5] text-[#1C1917]'
                : 'border-[#44403C] text-[#E7E5E4] hover:bg-[#292524]'
            }`}
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{largeType ? 'Standard Text' : 'Projector Text'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className="inline-flex items-center gap-1.5 border border-[#44403C] px-3 py-1.5 text-xs font-medium text-[#E7E5E4] transition-colors hover:bg-[#292524] whitespace-nowrap shrink-0"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showNotes ? 'Hide Notes' : 'Show Notes'}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#44403C] px-2.5 py-1.5 text-xs font-medium text-[#E7E5E4] transition-colors hover:bg-[#292524] whitespace-nowrap shrink-0"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit presentation mode"
            className="inline-flex items-center gap-1.5 border border-[#44403C] px-3 py-1.5 text-xs font-medium text-[#E7E5E4] transition-colors hover:bg-[#292524] whitespace-nowrap shrink-0"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exit Deck</span>
          </button>
        </div>
      </div>

      {/* Main Content Area: Either Slide Overview Grid OR Active Slide Canvas */}
      <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-10 lg:px-14">
        {showGrid ? (
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#FBF9F5]">
                All Presentation Slides ({SLIDES.length})
              </h2>
              <p className="text-xs text-[#A8A29E]">
                Click any slide card to jump directly to it
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SLIDES.map((s, idx) => {
                const isCurrent = idx === currentIndex;
                const brandTagColor =
                  s.brand === 'coca-cola'
                    ? isCurrent
                      ? 'text-[#B90E18]'
                      : 'text-[#FCA5A5]'
                    : s.brand === 'alibaba'
                      ? isCurrent
                        ? 'text-[#C2410C]'
                        : 'text-[#FDBA74]'
                      : isCurrent
                        ? 'text-[#1C1917]'
                        : 'text-[#A8A29E]';
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowGrid(false);
                    }}
                    className={`border p-5 text-left transition-colors ${
                      isCurrent
                        ? 'border-[#FBF9F5] bg-[#FBF9F5] text-[#1C1917]'
                        : 'border-[#44403C] bg-[#292524] text-[#FBF9F5] hover:border-[#A8A29E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                      <span className={brandTagColor}>
                        Slide {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={isCurrent ? 'text-[#57534E]' : 'text-[#A8A29E]'}>
                        {s.brand === 'coca-cola'
                          ? 'Coca-Cola'
                          : s.brand === 'alibaba'
                            ? 'Alibaba'
                            : 'Overview'}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-base leading-snug ${
                        s.brand === 'alibaba'
                          ? 'font-sans font-bold'
                          : 'font-serif font-semibold'
                      }`}
                    >
                      {s.title}
                    </p>
                    <p
                      className={`mt-1.5 line-clamp-2 text-xs ${
                        isCurrent ? 'text-[#57534E]' : 'text-[#A8A29E]'
                      }`}
                    >
                      {s.section}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Primary Slide Content */}
            <div className={showNotes ? 'lg:col-span-8' : 'lg:col-span-12'}>
              <div className="border border-[#E5E0D5] bg-[#FBF9F5] p-6 text-[#1C1917] sm:p-10">
                <div className="flex items-center justify-between gap-4 border-b border-[#E5E0D5] pb-3">
                  <p className={`text-xs tracking-wide ${brandSectionColor}`}>
                    {slide.section}
                  </p>
                  {slide.brand === 'coca-cola' && (
                    <svg className="h-2 w-24 text-[#E61D2B] shrink-0" viewBox="0 0 120 8" aria-hidden="true">
                      <path d="M0 5 C 35 0, 75 8, 120 2" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  )}
                  {slide.brand === 'alibaba' && (
                    <div className="flex h-1.5 w-24 gap-1 shrink-0" aria-hidden="true">
                      <div className="h-full w-2/3 bg-[#FF6A00]" />
                      <div className="h-full w-1/3 bg-[#E5E0D5]" />
                    </div>
                  )}
                </div>

                <h2
                  className={`mt-4 leading-tight text-[#1C1917] ${brandHeadingFont} ${
                    largeType ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-4xl'
                  }`}
                >
                  {slide.title}
                </h2>
                <p
                  className={`mt-2.5 max-w-3xl leading-relaxed text-[#57534E] ${
                    largeType ? 'text-lg' : 'text-base'
                  }`}
                >
                  {slide.subtitle}
                </p>

                {/* Embedded Interactive Slide GUI Visual */}
                {!slide.isComparison && (
                  <div className="mt-5">
                    <SlideVisuals key={slide.id} slideId={slide.id} />
                  </div>
                )}

                {slide.isComparison ? (
                  <div className="mt-6 overflow-x-auto border-t border-[#E5E0D5]">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#E5E0D5] text-xs uppercase tracking-wider text-[#57534E]">
                          <th className="py-3 pr-4 font-medium">Dimension</th>
                          <th className="py-3 px-4 font-serif italic font-bold text-[#B90E18]">
                            Coca-Cola (Africa)
                          </th>
                          <th className="py-3 pl-4 font-sans font-bold text-[#C2410C]">
                            Alibaba (Global)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D5]">
                        {COMPARISON_MATRIX.map((row) => (
                          <tr key={row.dimension}>
                            <td className="py-3 pr-4 font-medium text-[#1C1917] align-top">
                              {row.dimension}
                            </td>
                            <td className="py-3 px-4 text-[#57534E] align-top">{row.cocaCola}</td>
                            <td className="py-3 pl-4 text-[#57534E] align-top">{row.alibaba}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <ul className="mt-5 space-y-2.5">
                    {slide.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className={`flex items-baseline gap-3 leading-relaxed text-[#1C1917] ${
                          largeType ? 'text-lg' : 'text-sm sm:text-base'
                        }`}
                      >
                        <span className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${bulletNumColor}`}>
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 border-t border-[#E5E0D5] pt-3.5 text-xs text-[#57534E]">
                  <span className="font-medium text-[#1C1917]">Frameworks: </span>
                  {slide.frameworks.join(' · ')}
                </div>
              </div>
            </div>

            {/* Presenter Notes Rail */}
            {showNotes && (
              <aside className="lg:col-span-4">
                <div className="border border-[#44403C] bg-[#292524] p-6 text-[#E7E5E4]">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#A8A29E]">
                    Speaker Notes &amp; Controls
                  </p>

                  {slide.statValue && (
                    <div className="mt-4 border-b border-[#44403C] pb-4">
                      <p
                        className={`font-mono text-lg font-semibold tabular-nums ${
                          slide.brand === 'alibaba'
                            ? 'text-[#FF8533]'
                            : 'text-[#FCA5A5]'
                        }`}
                      >
                        {slide.statValue}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#D6CEBE]">
                        {slide.statCaption}
                      </p>
                    </div>
                  )}

                  {slide.caveat && (
                    <div className="mt-4 border-b border-[#44403C] pb-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                        Critical Risk / Limitation
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#E7E5E4]">
                        {slide.caveat}
                      </p>
                    </div>
                  )}

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A8A29E]">
                      Academic &amp; Corporate Citations
                    </p>
                    {slide.references.length > 0 ? (
                      <ul className="mt-2 space-y-2.5 text-xs leading-relaxed text-[#D6CEBE]">
                        {slide.references.map((ref, idx) => (
                          <li key={idx}>{ref.citation}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-xs leading-relaxed text-[#A8A29E]">
                        Synthesizes all citations across MANCERA_Finals_b6aee490.pdf. Click elements inside the slide diagram to highlight details live while presenting.
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-[#44403C] pt-4">
                    <p className="text-xs font-medium text-[#A8A29E]">
                      Quick Slide Selector
                    </p>
                    <div className="mt-2 grid grid-cols-7 gap-1.5">
                      {SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setCurrentIndex(idx)}
                          aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                          className={`py-1.5 font-mono text-xs tabular-nums transition-colors ${
                            idx === currentIndex
                              ? 'bg-[#FBF9F5] font-semibold text-[#1C1917]'
                              : 'bg-[#1C1917] text-[#A8A29E] hover:text-[#FBF9F5]'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>

      {/* Bottom Slide Filmstrip & Navigation */}
      <div className="flex items-center justify-between gap-4 border-t border-[#292524] px-6 py-3">
        <div className="hidden md:flex items-center gap-1.5 overflow-x-auto">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                setShowGrid(false);
              }}
              className={`px-2.5 py-1 font-mono text-xs tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                idx === currentIndex
                  ? s.brand === 'coca-cola'
                    ? 'bg-[#E61D2B] font-semibold text-[#FFFFFF]'
                    : s.brand === 'alibaba'
                      ? 'bg-[#FF6A00] font-semibold text-[#1C1917]'
                      : 'bg-[#FBF9F5] font-semibold text-[#1C1917]'
                  : 'text-[#A8A29E] hover:bg-[#292524] hover:text-[#FBF9F5]'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => {
              setCurrentIndex((prev) => Math.max(0, prev - 1));
              setShowGrid(false);
            }}
            className="inline-flex items-center gap-1.5 border border-[#44403C] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#292524] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            disabled={currentIndex === SLIDES.length - 1}
            onClick={() => {
              setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
              setShowGrid(false);
            }}
            className="inline-flex items-center gap-1.5 bg-[#FBF9F5] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#E7E5E4] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <span>Next Slide</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
