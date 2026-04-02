"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import FeaturedCategories from "./components/FeaturedCategories";

function getPostUrl(post) {
  return post?.slug ? `/post/${post.slug}` : `/post/${post?.id}`;
}

function authorUrl(author) {
  return author?.username
    ? `/author/${author.username}`
    : `/author/${author?.name}`;
}

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function trimText(text, max = 120) {
  if (!text) return "";
  return text.length > max ? text.slice(0, max).trim() + "…" : text;
}

/* ── Section header matching the image style ── */
function SectionHeader({ title, href }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <h2
        className="text-2xl font-bold text-gray-900 whitespace-nowrap"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 h-px bg-gray-300" />
    </div>
  );
}

export default function HomeClient({
  heroPost,
  centerPosts = [],
  rightPosts = [],
  categories = [],
  latest = [],
  headlines = [],
}) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  // Combine for "Latest News" strip
  const latestStrip = latest.length
    ? latest.slice(0, 5)
    : [...(centerPosts || []), ...(rightPosts || [])].slice(0, 5);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* ══════════════════════════════════════
            HERO — 60/40 split
        ══════════════════════════════════════ */}
        <section className="pt-6 pb-10 border-b border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* 🔥 LEFT HERO */}
            {heroPost && (
              <Link
                href={getPostUrl(heroPost)}
                className="lg:col-span-3 relative group overflow-hidden"
                style={{ minHeight: "460px" }}
              >
                <Image
                  src={heroPost.feature_image}
                  alt={heroPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition duration-700 ease-out"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                {/* CONTENT */}
                <div className="absolute bottom-0 p-8 text-white max-w-xl">
                  <span className="inline-block mb-4 px-3 py-1 bg-white/20 backdrop-blur-md text-[11px] font-bold uppercase tracking-widest rounded">
                    {heroPost.categories?.[0]?.name}
                  </span>

                  <h1 className="text-3xl lg:text-3xl font-bold leading-tight mb-4 font-serif">
                    {heroPost.title}
                  </h1>

                  <p className="text-gray-300 text-sm mb-4">
                    {trimText(heroPost.meta_description, 120)}
                  </p>

                  <div className="text-xs text-gray-400 flex gap-2 items-center">
                    <span>By {heroPost.author?.name}</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full" />
                    <span>{formatDate(heroPost.publish_date)}</span>
                  </div>
                </div>
              </Link>
            )}

            {/* 🔥 RIGHT SIDE */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {centerPosts.slice(0, 2).map((post, idx) => (
                <Link
                  key={post.id || idx}
                  href={getPostUrl(post)}
                  className="relative group overflow-hidden"
                  style={{ minHeight: "220px" }}
                >
                  <Image
                    src={post.feature_image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-105 transition duration-700"
                  />

                  {/* overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                  <div className="absolute bottom-0 p-5 text-white">
                    <span className="inline-block mb-2 px-2 py-1 bg-white/20 backdrop-blur text-[10px] font-semibold uppercase rounded">
                      {post.categories?.[0]?.name}
                    </span>

                    <h3 className="text-lg font-bold leading-snug mb-2 font-serif">
                      {post.title}
                    </h3>

                    {/* CTA */}
                    <span className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1 text-gray-300 group-hover:text-white">
                      Read More →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            LATEST NEWS — 5-column strip
        ══════════════════════════════════════ */}
        {latestStrip.length > 0 && (
          <section className="py-10 border-b border-gray-200">
            <SectionHeader title="Latest News" href="/latest" />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {latestStrip.map((post, idx) => (
                <article key={post.id || idx} className="group">
                  <Link href={getPostUrl(post)}>
                    <div
                      className="relative w-full overflow-hidden mb-3"
                      style={{ height: "130px" }}
                    >
                      {post.feature_image ? (
                        <Image
                          src={post.feature_image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="20vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-100" />
                      )}
                    </div>
                    <h3
                      className="text-[14px] font-bold text-gray-900 leading-snug mb-2 group-hover:text-gray-600 transition-colors line-clamp-2"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {post.title}
                    </h3>
                  </Link>
                  {post.categories?.[0] && (
                    <Link
                      href={`/category/${post.categories[0].slug}`}
                      className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-0.5 hover:text-gray-900 transition-colors"
                    >
                      {post.categories[0].name} More <ChevronRight size={11} />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ══════════════════════════════════════
         CATEGORIES — politics / economics / technology
        ══════════════════════════════════════ */}
        <FeaturedCategories />
        {/* ══════════════════════════════════════
            INFLUENCE SPOTLIGHT — 3-col (rightPosts)
        ══════════════════════════════════════ */}
        {rightPosts.length > 0 && (
          <section className="py-10 border-b border-gray-200">
            <SectionHeader title="Influence Spotlight" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {rightPosts.slice(0, 3).map((post, idx) => (
                <article key={post.id || idx} className="group">
                  <Link href={getPostUrl(post)}>
                    <div
                      className="relative w-full overflow-hidden mb-4"
                      style={{ height: "200px" }}
                    >
                      {post.feature_image ? (
                        <Image
                          src={post.feature_image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="33vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-100" />
                      )}
                    </div>
                    <h3
                      className="text-[17px] font-bold text-gray-900 leading-snug mb-2 group-hover:text-gray-600 transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {post.title}
                    </h3>
                  </Link>
                  <Link
                    href={getPostUrl(post)}
                    className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-0.5 hover:text-gray-900 transition-colors"
                  >
                    Read More <ChevronRight size={12} />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
        {/* ══════════════════════════════════════
            EXPERT OPINIONS — 3-col author cards
        ══════════════════════════════════════ */}
        {(() => {
          const expertPosts = [...latest, ...centerPosts]
            .filter((p) => p?.author?.name)
            .slice(0, 3);

          if (!expertPosts.length) return null;

          return (
            <section className="py-10 border-b border-gray-200">
              <SectionHeader title="Expert Opinions" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {expertPosts.map((post, idx) => (
                  <Link
                    key={post.id || idx}
                    href={getPostUrl(post)}
                    className="flex items-start gap-4 p-4 border border-gray-100 rounded hover:border-gray-300 hover:shadow-sm transition-all duration-150 group"
                  >
                    {/* avatar */}
                    <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                      {post.author?.avatar ? (
                        <Image
                          src={post.author.avatar}
                          alt={post.author.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold text-lg">
                          {post.author.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-[14px] font-bold text-gray-900 mb-1">
                        {post.author.name}
                      </h4>
                      <p className="text-xs text-gray-600 italic leading-snug line-clamp-2">
                        &quot;
                        {trimText(post.meta_description ?? post.title, 80)}
                        &quot;
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })()}
      </div>
    </div>
  );
}
