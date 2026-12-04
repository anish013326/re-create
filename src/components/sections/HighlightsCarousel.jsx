import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { slides } from '../../data/slides';
import SectionHeader from '../common/SectionHeader';

const FEATURED_SHORTCUTS = [0, 1, 2, 3, 4];

export default function HighlightsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [paused, next]);

  const current = slides[index];

  return (
    <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <SectionHeader
            eyebrow="Key Sector Highlights"
            title="Mission Briefings & Policy Spotlights"
            subtitle="Browse all 32 visual briefings covering Indira Guarantees, Oommen Chandy Health Insurance, FTAs, Insurance Penetration, and Tourism."
          />

          <div className="flex items-center gap-2 self-start md:self-auto mb-2 md:mb-8">
            <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
              Slide {index + 1} of {slides.length}
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Mission Briefings"
          className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
          style={{
            backgroundImage: "url('/images/centre.png')",
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="grid w-full">
            {slides.map((slide, i) => (
              <div
                key={slide.id}
                aria-hidden={i !== index}
                className={`col-start-1 row-start-1 w-full transition-opacity duration-500 ${
                  i === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1425}
                  height={385}
                  decoding="async"
                  className="block w-full h-auto"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-700 m-0">
            <span className="font-bold text-[#004c3f]">{current.topic}:</span>{' '}
            {current.alt}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            {FEATURED_SHORTCUTS.map((slideIdx) => (
              <button
                key={slideIdx}
                type="button"
                onClick={() => setIndex(slideIdx)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  index === slideIdx
                    ? 'bg-[#004c3f] text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {slides[slideIdx].topic}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
