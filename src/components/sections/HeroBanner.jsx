import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Layers } from 'lucide-react';
import WhatsAppCTA from '../common/WhatsAppCTA';

const STATS = [
  { value: '33', label: 'Non-Budget Proposals' },
  { value: '10', label: 'Airight AI Platforms' },
  { value: '7', label: 'NIHS Group Companies' },
  { value: '14', label: 'Kerala Districts Invited' },
];

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#00382e] via-[#004c3f] to-[#0a6454] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-semibold text-[#db995a]">
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Global Invest Kerala Project • NIHS Group</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-white m-0">
              Building Kerala&apos;s{' '}
              <span className="text-[#db995a]">$0.5 Trillion</span> Navayuga Economy
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/90 leading-relaxed max-w-2xl m-0">
              A unified private non-budget development initiative spanning healthcare,
              medical tourism, AI platforms, NRI rehabilitation, exports, and all-India
              franchise networks—inviting doctors, NRIs, IT professionals, and leaders
              to partner as co-founders and directors.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#proposals"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#db995a] hover:bg-[#c98442] text-[#00382e] font-bold text-sm sm:text-base no-underline transition-colors shadow-sm"
              >
                <span>Explore 33 Proposals</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                to="/artificial-intelligence-projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm sm:text-base no-underline transition-colors"
              >
                <Cpu className="w-4 h-4 text-[#db995a]" aria-hidden="true" />
                <span>View AI Platforms</span>
              </Link>

              <WhatsAppCTA
                label="Connect on WhatsApp"
                variant="outline"
                className="!bg-white !text-[#004c3f] hover:!bg-emerald-50"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-sm"
                >
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#db995a]">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-emerald-50/90">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
