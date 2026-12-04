import { Building2, Eye, UserCheck } from 'lucide-react';
import { GROUP_COMPANIES, INVITED_ROLES } from '../../data/organization';
import SectionHeader from '../common/SectionHeader';

export default function GroupCompaniesGrid({ onOpenPoster }) {
  return (
    <section id="partner" className="py-14 lg:py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Leadership & Ventures"
            title="You Are Invited — Co-Founders, Directors & Partners"
            subtitle="Open across all 14 districts and major towns of Kerala (age up to 70) across 7 NIHS Group Companies and All-India operations."
          />
          <button
            type="button"
            onClick={() =>
              onOpenPoster({
                src: '/images/invitation.png',
                title: 'Invitation & 7 NIHS Group Companies',
                subtitle: 'Original partner invitation poster',
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-300 hover:border-[#004c3f] text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer self-start lg:mb-8"
          >
            <Eye className="w-4 h-4 text-[#004c3f]" />
            <span>View Invitation Poster</span>
          </button>
        </div>

        {/* Who is Invited */}
        <div className="rounded-2xl bg-[#f7f9ef] border border-[#dce3c6] p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-[#004c3f] uppercase tracking-wider mb-4">
            <UserCheck className="w-4 h-4" />
            <span>Eligible Leadership Profiles</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {INVITED_ROLES.map((role) => (
              <div
                key={role}
                className="bg-white rounded-xl px-4 py-3 border border-slate-200 text-sm font-semibold text-slate-800 flex items-center gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#db995a] shrink-0" />
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 7 Group Companies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {GROUP_COMPANIES.map((company) => (
            <article
              key={company.no}
              className="rounded-2xl border border-slate-200 p-6 bg-white hover:border-[#004c3f]/40 transition-colors shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#004c3f] bg-[#004c3f]/10 px-2.5 py-1 rounded-md">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Entity #{company.no}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 m-0">
                  {company.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  {company.operations}
                </p>
              </div>

              {company.websites.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                  {company.websites.map((site) => (
                    <span
                      key={site}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                    >
                      {site}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
