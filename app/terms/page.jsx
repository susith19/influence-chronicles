import Link from 'next/link';
import {
  AlertTriangle,
  FileText,
  Gavel,
  Globe,
  Link as LinkIcon,
  Mail,
  Scale,
  ShieldCheck,
} from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | The Influence Chronicle',
  description:
    'Read the Terms & Conditions for The Influence Chronicle, including website use, intellectual property, user submissions, liability, privacy, and governing law.',
};

const HIGHLIGHTS = [
  'Informational use only',
  'Copyright-protected content',
  'Independent verification encouraged',
];

const POLICY_SECTIONS = [
  {
    number: '01',
    id: 'use-of-website',
    title: 'Use of Website',
    icon: Globe,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          The content on this website is provided for informational purposes
          only.
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          You agree to use the website in a lawful manner and not engage in any
          activity that may harm the platform or its users.
        </p>
      </>
    ),
  },
  {
    number: '02',
    id: 'intellectual-property',
    title: 'Intellectual Property',
    icon: ShieldCheck,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          All content published on this website is the property of The
          Influence Chronicle unless otherwise stated and is protected by
          applicable copyright laws.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {['Articles', 'Images', 'Logos', 'Design'].map((item) => (
            <div
              key={item}
              className="rounded border border-gray-200 bg-white px-4 py-4 text-center text-sm font-semibold text-gray-800"
            >
              {item}
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-gray-600 leading-relaxed">
          You may not reproduce, distribute, or modify any content without
          prior written permission.
        </p>
      </>
    ),
  },
  {
    number: '03',
    id: 'user-submissions',
    title: 'User Submissions',
    icon: FileText,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          If you submit content such as articles or comments, the following
          terms apply.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li className="rounded border border-gray-200 px-4 py-3">
            You grant us the right to publish, edit, and distribute it
          </li>
          <li className="rounded border border-gray-200 px-4 py-3">
            You confirm that the content is original and does not violate any
            laws or third-party rights
          </li>
        </ul>
      </>
    ),
  },
  {
    number: '04',
    id: 'accuracy-of-information',
    title: 'Accuracy of Information',
    icon: Scale,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          While we strive to provide accurate and up-to-date information, we do
          not guarantee the completeness or reliability of any content.
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Users should verify information independently.
        </p>
      </>
    ),
  },
  {
    number: '05',
    id: 'external-links',
    title: 'External Links',
    icon: LinkIcon,
    tone: 'bg-white',
    content: (
      <p className="text-gray-600 leading-relaxed">
        Our website may include links to third-party websites. We are not
        responsible for the content, policies, or practices of these external
        sites.
      </p>
    ),
  },
  {
    number: '06',
    id: 'limitation-of-liability',
    title: 'Limitation of Liability',
    icon: AlertTriangle,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          The Influence Chronicle shall not be held liable for losses or damage
          arising from the use of this website.
        </p>
        <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <li className="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-gray-700">
            Any direct or indirect damages
          </li>
          <li className="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-gray-700">
            Losses arising from the use of this website
          </li>
        </ul>
      </>
    ),
  },
  {
    number: '07',
    id: 'privacy',
    title: 'Privacy',
    icon: ShieldCheck,
    tone: 'bg-white',
    content: (
      <p className="text-gray-600 leading-relaxed">
        Your use of this website is also governed by our{' '}
        <Link
          href="/privacy-policy"
          className="font-semibold text-red-600 hover:text-red-700"
        >
          Privacy Policy
        </Link>
        .
      </p>
    ),
  },
  {
    number: '08',
    id: 'modifications',
    title: 'Modifications',
    icon: FileText,
    tone: 'bg-gray-50',
    content: (
      <p className="text-gray-600 leading-relaxed">
        We reserve the right to update or modify these Terms & Conditions at
        any time without prior notice.
      </p>
    ),
  },
  {
    number: '09',
    id: 'governing-law',
    title: 'Governing Law',
    icon: Gavel,
    tone: 'bg-white',
    content: (
      <p className="text-gray-600 leading-relaxed">
        These terms shall be governed by and interpreted in accordance with the
        laws of India.
      </p>
    ),
  },
  {
    number: '10',
    id: 'contact-information',
    title: 'Contact Information',
    icon: Mail,
    tone: 'bg-gray-50',
    content: (
      <div className="rounded border border-red-200 bg-red-50 px-5 py-5">
        <p className="mb-2 text-sm font-semibold text-gray-900">
          For any questions regarding these Terms & Conditions, please contact
          us:
        </p>
        <a
          href="mailto:info@theinfluencechronicle.com"
          className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700"
        >
          <Mail size={16} />
          info@theinfluencechronicle.com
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

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(185,28,28,0.28),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_30%)]" />
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.35em] text-red-400">
                Legal Information
              </p>
              <h1
                className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Terms & Conditions
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
                Welcome to The Influence Chronicle. By accessing and using this
                website, you agree to comply with the following terms and
                conditions.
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

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Last Updated
                </p>
                <p className="mt-3 text-2xl font-bold text-white">March 30, 2026</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Governing Law
                </p>
                <p className="mt-3 text-2xl font-bold text-white">India</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Contact
                </p>
                <a
                  href="mailto:info@theinfluencechronicle.com"
                  className="mt-3 inline-block text-sm font-semibold text-white hover:text-red-300"
                >
                  info@theinfluencechronicle.com
                </a>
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
                  These Terms & Conditions explain the rules, rights, and
                  responsibilities that apply when you use this website.
                </p>
                <p className="mt-4">
                  By continuing to access or browse the platform, you
                  acknowledge these terms and agree to use the website lawfully
                  and responsibly.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl bg-[#f6f3ee] p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-600">
                    Core Principles
                  </p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Responsible Use
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Access to the site comes with an expectation of lawful
                        and respectful use.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Protected Content
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Articles, images, and visual assets remain protected by
                        copyright unless otherwise stated.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Independent Judgment
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Readers should evaluate and verify information
                        independently when appropriate.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl bg-[#161616] p-6 text-white shadow-[0_24px_80px_rgba(17,17,17,0.12)]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-red-400">
                    Related Policies
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-gray-300">
                    These terms work together with the site&apos;s privacy and editorial
                    standards.
                  </p>
                  <div className="mt-5 space-y-3">
                    <Link
                      href="/privacy-policy"
                      className="block rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                    >
                      Privacy Policy
                    </Link>
                    <Link
                      href="/editorial-policy"
                      className="block rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                    >
                      Editorial Policy
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <SectionLabel>Terms & Conditions Details</SectionLabel>
            <div className="space-y-6">
              {POLICY_SECTIONS.map(
                ({ number, id, title, icon: Icon, tone, content }) => (
                  <section
                    key={number}
                    id={id}
                    className={`rounded-3xl border border-gray-200 p-7 shadow-[0_24px_80px_rgba(17,17,17,0.05)] md:p-8 ${tone}`}
                  >
                    <div className="mb-6 flex items-center gap-4 border-b border-black/5 pb-6">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#111111] text-white shadow-lg shadow-black/10">
                        <Icon size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-600">
                          Section {number}
                        </p>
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
                )
              )}
            </div>
          </section>

          <section className="mt-10 overflow-hidden rounded-[2rem] bg-[#111111] shadow-[0_30px_90px_rgba(17,17,17,0.18)]">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="border-b border-white/10 px-8 py-10 lg:border-b-0 lg:border-r">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Questions About These Terms
                </p>
                <h2
                  className="mt-4 text-3xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Need clarification on website use or legal terms?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400">
                  Contact our team if you have questions about these Terms &
                  Conditions or how they apply to your use of the website.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="mailto:info@theinfluencechronicle.com"
                    className="rounded-full bg-red-600 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-red-700"
                  >
                    Email Us
                  </a>
                  <Link
                    href="/privacy-policy"
                    className="rounded-full border border-white/20 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-white hover:text-[#111111]"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>

              <div className="bg-[linear-gradient(135deg,rgba(185,28,28,0.18),rgba(255,255,255,0.02))] px-8 py-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Practical Reminder
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-300">
                  <p>
                    Using this website means accepting these terms as they
                    appear on this page.
                  </p>
                  <p>
                    If you submit material, access linked sites, or rely on
                    content published here, these conditions define the basic
                    legal framework for that use.
                  </p>
                  <p>
                    We recommend reviewing this page periodically for any
                    updates.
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
