import Link from 'next/link';
import {
  BadgeCheck,
  FileSearch,
  Mail,
  RefreshCcw,
  Scale,
  ShieldCheck,
} from 'lucide-react';

export const metadata = {
  title: 'Fact-Checking Policy | The Influence Chronicle',
  description:
    'Read the Fact-Checking Policy for The Influence Chronicle to understand how we verify information, use trusted sources, and handle corrections.',
};

const HIGHLIGHTS = [
  'Multi-source verification',
  'Trusted institutional references',
  'Prompt correction updates',
];

const POLICY_SECTIONS = [
  {
    number: '01',
    title: 'Verification Process',
    icon: FileSearch,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          Before publishing, our team follows a verification process designed
          to ensure that information is reliable, accurate, and presented in
          proper context.
        </p>
        <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            'Cross-checks information from multiple sources',
            'Verifies claims using credible data and references',
            'Reviews facts for accuracy and context',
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
    number: '02',
    title: 'Trusted Sources',
    icon: Scale,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          We rely on established and trustworthy sources when reporting facts
          and supporting analysis.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Reputable news agencies</li>
          <li>Government and institutional data</li>
          <li>Academic and industry reports</li>
        </ul>
      </>
    ),
  },
  {
    number: '03',
    title: 'Handling Unverified Information',
    icon: ShieldCheck,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          We do not publish unverified or speculative information.
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          If a topic is still developing, we clearly indicate when information
          is evolving.
        </p>
      </>
    ),
  },
  {
    number: '04',
    title: 'Corrections and Updates',
    icon: RefreshCcw,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          If inaccuracies are identified, we act promptly to review and update
          the affected content.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Corrections are made promptly</li>
          <li>Updated content reflects the latest verified information</li>
        </ul>
      </>
    ),
  },
  {
    number: '05',
    title: 'Reader Feedback',
    icon: Mail,
    tone: 'bg-white',
    content: (
      <div className="rounded border border-red-200 bg-red-50 px-5 py-5">
        <p className="mb-2 text-sm font-semibold text-gray-900">
          We encourage readers to report any inaccuracies or concerns.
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
  {
    number: '06',
    title: 'Transparency',
    icon: BadgeCheck,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          We aim to maintain transparency in our editorial process by making
          our sourcing and content distinctions as clear as possible.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Providing sources where applicable</li>
          <li>Clearly distinguishing between news, analysis, and opinion</li>
        </ul>
      </>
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

export default function FactCheckingPolicyPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(185,28,28,0.28),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_30%)]" />
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.35em] text-red-400">
                Accuracy Standards
              </p>
              <h1
                className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Fact-Checking Policy
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
                At The Influence Chronicle, accuracy is a core principle. We are
                committed to ensuring that all information published is verified
                and reliable.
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

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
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
                <p className="mt-3 text-2xl font-bold text-white">Verified Information</p>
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
                  This Fact-Checking Policy explains how we verify information
                  before publication and how we handle updates when new verified
                  details emerge.
                </p>
                <p className="mt-4">
                  Our aim is to give readers confidence that published material
                  is reviewed carefully, supported by trusted sources, and
                  corrected promptly if needed.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl bg-[#f6f3ee] p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-600">
                    Fact-Checking Priorities
                  </p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Multi-Source Review
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Information is cross-checked to reduce reliance on a
                        single source or claim.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Trusted References
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Official, institutional, academic, and reputable media
                        sources are prioritized.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Prompt Corrections
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        When verified new information changes the record,
                        content is updated as quickly as possible.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl bg-[#161616] p-6 text-white shadow-[0_24px_80px_rgba(17,17,17,0.12)]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-red-400">
                    Related Policies
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-gray-300">
                    Fact-checking supports the editorial standards and accuracy
                    commitments across the site.
                  </p>
                  <div className="mt-5 space-y-3">
                    <Link
                      href="/editorial-policy"
                      className="block rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                    >
                      Editorial Policy
                    </Link>
                    <Link
                      href="/privacy-policy"
                      className="block rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                    >
                      Privacy Policy
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <SectionLabel>Fact-Checking Policy Details</SectionLabel>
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
                  Report Concerns
                </p>
                <h2
                  className="mt-4 text-3xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Found something that needs review or correction?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400">
                  Readers play an important role in helping us maintain
                  accuracy. Send concerns to our editorial team for review.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="mailto:editorial@theinfluencechronicle.com"
                    className="rounded-full bg-red-600 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-red-700"
                  >
                    Email Editorial
                  </a>
                  <Link
                    href="/editorial-policy"
                    className="rounded-full border border-white/20 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-white hover:text-[#111111]"
                  >
                    Editorial Policy
                  </Link>
                </div>
              </div>

              <div className="bg-[linear-gradient(135deg,rgba(185,28,28,0.18),rgba(255,255,255,0.02))] px-8 py-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Accuracy Reminder
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-300">
                  <p>
                    This page explains how information is checked before
                    publication and how developing or corrected information is
                    handled.
                  </p>
                  <p>
                    It also gives readers a direct route to flag potential
                    inaccuracies for editorial review.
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
