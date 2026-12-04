import { useEffect, useState } from 'react';
import {
  Briefcase,
  Cpu,
  Eye,
  Globe,
  HeartPulse,
  Layers,
} from 'lucide-react';
import {
  AIRIGHT_PLATFORMS,
  DIGITAL_ECOSYSTEM_GROUPS,
  HEALTH_AI_CAPABILITIES,
  READY_JOBS_TRACKS,
} from '../data/aiPlatforms';
import Breadcrumb from '../components/common/Breadcrumb';
import PosterModal from '../components/common/PosterModal';
import SectionHeader from '../components/common/SectionHeader';
import WhatsAppCTA from '../components/common/WhatsAppCTA';
import ContactAndMapSection from '../components/sections/ContactAndMapSection';

export default function AiPlatformsPage() {
  const [activePoster, setActivePoster] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(0);

  useEffect(() => {
    document.title = 'Invest Kerala — Artificial Intelligence Platforms (NIHS Technosoft Ltd)';
  }, []);

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="bg-white border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Artificial Intelligence Platforms' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#004c3f]/10 text-[#004c3f] text-xs font-bold uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5" />
                <span>NIHS Technosoft Ltd • www.airightintelligence.com</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight m-0">
                Artificial Intelligence Platforms
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed m-0">
                Ten domain-specific <strong>Airight Intelligence</strong> AI platforms
                powering healthcare, Ayurveda, food, insurance, law, skill training,
                e-commerce, and real estate—backed by a multi-sector digital portal
                ecosystem and the Ready Jobs Bank training &amp; placement program.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setActivePoster({
                      src: '/images/project4.jpeg',
                      title: 'Artificial Intelligence Platforms — Architecture Chart',
                      subtitle: 'NIHS Technosoft Ltd complete ecosystem overview',
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm cursor-pointer transition-colors"
                >
                  <Eye className="w-4 h-4 text-[#004c3f]" />
                  <span>View Full Original Diagram</span>
                </button>

                <WhatsAppCTA
                  label="Partner on AI Projects"
                  message="Hello, I would like to connect regarding Invest Kerala Artificial Intelligence Platforms (NIHS Technosoft Ltd)."
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setActivePoster({
                    src: '/images/project4.jpeg',
                    title: 'Artificial Intelligence Platforms — Architecture Chart',
                    subtitle: 'Click outside or press Escape to close',
                  })
                }
                className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 cursor-pointer block p-0 text-left"
              >
                <img
                  src="/images/project4.jpeg"
                  alt="Artificial Intelligence Platforms Architecture"
                  className="w-full h-auto block"
                />
                <div className="px-4 py-2.5 bg-slate-900/85 text-white text-xs font-semibold flex items-center justify-between">
                  <span>Original Architecture Diagram</span>
                  <span className="inline-flex items-center gap-1 text-[#db995a]">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Click to zoom</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Airight AI Platforms */}
      <section className="py-12 lg:py-16 bg-[#f7f9ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core AI Suite"
            title="10 Airight Artificial Intelligence Platforms"
            subtitle="Each sector platform is operated by a dedicated NIHS Group entity."
          />

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#004c3f] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-bold">No</th>
                    <th className="py-3.5 px-4 font-bold">Sector</th>
                    <th className="py-3.5 px-4 font-bold">A.I. Platform</th>
                    <th className="py-3.5 px-4 font-bold">Managed By</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {AIRIGHT_PLATFORMS.map((row) => (
                    <tr key={row.no} className="hover:bg-emerald-50/50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#004c3f]">{row.no}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        {row.sector}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-800">
                        {row.platform}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{row.managedBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Health AI Capabilities */}
      <section className="py-12 lg:py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Clinical & Insurance Intelligence"
            title="Airight Intelligence — Health AI Capabilities"
            subtitle="Decision-support, audit, cost-control, and predictive monitoring tools for hospitals, doctors, and health insurers."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HEALTH_AI_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-[#f7f9ef] p-4 sm:p-5"
              >
                <div className="w-8 h-8 rounded-lg bg-[#004c3f] text-white flex items-center justify-center shrink-0">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#004c3f]">
                    Capability {idx + 1}
                  </span>
                  <p className="text-sm font-medium text-slate-800 mt-0.5 mb-0 leading-relaxed">
                    {cap}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Ecosystem & Ready Jobs Bank */}
      <section className="py-12 lg:py-16 bg-[#f7f9ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Ecosystem Portals */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#004c3f] mb-2">
              <Globe className="w-4 h-4" />
              <span>Digital Portal Network</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 m-0">
              Domain-Specific Web Ecosystem
            </h2>
            <p className="text-sm text-slate-600 mt-1 mb-5">
              Select a vertical to view its connected platforms.
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {DIGITAL_ECOSYSTEM_GROUPS.map((grp, idx) => (
                <button
                  key={grp.title}
                  type="button"
                  onClick={() => setSelectedGroup(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    selectedGroup === idx
                      ? 'bg-[#004c3f] text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {grp.title}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
              {DIGITAL_ECOSYSTEM_GROUPS[selectedGroup].domains.map((domain) => (
                <div
                  key={domain}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 break-words"
                >
                  {domain}
                </div>
              ))}
            </div>
          </div>

          {/* Ready Jobs Bank */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#004c3f] mb-2">
                <Briefcase className="w-4 h-4" />
                <span>Training &amp; Placement</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 m-0">
                Ready Jobs Bank
              </h2>
              <p className="text-sm text-slate-600 mt-1 mb-0">
                Degree/double-degree career tracks across Maharashtra, Gujarat, Goa, and Kerala.
              </p>
            </div>

            <div className="space-y-3">
              {READY_JOBS_TRACKS.map((group) => (
                <div
                  key={group.track}
                  className="rounded-xl bg-[#f7f9ef] border border-[#dce3c6] p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#004c3f] mb-2">
                    <Layers className="w-4 h-4" />
                    <span>{group.track}</span>
                  </div>
                  <ul className="list-disc pl-5 m-0 space-y-1 text-xs sm:text-sm text-slate-700">
                    {group.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactAndMapSection />
      <PosterModal poster={activePoster} onClose={() => setActivePoster(null)} />
    </main>
  );
}
