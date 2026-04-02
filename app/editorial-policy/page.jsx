import Link from 'next/link';
import {
  BadgeCheck,
  FileCheck,
  Mail,
  MessageSquareQuote,
  Scale,
  ShieldCheck,
} from 'lucide-react';

export const metadata = {
  title: 'Editorial Policy | The Influence Chronicle',
  description:
    'Read the Editorial Policy for The Influence Chronicle to understand our standards for accuracy, independence, verification, and responsible journalism.',
};

const HIGHLIGHTS = [
  'Independent editorial judgment',
  'Verified reporting standards',
  'Clear corrections process',
];

const POLICY_SECTIONS = [
  {
    number: '01',
    title: 'Our Editorial Mission',
    icon: FileCheck,
    tone: 'bg-white',
    content: (
      <p className="text-gray-600 leading-relaxed">
        We aim to deliver insightful and well-researched content that analyzes
        power, influence, and global narratives across business, politics,
        technology, and society.
      </p>
    ),
  },
  {
    number: '02',
    title: 'Editorial Independence',
    icon: ShieldCheck,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          Our content is produced independently and is free from external
          influence.
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          We do not allow advertisers, sponsors, or third parties to influence
          our editorial decisions.
        </p>
      </>
    ),
  },
  {
    number: '03',
    title: 'Content Standards',
    icon: BadgeCheck,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          We ensure that all published content meets clear editorial quality
          standards.
        </p>
        <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            'Is accurate and fact-based',
            'Provides meaningful insights and analysis',
            'Avoids misleading or sensational claims',
            'Maintains a professional and respectful tone',
          ].map((item) => (
            <li
              key={item}
              className="rounded border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    number: '04',
    title: 'Sources and Verification',
    icon: Scale,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          Our editorial team relies on trusted information sources and a careful
          verification process.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Credible news sources</li>
          <li>Official data and reports</li>
          <li>Verified public information</li>
        </ul>
        <p className="mt-5 text-sm text-gray-600 leading-relaxed">
          Whenever possible, we provide references to support our content.
        </p>
      </>
    ),
  },
  {
    number: '05',
    title: 'Corrections Policy',
    icon: FileCheck,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          If an error is identified, we take corrections seriously and act
          promptly.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>We promptly review and correct the content</li>
          <li>Updates are clearly reflected with revised dates</li>
        </ul>
        <p className="mt-5 text-sm text-gray-600 leading-relaxed">
          Readers can report corrections by contacting{' '}
          <a
            href="mailto:editorial@theinfluencechronicle.com"
            className="font-semibold text-red-600 hover:text-red-700"
          >
            editorial@theinfluencechronicle.com
          </a>
          .
        </p>
      </>
    ),
  },
  {
    number: '06',
    title: 'Opinion Content',
    icon: MessageSquareQuote,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          Opinion pieces reflect the views of the author and may not represent
          the views of The Influence Chronicle.
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          We ensure that opinion content is clearly labeled.
        </p>
      </>
    ),
  },
  {
    number: '07',
    title: 'Sponsored Content',
    icon: ShieldCheck,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          Sponsored or paid content is handled with transparency and without
          compromising our editorial standards.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Will always be clearly disclosed</li>
          <li>Will not compromise editorial integrity</li>
        </ul>
      </>
    ),
  },
  {
    number: '08',
    title: 'Contact',
    icon: Mail,
    tone: 'bg-gray-50',
    content: (
      <div className="rounded border border-red-200 bg-red-50 px-5 py-5">
        <p className="mb-2 text-sm font-semibold text-gray-900">
          For editorial inquiries, suggestions, or corrections:
        </p>
        <a
          href="mailto:editorial@theinfluencechronicle.com"
          className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700"
        >
          <Mail size={16} />
          editorial@theinfluencechronicle.com
        </a>
      </div>
    ),
  },
];

function SectionLabel({ children }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div className="h-7 w-1 flex-shrink-0 bg-red-600" />
      <h2
        className="text-2xl font-bold text-gray-900"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {children}
      </h2>
    </div>
  );
}

