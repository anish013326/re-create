import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  DIRECT_CONTACT,
  LEADERSHIP_CONTACTS,
  OFFICE_LOCATIONS,
} from '../../data/organization';
import { KERALA_STRENGTH_LINKS } from '../../data/navigation';

export default function Footer() {
  return (
    <footer className="bg-[#00382e] text-emerald-50 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Direct Leadership Contacts */}
          <div className="space-y-4">
            <img
              src="/images/navbar.png"
              alt="NIHS Invest Kerala"
              className="h-9 w-auto rounded border border-white/15"
            />
            <p className="text-sm text-emerald-100/80 leading-relaxed m-0">
              Global Invest Kerala initiative by NIHS Pravasiwin Venturetech Pvt. Ltd.,
              connecting Doctors, NRIs, AI/IT Professionals, and Investors across
              33 Non-Budget Development Proposals.
            </p>
            <div className="space-y-1.5 text-xs text-emerald-100/90 pt-1">
              {LEADERSHIP_CONTACTS.map((person) => (
                <p key={person} className="m-0 font-medium">
                  {person}
                </p>
              ))}
            </div>
            <div className="space-y-1.5 pt-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#db995a] shrink-0" />
                <span>{DIRECT_CONTACT.phones.join(' / ')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#db995a] shrink-0" />
                <a
                  href={`mailto:${DIRECT_CONTACT.email}`}
                  className="text-emerald-50 hover:text-[#db995a] no-underline break-all"
                >
                  {DIRECT_CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#db995a] mb-4 mt-0">
              Navigation
            </h3>
            <ul className="list-none p-0 m-0 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-emerald-100/85 hover:text-white no-underline">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/#proposals" className="text-emerald-100/85 hover:text-white no-underline">
                  33 Non-Budget Proposals
                </Link>
              </li>
              <li>
                <Link
                  to="/artificial-intelligence-projects"
                  className="text-emerald-100/85 hover:text-white no-underline"
                >
                  Artificial Intelligence Platforms
                </Link>
              </li>
              <li>
                <Link to="/#partner" className="text-emerald-100/85 hover:text-white no-underline">
                  Group Companies &amp; Partners
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="text-emerald-100/85 hover:text-white no-underline">
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Legal */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#db995a] mb-4 mt-0">
              Resources &amp; Legal
            </h3>
            <ul className="list-none p-0 m-0 space-y-2.5 text-sm">
              {KERALA_STRENGTH_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-100/85 hover:text-white no-underline"
                  >
                    <span>{item.shortLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <a
                  href="https://investkerala.co.in/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-100/85 hover:text-white no-underline"
                >
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a
                  href="https://investkerala.co.in/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-100/85 hover:text-white no-underline"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Office Locations */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#db995a] mb-4 mt-0">
              Office Locations
            </h3>
            <ul className="list-none p-0 m-0 space-y-3 text-xs text-emerald-100/85">
              {OFFICE_LOCATIONS.slice(0, 4).map((office) => (
                <li key={office.label} className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#db995a] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">
                      {office.label}
                    </span>
                    <span>{office.address}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-100/70">
          <p className="m-0">
            &copy; 2026 NIHS PRAVASIWIN VENTURETECH PRIVATE LIMITED. All rights reserved.
          </p>
          <p className="m-0">
            Making Kerala a $0.5 Trillion Navayuga Economy
          </p>
        </div>
      </div>
    </footer>
  );
}
