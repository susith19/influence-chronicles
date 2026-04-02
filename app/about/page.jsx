// app/about/page.jsx
import Link from 'next/link';

export const metadata = {
  title: 'About Us | The Influence Chronicle',
  description:
    'The Influence Chronicle is a global digital media platform dedicated to analyzing power, influence, and the narratives shaping our world.',
};

const WHAT_WE_COVER = [
  {
    title: 'Influence & Media Power',
    desc:  'Understanding how narratives are created and controlled',
  },
  {
    title: 'Business & Leadership',
    desc:  'Insights into corporate strategies and decision-makers',
  },
  {
    title: 'Politics & Policy',
    desc:  'Analysis of governance, policy, and geopolitical shifts',
  },
  {
    title: 'Technology & Innovation',
    desc:  'The role of AI, cybersecurity, and future technologies',
  },
  {
    title: 'Opinion & Expert Views',
    desc:  'Perspectives from industry experts and thought leaders',
  },
  {
    title: 'Interviews & Insights',
    desc:  'Conversations with leaders shaping the world',
  },
];

const OUR_APPROACH = [
  'Accuracy and credibility',
  'Independent analysis',
  'Responsible journalism',
  'Clarity over noise',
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

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* ══════════════════════════════════
          HERO BANNER
      ══════════════════════════════════ */}
      <div className="bg-[#111111] py-16 px-6 text-center">
        <p className="text-red-500 text-[11px] font-bold uppercase tracking-widest mb-3">
          Who We Are
        </p>
        <h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          About Us
        </h1>
        <div className="w-16 h-px bg-red-600 mx-auto mb-5" />
        <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed italic">
          A global digital media platform dedicated to analyzing power,
          influence, and the narratives shaping our world.
        </p>
      </div>

      {/* ══════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        {/* INTRO */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            <strong
              className="text-gray-900"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              The Influence Chronicle
            </strong>{' '}
            is a global digital media platform dedicated to analyzing power,
            influence, and the narratives shaping our world.
          </p>
          <p className="mt-4">
            In an era where information is abundant but clarity is rare, we aim
            to provide insightful, well-researched, and thought-provoking
            content across business, politics, technology, and society. Our
            focus is not just on reporting events — but on understanding{' '}
            <em>who holds influence</em>, how it is exercised, and what it
            means for the future.
          </p>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* OUR MISSION */}
        <div>
          <SectionLabel>Our Mission</SectionLabel>
          <div className="bg-gray-50 border-l-4 border-red-600 px-8 py-6 rounded-r">
            <p className="text-gray-700 text-lg leading-relaxed italic">
              "To deliver high-quality analysis that helps readers understand
              the forces shaping global influence — from boardrooms and
              governments to digital platforms and emerging technologies."
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* WHAT WE COVER */}
        <div>
          <SectionLabel>What We Cover</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WHAT_WE_COVER.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-5 border border-gray-100 rounded hover:border-gray-300 hover:shadow-sm transition-all duration-150 group"
              >
                <div className="w-2 h-2 rounded-full bg-red-600 flex-shrink-0 mt-2" />
                <div>
                  <h3
                    className="text-[15px] font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* OUR APPROACH */}
        <div>
          <SectionLabel>Our Approach</SectionLabel>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Every piece of content is crafted to provide value, context, and
            perspective, helping our readers stay informed and ahead.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {OUR_APPROACH.map((item, idx) => (
              <div
                key={idx}
                className="text-center p-5 bg-[#111111] rounded group"
              >
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-sm">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-white text-[13px] font-semibold leading-snug">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* OUR VISION */}
        <div>
          <SectionLabel>Our Vision</SectionLabel>
          <div className="relative bg-[#111111] rounded px-8 py-10 text-center overflow-hidden">
            {/* decorative quote mark */}
            <span
              className="absolute top-2 left-6 text-8xl text-red-600/20 font-serif leading-none select-none"
              aria-hidden
            >
              "
            </span>
            <p
              className="text-white text-xl md:text-2xl font-bold leading-relaxed relative z-10"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              To become a trusted global platform for{' '}
              <span className="text-red-500 italic">influence intelligence</span>{' '}
              — where readers, leaders, and decision-makers turn for clarity
              in a complex world.
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100" />

        {/* CTA */}
        <div className="text-center py-6">
          <p className="text-gray-500 text-sm mb-6">
            Want to collaborate or learn more?
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="px-8 py-3 bg-[#111111] text-white text-[12px] font-bold uppercase tracking-widest rounded hover:bg-gray-800 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/reports"
              className="px-8 py-3 border-2 border-gray-900 text-gray-900 text-[12px] font-bold uppercase tracking-widest rounded hover:bg-gray-900 hover:text-white transition-colors"
            >
              Write for Us
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}