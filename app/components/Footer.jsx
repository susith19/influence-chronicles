// components/Footer.jsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

function buildImageUrl(img) {
  if (!img) return '';
  if (/^(https?:)?\/\//i.test(img)) return img;
  const BASE = API_BASE_URL.replace(/\/+$/, '');
  const clean = img.replace(/^\/+/, '');
  if (clean.startsWith('uploads/')) return `${BASE}/${clean}`;
  return `${BASE}/uploads/${clean}`;
}

const FOOTER_LINKS = [
  { label: 'About Us',             href: '/about'            },
  { label: 'Editorial Policy',     href: '/editorial-policy' },
  { label: 'Our Team',             href: '/our-team'         },
  { label: 'Privacy Policy',       href: '/privacy-policy'   },
  { label: 'Terms & Conditions',   href: '/terms'            },
  { label: 'Fact-Checking Policy', href: '/fact-checking'    },
  { label: 'Write for Us',         href: '/write-for-us'     },
];

export default function Footer({ seo }) {
  const [email, setEmail]         = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [menuItems, setMenuItems] = useState([]);

  // optional: fetch footer menu from API
  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const res  = await fetch(`${API_BASE_URL}/api/menu/name/footer`);
        const json = await res.json();
        if (json?.success && Array.isArray(json?.data?.items)) {
          setMenuItems(
            json.data.items
              .filter((i) => !i.del_flag)
              .sort((a, b) => (a.ordering ?? 0) - (b.ordering ?? 0))
          );
        }
      } catch {
      }
    };
    fetchFooter();
  }, []);

  const links = menuItems.length
    ? menuItems.flatMap((item) =>
        item.children?.length
          ? item.children
          : [item]
      )
    : FOOTER_LINKS;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="w-full">

      {/* ══════════════════════════════════════
          NEWSLETTER STRIP
      ══════════════════════════════════════ */}
      <div className="bg-white border-t border-gray-200 py-10">
        <div className="max-w-xl mx-auto px-6 text-center">

          {/* heading with horizontal rules */}
          <div className="flex items-center gap-4 mb-3 justify-center">
            <div className="flex-1 h-px bg-gray-300 max-w-[80px]" />
            <h3
              className="text-xl font-bold text-gray-900 whitespace-nowrap"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Subscribe to Our{' '}
              <span className="text-red-600 italic">Newsletter</span>
            </h3>
            <div className="flex-1 h-px bg-gray-300 max-w-[80px]" />
          </div>

          <p className="text-sm text-gray-500 italic mb-6">
            Stay informed with our latest insights and analysis
          </p>

          {subscribed ? (
            <p className="text-green-600 font-semibold text-sm">
              ✓ You&apos;re subscribed! Thank you.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex items-stretch max-w-sm mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required
                className="flex-1 px-4 py-2.5 text-sm border border-gray-300 border-r-0 outline-none focus:border-gray-500 transition-colors rounded-l"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-red-600 text-white text-sm font-bold uppercase tracking-wider hover:bg-red-700 transition-colors rounded-r whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════
          DARK BOTTOM BAR — links + socials
      ══════════════════════════════════════ */}
      <div className="bg-[#1a1a1a] py-5">
        <div className="max-w-7xl mx-auto px-6">

          {/* NAV LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-x-0 gap-y-2 mb-4">
            {links.map((link, idx) => (
              <span key={link.href || link.url || idx} className="flex items-center">
                <Link
                  href={link.href || link.url}
                  className="text-[12px] text-gray-400 hover:text-white transition-colors px-3 whitespace-nowrap"
                >
                  {link.label || link.title}
                </Link>
                {idx < links.length - 1 && (
                  <span className="text-gray-600 text-xs">|</span>
                )}
              </span>
            ))}
          </div>

          {/* DIVIDER */}
          <div className="border-t border-gray-700 mb-4" />

          {/* SOCIAL ICONS + COPYRIGHT */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-[11px] text-gray-500 order-2 md:order-1">
              © {new Date().getFullYear()}{' '}
              {seo?.site_title || 'The Influence Chronicle'}. All rights reserved.
            </p>

            <div className="flex items-center gap-3 order-1 md:order-2">
              {[
                { icon: Facebook,  href: seo?.social_facebook  || 'https://facebook.com'  },
                { icon: Twitter,   href: seo?.social_twitter   || 'https://twitter.com'   },
                { icon: Linkedin,  href: seo?.social_linkedin  || 'https://linkedin.com'  },
                { icon: Youtube,   href: seo?.social_youtube   || 'https://youtube.com'   },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-500 flex items-center justify-center transition-colors"
                >
                  <Icon size={14} className="text-gray-300" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}