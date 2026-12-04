import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Search } from 'lucide-react';
import { PROPOSAL_CATEGORIES, PROPOSALS } from '../../data/proposals';
import SectionHeader from '../common/SectionHeader';

export default function ProposalsExplorer({ onOpenPoster }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROPOSALS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesText = !q || item.title.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [selectedCategory, query]);

  return (
    <section id="proposals" className="py-14 lg:py-20 bg-[#f7f9ef]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SectionHeader
            eyebrow="Development Roadmap"
            title="33 Non-Budget Development Proposals for Keralam"
            subtitle="Structured into searchable, easy-to-scan missions across welfare, startups, technology, exports, and sector capitals."
          />

          <div className="flex flex-wrap gap-2 lg:mb-8">
            <button
              type="button"
              onClick={() =>
                onOpenPoster({
                  src: '/images/hm1.png',
                  title: 'Global Invest Kerala 2025 — Overview Poster',
                  subtitle: '32 Budget & 33 Private Non-Budget Development Proposals',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#004c3f] text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <Eye className="w-4 h-4 text-[#004c3f]" />
              <span>Original Poster 1</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenPoster({
                  src: '/images/hm2.png',
                  title: '33 Non-Budget Development Proposals — Full Chart',
                  subtitle: 'Original reference graphic',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#004c3f] text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <Eye className="w-4 h-4 text-[#004c3f]" />
              <span>Original Poster 2</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 mb-8 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="proposal-search"
                name="proposalSearch"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search proposals (e.g., AI, NRI, Ayurveda, Exports)..."
                aria-label="Search development proposals"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#004c3f]"
              />
            </div>

            <span className="text-xs sm:text-sm font-semibold text-slate-500">
              Showing {filtered.length} of {PROPOSALS.length} proposals
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROPOSAL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#004c3f] text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Proposals Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-600">
            No proposals matched &ldquo;{query}&rdquo;. Try clearing your search filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-3 hover:border-[#004c3f]/40 transition-colors shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#004c3f]/10 text-[#004c3f] text-xs font-bold">
                      {String(item.id).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug m-0">
                    {item.title}
                  </h3>
                </div>

                {item.highlightRoute && (
                  <Link
                    to={item.highlightRoute}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004c3f] hover:underline no-underline pt-1"
                  >
                    <span>Explore AI Platforms Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