export default function EditorialPolicyPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(185,28,28,0.28),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_30%)]" />
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.35em] text-red-400">
                Editorial Standards
              </p>
              <h1
                className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Editorial Policy
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
                At The Influence Chronicle, our editorial process is guided by a
                commitment to accuracy, integrity, and responsible journalism.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-gray-200 backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Editorial Contact
                </p>
                <a
                  href="mailto:editorial@theinfluencechronicle.com"
                  className="mt-3 inline-block text-sm font-semibold text-white hover:text-red-300"
                >
                  editorial@theinfluencechronicle.com
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Focus
                </p>
                <p className="mt-3 text-2xl font-bold text-white">Independent Publishing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <main className="min-w-0">
          <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-[0_24px_80px_rgba(17,17,17,0.06)] md:p-10">
            <SectionLabel>Overview</SectionLabel>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                <p>
                  This Editorial Policy explains the standards and principles
                  that shape how we produce, review, and publish content across
                  the site.
                </p>
                <p className="mt-4">
                  Our goal is to publish journalism and analysis that is
                  accurate, independent, and useful to readers seeking clarity
                  on complex issues.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl bg-[#f6f3ee] p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-600">
                    Editorial Commitments
                  </p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Independent Judgment
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Editorial decisions are made without advertiser or
                        sponsor influence.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Verified Standards
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Reporting and analysis are held to clear standards for
                        sourcing, context, and accuracy.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Correction Discipline
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        When errors are found, they are reviewed and corrected as
                        promptly as possible.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl bg-[#161616] p-6 text-white shadow-[0_24px_80px_rgba(17,17,17,0.12)]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-red-400">
                    Related Policies
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-gray-300">
                    Editorial standards connect closely with fact-checking and
                    transparency across the site.
                  </p>
                  <div className="mt-5 space-y-3">
                    <Link
                      href="/fact-checking"
                      className="block rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                    >
                      Fact-Checking Policy
                    </Link>
                    <Link
                      href="/terms"
                      className="block rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                    >
                      Terms & Conditions
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <SectionLabel>Editorial Policy Details</SectionLabel>
            <div className="space-y-6">
              {POLICY_SECTIONS.map(({ number, title, icon: Icon, tone, content }) => (
                <section
                  key={number}
                  className={`rounded-3xl border border-gray-200 p-7 shadow-[0_24px_80px_rgba(17,17,17,0.05)] md:p-8 ${tone}`}
                >
                  <div className="mb-6 flex items-center gap-4 border-b border-black/5 pb-6">
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#111111] text-white shadow-lg shadow-black/10">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h3
                        className="mt-2 text-2xl font-bold text-gray-900"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {title}
                      </h3>
                    </div>
                  </div>
                  {content}
                </section>
              ))}
            </div>
          </section>

          <section className="mt-10 overflow-hidden rounded-[2rem] bg-[#111111] shadow-[0_30px_90px_rgba(17,17,17,0.18)]">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="border-b border-white/10 px-8 py-10 lg:border-b-0 lg:border-r">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Editorial Questions
                </p>
                <h2
                  className="mt-4 text-3xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Need to report a correction or contact our editorial team?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400">
                  Send editorial inquiries, suggestions, or correction requests
                  to our team and we will review them as promptly as possible.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="mailto:editorial@theinfluencechronicle.com"
                    className="rounded-full bg-red-600 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-red-700"
                  >
                    Email Editorial
                  </a>
                  <Link
                    href="/contact"
                    className="rounded-full border border-white/20 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-white hover:text-[#111111]"
                  >
                    Contact Page
                  </Link>
                </div>
              </div>

              <div className="bg-[linear-gradient(135deg,rgba(185,28,28,0.18),rgba(255,255,255,0.02))] px-8 py-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Editorial Reminder
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-300">
                  <p>
                    This page sets the standards behind how content is produced,
                    reviewed, corrected, and clearly labeled.
                  </p>
                  <p>
                    It also explains how we separate independent editorial work
                    from sponsored content and author opinion.
                  </p>
                  <p>
                    We recommend reviewing this page periodically for updates.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
