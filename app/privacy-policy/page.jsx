import Link from 'next/link';
import {
  Cookie,
  Database,
  ExternalLink,
  Mail,
  ShieldCheck,
} from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | The Influence Chronicle',
  description:
    'Read the Privacy Policy for The Influence Chronicle to understand how personal information is collected, used, and protected.',
};

const HIGHLIGHTS = [
  'Transparent data use',
  'Reasonable protection measures',
  'Direct contact for privacy requests',
];

const POLICY_SECTIONS = [
  {
    number: '01',
    title: 'Information We Collect',
    icon: Database,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          We may collect the following types of information when you use The
          Influence Chronicle:
        </p>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded border border-gray-200 bg-gray-50 p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              Personal Information
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>Name</li>
              <li>Email address</li>
              <li>Contact details when voluntarily submitted via forms</li>
            </ul>
          </div>
          <div className="rounded border border-gray-200 bg-white p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              Non-Personal Information
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>Browser type</li>
              <li>IP address</li>
              <li>Device information</li>
              <li>Pages visited and time spent on the website</li>
            </ul>
          </div>
        </div>
      </>
    ),
  },
  {
    number: '02',
    title: 'How We Use Your Information',
    icon: ShieldCheck,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          We use the information we collect to support the operation and
          improvement of the website.
        </p>
        <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            'Improve website performance and user experience',
            'Respond to inquiries and communications',
            'Send newsletters or updates if you subscribe',
            'Analyze traffic and usage patterns',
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
    number: '03',
    title: 'Cookies',
    icon: Cookie,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          Our website may use cookies to make your experience smoother and to
          better understand how the site is used.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Enhance user experience</li>
          <li>Track website performance</li>
          <li>Store user preferences</li>
        </ul>
        <p className="mt-5 text-sm text-gray-600 leading-relaxed">
          You can choose to disable cookies through your browser settings.
        </p>
      </>
    ),
  },
  {
    number: '04',
    title: 'Third-Party Services',
    icon: ExternalLink,
    tone: 'bg-gray-50',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          We may use third-party services to help operate, measure, and support
          the website.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Analytics tools such as Google Analytics</li>
          <li>Advertising partners</li>
        </ul>
        <p className="mt-5 text-sm text-gray-600 leading-relaxed">
          These services may collect information in accordance with their own
          privacy policies.
        </p>
      </>
    ),
  },
  {
    number: '05',
    title: 'Data Protection',
    icon: ShieldCheck,
    tone: 'bg-white',
    content: (
      <p className="text-gray-600 leading-relaxed">
        We take reasonable measures to protect your personal information from
        unauthorized access, misuse, or disclosure.
      </p>
    ),
  },
  {
    number: '06',
    title: 'Links to External Websites',
    icon: ExternalLink,
    tone: 'bg-gray-50',
    content: (
      <p className="text-gray-600 leading-relaxed">
        Our website may contain links to external websites. We are not
        responsible for the privacy practices or content of those websites.
      </p>
    ),
  },
  {
    number: '07',
    title: 'Your Rights',
    icon: Mail,
    tone: 'bg-white',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed">
          You have the right to request access to the personal data we hold
          about you and to ask for changes to how it is handled.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-gray-700">
          <li>Request access to your personal data</li>
          <li>Request correction or deletion of your data</li>
          <li>Opt out of communications</li>
        </ul>
        <p className="mt-5 text-sm text-gray-600 leading-relaxed">
          To exercise these rights, contact us at{' '}
          <a
            href="mailto:info@theinfluencechronicle.com"
            className="font-semibold text-red-600 hover:text-red-700"
          >
            info@theinfluencechronicle.com
          </a>
          .
        </p>
      </>
    ),
  },
  {
    number: '08',
    title: 'Changes to This Policy',
    icon: ShieldCheck,
    tone: 'bg-gray-50',
    content: (
      <p className="text-gray-600 leading-relaxed">
        We may update this Privacy Policy from time to time. Any changes will
        be posted on this page with an updated date.
      </p>
    ),
  },
  {
    number: '09',
    title: 'Contact Us',
    icon: Mail,
    tone: 'bg-white',
    content: (
      <div className="rounded border border-red-200 bg-red-50 px-5 py-5">
        <p className="mb-2 text-sm font-semibold text-gray-900">
          If you have any questions about this Privacy Policy, please contact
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

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
                At The Influence Chronicle, we are committed to protecting your
                privacy and ensuring transparency in how your information is
                collected and used.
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
                  Privacy Contact
                </p>
                <a
                  href="mailto:info@theinfluencechronicle.com"
                  className="mt-3 inline-block text-sm font-semibold text-white hover:text-red-300"
                >
                  info@theinfluencechronicle.com
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-400">
                  Scope
                </p>
                <p className="mt-3 text-2xl font-bold text-white">Website Data</p>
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
                  This Privacy Policy outlines how we handle your personal data
                  when you visit our website and explains the steps we take to
                  use that information responsibly.
                </p>
                <p className="mt-4">
                  By continuing to use this site, you acknowledge the practices
                  described below. We encourage you to review this page
                  periodically for updates.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl bg-[#f6f3ee] p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-600">
                    Privacy Commitments
                  </p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Clear Use of Information
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        We outline the categories of data we collect and the
                        reasons we use them.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Reasonable Safeguards
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        We take practical steps to reduce unauthorized access,
                        misuse, or disclosure.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Reader Control
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Readers can contact us directly about access,
                        corrections, deletion requests, and communication
                        preferences.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl bg-[#161616] p-6 text-white shadow-[0_24px_80px_rgba(17,17,17,0.12)]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-red-400">
                    Related Policies
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-gray-300">
                    Privacy practices sit alongside the site&apos;s terms and
                    editorial standards.
                  </p>
                  <div className="mt-5 space-y-3">
                    <Link
                      href="/terms"
                      className="block rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                    >
                      Terms & Conditions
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
            <SectionLabel>Privacy Policy Details</SectionLabel>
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
                  Need More Information
                </p>
                <h2
                  className="mt-4 text-3xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Questions about your data or our privacy practices?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400">
                  Reach out to our team and we will help with privacy-related
                  questions, corrections, or communication preferences.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="mailto:info@theinfluencechronicle.com"
                    className="rounded-full bg-red-600 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-red-700"
                  >
                    Email Us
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
                  Privacy Reminder
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-300">
                  <p>
                    This page explains what information may be collected and how
                    it may be used when you visit the website.
                  </p>
                  <p>
                    It also outlines your ability to contact us about access,
                    corrections, deletion requests, and communication choices.
                  </p>
                  <p>
                    We recommend checking this page periodically for updates.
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
