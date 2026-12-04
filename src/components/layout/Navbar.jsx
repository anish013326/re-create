import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { KERALA_STRENGTH_LINKS, PRIMARY_NAV, SECTOR_GROUPS } from '../../data/navigation';
import WhatsAppCTA from '../common/WhatsAppCTA';

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'sectors' | 'strengths' | null
  const navRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname, hash]);

  useEffect(() => {
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const renderPrimaryItem = (item) => {
    const isActive =
      item.type === 'route'
        ? pathname === item.to && !hash
        : pathname === '/' && hash === item.to.replace('/', '');

    const classes = `px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors no-underline ${
      isActive
        ? 'bg-white/15 text-white'
        : 'text-emerald-50/90 hover:text-[#db995a] hover:bg-white/5'
    }`;

    return (
      <Link key={item.label} to={item.to} className={classes}>
        {item.label}
      </Link>
    );
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#004c3f] text-white border-b border-white/10 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 xl:gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 no-underline shrink-0"
          aria-label="Invest Kerala Home"
        >
          <img
            src="/images/navbar.png"
            alt="NIHS Invest Kerala"
            className="h-7 xl:h-9 w-auto rounded border border-white/15"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {PRIMARY_NAV.map(renderPrimaryItem)}

          {/* Grouped Sectors Mega-Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'sectors' ? null : 'sectors'))}
              aria-expanded={openMenu === 'sectors'}
              className="inline-flex items-center gap-1 px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-semibold whitespace-nowrap text-emerald-50/90 hover:text-[#db995a] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <span>Sectors</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  openMenu === 'sectors' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'sectors' && (
              <div className="absolute right-0 top-full mt-2 w-[720px] rounded-2xl bg-white text-slate-900 shadow-xl border border-slate-200 p-6 grid grid-cols-3 gap-6 z-50">
                {SECTOR_GROUPS.map((grp) => (
                  <div key={grp.group}>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#004c3f] mb-3 mt-0">
                      {grp.group}
                    </p>
                    <ul className="list-none p-0 m-0 space-y-2">
                      {grp.items.map((sub) => (
                        <li key={sub.label}>
                          {sub.internal ? (
                            <Link
                              to={sub.to}
                              onClick={() => setOpenMenu(null)}
                              className="block p-2 rounded-lg hover:bg-emerald-50 no-underline transition-colors"
                            >
                              <div className="text-sm font-semibold text-slate-900">
                                {sub.label}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {sub.description}
                              </div>
                            </Link>
                          ) : (
                            <a
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block p-2 rounded-lg hover:bg-slate-50 no-underline transition-colors"
                            >
                              <div className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1">
                                <span>{sub.label}</span>
                                <ExternalLink className="w-3 h-3 text-slate-400" />
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {sub.description}
                              </div>
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Kerala's Strengths External Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'strengths' ? null : 'strengths'))}
              aria-expanded={openMenu === 'strengths'}
              className="inline-flex items-center gap-1 px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-semibold whitespace-nowrap text-emerald-50/90 hover:text-[#db995a] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <span>
                <span className="hidden xl:inline">Kerala&apos;s </span>Strengths
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  openMenu === 'strengths' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'strengths' && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-white text-slate-900 shadow-xl border border-slate-200 p-2 z-50">
                {KERALA_STRENGTH_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-emerald-50 hover:text-[#004c3f] no-underline"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <WhatsAppCTA
            label={
              <>
                <span className="hidden xl:inline">Apply via </span>WhatsApp
              </>
            }
            variant="gold"
            className="!px-3 xl:!px-4 !py-2 !text-[13px] xl:!text-sm !rounded-lg whitespace-nowrap"
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg bg-[#db995a] text-[#00382e] cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#00382e] border-t border-white/10 px-4 py-5 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="flex flex-col gap-1">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-white hover:bg-white/10 no-underline"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#db995a] m-0 px-3">
              Sectors &amp; Initiatives
            </p>
            {SECTOR_GROUPS.map((grp) => (
              <div key={grp.group} className="px-3 space-y-1.5">
                <p className="text-xs font-semibold text-emerald-200/80 m-0">
                  {grp.group}
                </p>
                <div className="flex flex-col gap-1">
                  {grp.items.map((sub) =>
                    sub.internal ? (
                      <Link
                        key={sub.label}
                        to={sub.to}
                        className="py-1.5 text-sm text-white/95 hover:text-[#db995a] no-underline"
                      >
                        {sub.label}
                      </Link>
                    ) : (
                      <a
                        key={sub.label}
                        href={sub.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-1.5 text-sm text-white/85 hover:text-[#db995a] no-underline inline-flex items-center gap-1.5"
                      >
                        <span>{sub.label}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 px-3 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#db995a] m-0">
              Kerala&apos;s Strengths
            </p>
            {KERALA_STRENGTH_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1.5 text-sm text-white/85 hover:text-[#db995a] no-underline"
              >
                {link.shortLabel}
              </a>
            ))}
          </div>

          <div className="pt-2 px-3">
            <WhatsAppCTA
              label="Apply via WhatsApp"
              variant="gold"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
