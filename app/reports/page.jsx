// app/reports/page.jsx
import Link from 'next/link';
import {
  Globe,
  FileText,
  XCircle,
  UserCheck,
  Send,
  Clock,
} from 'lucide-react';

export const metadata = {
  title: 'Write For Us | The Influence Chronicle',
  description:
    'Are you a writer, analyst, or industry expert? Contribute to The Influence Chronicle.',
};

const TOPICS = [
  'Influence & Media Power',
  'Business & Leadership',
  'Politics & Policy',
  'Technology & Innovation',
  'Society & Global Trends',
  'Opinion & Expert Analysis',
];

const GUIDELINES = [
  'Articles must be original and unpublished',
  'Minimum length: 800–1500 words',
  'Well-structured with headings and subheadings',
  'Supported by facts, data, or references (where applicable)',
  'Clear, professional, and engaging writing style',
];

const DONT_ACCEPT = [
  'Plagiarized content',
  'Promotional or spammy articles',
  'Low-quality or AI-generated bulk content',
];

const BENEFITS = [
  'Author bio with photo and social links',
  'Exposure to a global audience',
  'Opportunity to build personal and professional authority',
];

const SUBMISSION_INCLUDES = [
  'Your article or topic idea',
  'Short author bio (2–3 lines)',
  'Links to previous work (if available)',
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

function CheckList({ items, color = 'bg-red-600' }) {
  return (
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <div className={`w-2 h-2 rounded-full ${color} flex-shrink-0 mt-2`} />
          <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WriteForUsPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* ══════════════════════════════════
          HERO
      ══════════════════════════════════ */}
      <div className="bg-[#111111] py-16 px-6 text-center">
        <p className="text-red-500 text-[11px] font-bold uppercase tracking-widest mb-3">
          Contribute
        </p>
        <h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Write For Us
        </h1>
        <div className="w-16 h-px bg-red-600 mx-auto mb-5" />
        <p className="text-gray-400 text-base max-w-2xl mx-auto leading-relaxed italic">
          Are you a writer, analyst, or industry expert with valuable insights
          to share? The Influence Chronicle welcomes contributors who can
          provide thoughtful perspectives on power, influence, and global
          narratives.
        </p>

        {/* CTA in hero */}
        <a
          href="mailto:editorial@theinfluencechronicle.com"
          className="inline-flex items-center gap-2 mt-8 px-8 py-3 bg-red-600
                     text-white text-[12px] font-bold uppercase tracking-widest
                     rounded hover:bg-red-700 transition-colors"
        >
          <Send size={14} />
          Submit Your Article
        </a>
      </div>

      {/* ══════════════════════════════════
          CONTENT
      ══════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        {/* WHAT WE'RE LOOKING FOR */}
        <div>
          <SectionLabel>What We're Looking For</SectionLabel>
          <p className="text-gray-500 text-sm mb-6">
            We accept high-quality articles in the following areas:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {TOPICS.map((topic, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 border border-gray-100
                           rounded hover:border-red-200 hover:bg-red-50
                           transition-all duration-150 group"
              >
                <Globe
                  size={16}
                  className="text-red-600 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                />
                <span
                  className="text-[14px] font-semibold text-gray-800"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {topic}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100" />

        {/* GUIDELINES + DON'T ACCEPT — side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Guidelines */}
          <div>
            <SectionLabel>Submission Guidelines</SectionLabel>
            <CheckList items={GUIDELINES} />
          </div>

          {/* Don't accept */}
          <div>
            <SectionLabel>What We Don't Accept</SectionLabel>
            <CheckList items={DONT_ACCEPT} color="bg-gray-400" />
          </div>
        </div>

        <div className="border-t border-gray-100" />

        {/* AUTHOR BENEFITS */}
        <div>
          <SectionLabel>Author Benefits</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BENEFITS.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-[#111111] rounded p-6 text-center group"
              >
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center mx-auto mb-4">
                  <UserCheck size={18} className="text-white" />
                </div>
                <p className="text-white text-[13px] font-semibold leading-snug">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100" />

        {/* HOW TO SUBMIT + REVIEW — side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* How to submit */}
          <div className="bg-gray-50 border border-gray-100 rounded px-8 py-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                <Send size={15} className="text-white" />
              </div>
              <h3
                className="text-gray-900 text-lg font-bold"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                How to Submit
              </h3>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              Send your article or pitch to:
            </p>
            <a
              href="mailto:editorial@theinfluencechronicle.com"
              className="inline-block text-[13px] font-bold text-red-600
                         hover:text-red-700 transition-colors mb-5 break-all"
            >
              editorial@theinfluencechronicle.com
            </a>

            <p className="text-sm text-gray-600 font-semibold mb-3">
              Include:
            </p>
            <CheckList items={SUBMISSION_INCLUDES} />
          </div>

          {/* Review process */}
          <div className="bg-[#111111] rounded px-8 py-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                <Clock size={15} className="text-white" />
              </div>
              <h3
                className="text-white text-lg font-bold"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Review Process
              </h3>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 mt-2" />
                <p className="text-gray-300 text-sm leading-relaxed">
                  Review time:{' '}
                  <span className="text-white font-semibold">
                    3 – 5 business days
                  </span>
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 mt-2" />
                <p className="text-gray-300 text-sm leading-relaxed">
                  We reserve the right to edit content for clarity and style
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100" />

        {/* BOTTOM CTA */}
        <div className="text-center py-4">
          <h3
            className="text-2xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Ready to Contribute?
          </h3>
          <p className="text-gray-500 text-sm mb-8">
            Join our growing community of writers and analysts shaping global
            narratives.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="mailto:editorial@theinfluencechronicle.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-red-600
                         text-white text-[12px] font-bold uppercase tracking-widest
                         rounded hover:bg-red-700 transition-colors"
            >
              <Send size={13} />
              Submit Now
            </a>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-gray-900 text-gray-900
                         text-[12px] font-bold uppercase tracking-widest
                         rounded hover:bg-gray-900 hover:text-white transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}