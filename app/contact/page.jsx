// app/contact/page.jsx
import Link from 'next/link';
import { Mail, Newspaper, Handshake, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | The Influence Chronicle',
  description: "We'd love to hear from you. Reach out for inquiries, editorial queries, or partnerships.",
};

const CONTACT_CARDS = [
  {
    icon: Mail,
    title: 'General Inquiries',
    desc:  'For general questions, suggestions, or feedback',
    email: 'info@theinfluencechronicle.com',
    href:  'mailto:info@theinfluencechronicle.com',
  },
  {
    icon: Newspaper,
    title: 'Editorial & Content',
    desc:  'For article submissions, editorial queries, or corrections',
    email: 'editorial@theinfluencechronicle.com',
    href:  'mailto:editorial@theinfluencechronicle.com',
  },
  {
    icon: Handshake,
    title: 'Business & Partnerships',
    desc:  'For advertising, sponsored content, or partnerships',
    email: 'business@theinfluencechronicle.com',
    href:  'mailto:business@theinfluencechronicle.com',
  },
];

const SOCIALS = [
  {
    icon: Facebook,
    label: 'Facebook',
    href:  'https://facebook.com/theinfluencechronicle',
    color: 'hover:bg-blue-600',
  },
  {
    icon: Twitter,
    label: 'Twitter (X)',
    href:  'https://twitter.com/theinfluencechronicle',
    color: 'hover:bg-black',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href:  'https://linkedin.com/company/theinfluencechronicle',
    color: 'hover:bg-blue-700',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    href:  'https://instagram.com/theinfluencechronicle',
    color: 'hover:bg-pink-600',
  },
];

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="w-1 h-7 bg-red-600 flex-shrink-0" />
      <h2
        className="text-2xl font-bold text-gray-900"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {children}
      </h2>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* ══════════════════════════════════
          HERO BANNER
      ══════════════════════════════════ */}
      <div className="bg-[#111111] py-16 px-6 text-center">
        <p className="text-red-500 text-[11px] font-bold uppercase tracking-widest mb-3">
          Get In Touch
        </p>
        <h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Contact Us
        </h1>
        <div className="w-16 h-px bg-red-600 mx-auto mb-5" />
        <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed italic">
          We'd love to hear from you. Whether you have a question, feedback,
          business inquiry, or collaboration proposal — feel free to reach out.
        </p>
      </div>

      {/* ══════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        {/* CONTACT CARDS */}
        <div>
          <SectionLabel>Reach Out</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CONTACT_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="border border-gray-100 rounded p-6 hover:border-gray-300 hover:shadow-sm transition-all duration-150 group"
                >
                  <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center mb-4">
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3
                    className="text-[15px] font-bold text-gray-900 mb-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-3 leading-relaxed">
                    {card.desc}
                  </p>
                  <a
                    href={card.href}
                    className="text-[13px] font-semibold text-red-600 hover:text-red-700 transition-colors break-all"
                  >
                    {card.email}
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* OFFICE + RESPONSE TIME */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Office */}
          <div className="bg-[#111111] rounded px-8 py-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                <MapPin size={16} className="text-white" />
              </div>
              <h3
                className="text-white text-lg font-bold"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Office Address
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              <span className="text-white font-semibold block mb-1">
                The Influence Chronicle
              </span>
              London, UK
            </p>
          </div>

          {/* Response time */}
          <div className="bg-gray-50 border border-gray-100 rounded px-8 py-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                <Clock size={16} className="text-white" />
              </div>
              <h3
                className="text-gray-900 text-lg font-bold"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Response Time
              </h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              We aim to respond to all inquiries within{' '}
              <span className="font-bold text-gray-900">
                24–48 business hours
              </span>
              .
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* CONNECT WITH US */}
        <div>
          <SectionLabel>Connect With Us</SectionLabel>
          <p className="text-gray-500 text-sm mb-6">
            Follow us on social media to stay updated with our latest insights.
          </p>

          <div className="flex flex-wrap gap-4">
            {SOCIALS.map(({ icon: Icon, label, href, color }, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  flex items-center gap-3 px-5 py-3
                  bg-[#111111] ${color}
                  text-white text-[13px] font-semibold
                  rounded transition-colors duration-150
                `}
              >
                <Icon size={16} />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* CTA */}
        <div className="text-center py-4">
          <p className="text-gray-500 text-sm mb-6">
            Want to contribute to our platform?
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/reports"
              className="px-8 py-3 bg-[#111111] text-white text-[12px] font-bold uppercase tracking-widest rounded hover:bg-gray-800 transition-colors"
            >
              Write for Us
            </Link>
            <Link
              href="/about"
              className="px-8 py-3 border-2 border-gray-900 text-gray-900 text-[12px] font-bold uppercase tracking-widest rounded hover:bg-gray-900 hover:text-white transition-colors"
            >
              About Us
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}