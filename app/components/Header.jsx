"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";
import MobileSidebar from "./MobileSidebar";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

function shortenLabel(label, max = 30) {
  if (!label) return "";
  return label.length > max ? label.slice(0, max) + "…" : label;
}

const UTILITY_LINKS = [
  { label: "Reports", href: "/reports" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ seo }) {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    (async () => {
      setLoadingMenu(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/menu/name/main-menu`);
        const json = await res.json();
        if (json?.success && Array.isArray(json?.data?.items)) {
          setMenuItems(
            json.data.items
              .filter((i) => i.del_flag === undefined || i.del_flag === 0)
              .sort((a, b) => (a.ordering ?? 0) - (b.ordering ?? 0)),
          );
        }
      } catch (err) {
        console.error("Menu load failed", err);
      } finally {
        setLoadingMenu(false);
      }
    })();
  }, []);

  const MAX_PRIMARY = 10;
  const primaryItems = menuItems.slice(0, MAX_PRIMARY);
  const dropdownItems = menuItems.slice(MAX_PRIMARY);

  const isActive = (url) => pathname === url || pathname.startsWith(url + "/");

  /* ── nav item renderer ── */
  const renderMenuItem = (item, hasChildren = false) => {
    const label = shortenLabel(item.title);
    const active = isActive(item.url);

    const inner = (
      <span className="flex items-center gap-1">
        {label}
        {hasChildren && (
          <ChevronDown
            size={12}
            className="opacity-60 transition-transform duration-200 group-hover:rotate-180"
          />
        )}
      </span>
    );

    const cls = [
      "group relative flex items-center h-full px-3.5",
      "text-[13px] font-semibold tracking-wider uppercase whitespace-nowrap",
      "transition-colors duration-150",
      "border-b-[3px]",
      active
        ? "text-white border-white"
        : "text-gray-400 hover:text-white border-transparent",
    ].join(" ");

    if (item.type === "page" || item.type === "category")
      return (
        <Link href={item.url} className={cls}>
          {inner}
        </Link>
      );
    if (item.type === "custom_link")
      return (
        <a href={item.url} rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      );
    return <span className={cls}>{inner}</span>;
  };

  /* ── dropdown item style ── */
  const dropCls = (url) =>
    [
      "block px-4 py-2.5 text-[12px] font-semibold uppercase tracking-wider",
      "transition-colors duration-150",
      isActive(url)
        ? "text-white bg-gray-800"
        : "text-gray-400 hover:text-white hover:bg-gray-800/70",
    ].join(" ");

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-xl shadow-black/20" : ""}`}
    >
      {/* ══════════════════════════════════════════════
          ROW 1 — White bar: Advertise | Title | Subscribe
      ══════════════════════════════════════════════ */}
      <div className="w-full bg-white border-b border-gray-200">
        {/* DESKTOP */}
        <div className="hidden md:flex items-center justify-center max-w-7xl mx-auto px-6 py-5">
          <Link href="/" className="text-center group">
            <h1
              className="text-[42px] font-bold text-gray-900 leading-none
                 group-hover:text-gray-700 transition-colors duration-150"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {seo?.site_title || "The Chronicle"}
            </h1>
            {seo?.tagline && (
              <p className="text-[12px] text-gray-500 italic font-light mt-1.5 tracking-wide">
                {seo.tagline}
              </p>
           )}
          </Link>
        </div>

        {/* MOBILE */}
        <div className="md:hidden flex items-center h-16 px-4 relative">
          <button
            onClick={() => setOpenSidebar(true)}
            className="p-2 -ml-2 text-gray-600 hover:text-gray-900
                       hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 text-center"
          >
            <h1
              className="text-xl font-bold text-gray-900 leading-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {seo?.site_title || "The Chronicle"}
            </h1>
            {seo?.tagline && (
              <p className="text-[9px] text-gray-500 italic font-light leading-tight mt-0.5">
                {seo.tagline}
              </p>
            )}
          </Link>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/subscribe"
              className="text-[11px] font-semibold uppercase tracking-wider
                         px-3 py-1.5 bg-gray-900 text-white rounded
                         hover:bg-gray-700 transition-colors"
            >
              Subscribe
            </Link>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          ROW 2 — Dark nav bar (desktop)
      ══════════════════════════════════════════════ */}
      <div className="hidden md:block w-full bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 flex items-stretch h-[46px]">
          {/* PRIMARY NAV */}
          <nav className="flex-1 flex items-stretch">
            {loadingMenu ? (
              <div className="flex items-center gap-3">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className="h-2.5 w-16 bg-gray-700 rounded animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <ul className="flex items-stretch">
                {primaryItems.map((item) => {
                  const hasChildren =
                    Array.isArray(item.children) && item.children.length > 0;

                  return (
                    <li
                      key={item.id}
                      className="relative group flex items-stretch"
                    >
                      {renderMenuItem(item, hasChildren)}

                      {hasChildren && (
                        <div
                          className="
                          absolute left-0 top-full z-50 min-w-[210px]
                          bg-[#111111] border border-gray-800 shadow-2xl shadow-black/60
                          opacity-0 invisible translate-y-1
                          group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                          transition-all duration-200 ease-out py-1
                        "
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.id}
                              href={child.url}
                              className={dropCls(child.url)}
                            >
                              {shortenLabel(child.title, 32)}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}

                {/* MORE */}
                {dropdownItems.length > 0 && (
                  <li
                    className="relative flex items-stretch"
                    onMouseEnter={() => setMoreOpen(true)}
                    onMouseLeave={() => setMoreOpen(false)}
                  >
                    <button
                      className={[
                        "flex items-center gap-1 px-3.5 h-full",
                        "text-[13px] font-semibold tracking-wider uppercase whitespace-nowrap",
                        "transition-colors duration-150 border-b-[3px]",
                        moreOpen
                          ? "text-white border-white"
                          : "text-gray-400 hover:text-white border-transparent",
                      ].join(" ")}
                    >
                      More
                      <ChevronDown
                        size={12}
                        className={`opacity-60 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <div
                      className={`
                      absolute left-0 top-full z-50 min-w-[210px]
                      bg-[#111111] border border-gray-800 shadow-2xl shadow-black/60
                      py-1 transition-all duration-200 ease-out
                      ${
                        moreOpen
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible translate-y-1"
                      }
                    `}
                    >
                      {dropdownItems.map((item) => (
                        <Link
                          key={item.id}
                          href={item.url}
                          className={dropCls(item.url)}
                        >
                          {shortenLabel(item.title, 32)}
                        </Link>
                      ))}
                    </div>
                  </li>
                )}
              </ul>
            )}
          </nav>

          {/* RIGHT UTILITY LINKS */}
          <div className="flex items-stretch border-l border-gray-700">
            {UTILITY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "flex items-center h-full px-4",
                  "text-[13px] font-semibold tracking-wider uppercase whitespace-nowrap",
                  "transition-colors duration-150 border-b-[3px]",
                  isActive(link.href)
                    ? "text-white border-white"
                    : "text-gray-400 hover:text-white border-transparent",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          ROW 2 — Dark nav bar (mobile — scrollable)
      ══════════════════════════════════════════════ */}
      <div className="md:hidden w-full bg-[#111111] overflow-x-auto scrollbar-hide">
        <div className="flex items-stretch h-10 w-max min-w-full">
          {/* menu items */}
          {!loadingMenu &&
            menuItems.map((item) => (
              <Link
                key={item.id}
                href={item.url}
                className={[
                  "flex items-center px-3.5 h-full",
                  "text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap",
                  "transition-colors duration-150 border-b-2",
                  isActive(item.url)
                    ? "text-white border-white"
                    : "text-gray-400 hover:text-white border-transparent",
                ].join(" ")}
              >
                {shortenLabel(item.title, 16)}
              </Link>
            ))}

          {/* utility links */}
          <div className="flex items-stretch border-l border-gray-700 ml-auto">
            {UTILITY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "flex items-center px-3 h-full",
                  "text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap",
                  "transition-colors duration-150 border-b-2",
                  isActive(link.href)
                    ? "text-white border-white"
                    : "text-gray-400 hover:text-white border-transparent",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <MobileSidebar
        open={openSidebar}
        onClose={() => setOpenSidebar(false)}
        menuItems={menuItems}
        seo={seo}
      />
    </header>
  );
}
