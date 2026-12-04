import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import {
  DIRECT_CONTACT,
  LEADERSHIP_CONTACTS,
  OFFICE_LOCATIONS,
} from '../../data/organization';
import SectionHeader from '../common/SectionHeader';
import WhatsAppCTA from '../common/WhatsAppCTA';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.6840207201085!2d72.85926331476404!3d19.252597986986803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b0e5a46253e3%3A0xe8fbb02c658be720!2sDr%20Crystal%20Hospitals!5e0!3m2!1sen!2sin!4v1613799927324!5m2!1sen!2sin';

const BACKGROUNDS = [
  'Doctor (Allopathy / Ayurveda / Homeopathy)',
  'NRI (Working / Returned)',
  'AI / IT Professional',
  'Lawyer / Retired Judge',
  'Retired Govt. / Bank Officer',
  'NRI Nurse / Retired Nurse',
  'Akshaya Centre / Franchise Partner',
];

export default function ContactAndMapSection() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    town: '',
    email: '',
    background: BACKGROUNDS[0],
  });

  const formattedMessage = form.name || form.mobile || form.town || form.email
    ? `Hello Invest Kerala Team,\n1) Name: ${form.name || '-'}\n2) Mobile: ${form.mobile || '-'}\n3) Town: ${form.town || '-'}\n4) Email: ${form.email || '-'}\n5) Background: ${form.background}`
    : '';

  return (
    <section id="contact" className="py-14 lg:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get Involved"
          title="Post Your Details via WhatsApp & Visit Our Offices"
          subtitle="Fill in the 5 requested details below to pre-fill your WhatsApp introduction, or message our leadership team directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* WhatsApp Structured Onboarding Form */}
          <div className="lg:col-span-5 rounded-2xl bg-[#f7f9ef] border border-[#dce3c6] p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-slate-900 m-0">
                Quick Partner Inquiry
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-0">
                Generates a formatted WhatsApp message to +91 86938 69541.
              </p>
            </div>

            <div className="space-y-3.5">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  1) Your Name
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004c3f]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-mobile"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  2) Mobile No.
                </label>
                <input
                  id="inquiry-mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="e.g. +91 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004c3f]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-town"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  3) Your Town / District
                </label>
                <input
                  id="inquiry-town"
                  name="town"
                  type="text"
                  autoComplete="address-level2"
                  value={form.town}
                  onChange={(e) => setForm({ ...form, town: e.target.value })}
                  placeholder="e.g. Kochi, Ernakulam"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004c3f]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  4) Email
                </label>
                <input
                  id="inquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004c3f]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-background"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  5) Your Background
                </label>
                <select
                  id="inquiry-background"
                  name="background"
                  value={form.background}
                  onChange={(e) => setForm({ ...form, background: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004c3f]"
                >
                  {BACKGROUNDS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <WhatsAppCTA
              label="Post Your Details Through WhatsApp"
              message={formattedMessage}
              className="w-full"
            />
          </div>

          {/* Direct Contacts, Office Addresses & Map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 m-0">
                    Leadership &amp; Direct Desk
                  </h3>
                  <div className="mt-1 space-y-0.5 text-sm text-slate-700">
                    {LEADERSHIP_CONTACTS.map((person) => (
                      <p key={person} className="m-0">
                        {person}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 font-semibold text-[#004c3f]">
                    <Phone className="w-4 h-4" />
                    <span>{DIRECT_CONTACT.phones.join(' / ')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4 text-[#004c3f]" />
                    <a
                      href={`mailto:${DIRECT_CONTACT.email}`}
                      className="text-slate-800 hover:text-[#004c3f] no-underline"
                    >
                      {DIRECT_CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {OFFICE_LOCATIONS.map((loc) => (
                  <div
                    key={loc.label}
                    className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs"
                  >
                    <div className="flex items-center gap-1.5 font-bold text-[#004c3f] mb-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{loc.label}</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed m-0">{loc.address}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <iframe
                title="NIHS AROHA Hospitals Location Map"
                src={MAP_EMBED_URL}
                className="w-full h-[340px] border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
