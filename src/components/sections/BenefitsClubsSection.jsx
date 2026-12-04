import { Eye, Sparkles } from 'lucide-react';
import { BENEFITS_CLUBS } from '../../data/organization';
import SectionHeader from '../common/SectionHeader';

export default function BenefitsClubsSection({ onOpenPoster }) {
  return (
    <section className="py-14 lg:py-20 bg-[#f7f9ef]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Franchise & Member Network"
            title="All India NIHS Benefits Clubs & Akshaya Franchise Centers"
            subtitle="Expanding Health & Wealth Guarantee Clubs across Kerala by partnering with Akshaya Centers as local Franchise Operation Centers."
          />

          <button
            type="button"
            onClick={() =>
              onOpenPoster({
                src: '/images/benefits-club.png',
                title: 'All India NIHS Benefits Clubs Network',
                subtitle: 'Health & Wealth Guarantee Clubs (www.nihs.co.in)',
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#004c3f] text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer self-start lg:mb-8"
          >
            <Eye className="w-4 h-4 text-[#004c3f]" />
            <span>View Clubs Diagram</span>
          </button>
        </div>

        <div className="rounded-2xl bg-[#004c3f] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#db995a]">
              <Sparkles className="w-4 h-4" />
              <span>Akshaya Center Partnership</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white m-0">
              Wanted: Akshaya Centers Across Kerala as Franchise Operation Centers
            </h3>
            <p className="text-sm sm:text-base text-emerald-100/90 m-0">
              Designed to double Akshaya Centre profits by integrating NIHS Health
              Guarantee, Insurance, Jobs, NRI, and Property services at the local level.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#db995a] hover:bg-[#c98442] text-[#00382e] font-bold text-sm no-underline shrink-0 transition-colors"
          >
            Register Your Center
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {BENEFITS_CLUBS.map((club) => (
            <div
              key={club.name}
              className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm"
            >
              <div className="text-sm font-bold text-slate-900">{club.name}</div>
              <div className="text-xs text-[#004c3f] font-medium mt-1">
                {club.url}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
