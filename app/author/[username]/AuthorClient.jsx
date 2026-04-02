"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare, FaLinkedin, FaInstagram } from "react-icons/fa";

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getPostUrl(post) {
  return post?.slug ? `/post/${post.slug}` : `/post/${post?.id}`;
}

export default function AuthorClient({ username, data }) {
  const [visibleCount, setVisibleCount] = useState(9);
  const [bioExpanded, setBioExpanded] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(false);

  if (!data?.author) {
    return (
      <div className="min-h-screen bg-white">
        <div className="bg-[#111111] py-16 px-6 text-center">
          <h1
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Author Not Found
          </h1>
        </div>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <div className="flex flex-col items-center justify-center text-center py-10">
            <div className="text-4xl mb-3">⚠️</div>
            <p className="text-sm text-gray-600 font-medium">
              Author not found
            </p>
            <p className="text-xs text-gray-500 mt-1">
              This profile may have been removed or never existed.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 px-6 py-3 bg-[#111111]
                       text-white text-[11px] font-bold uppercase tracking-widest
                       rounded hover:bg-gray-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const { author, posts = [] } = data;
  const authorName = author.name || username;

  const bioText = author.bio || author.profile?.bio || "";
  const isBioLong = bioText.length > 220;
  const displayBio = bioExpanded ? bioText : bioText.slice(0, 220);

  const aboutText = author.profile?.about || "";
  const isAboutLong = aboutText.length > 300;
  const displayAbout = aboutExpanded ? aboutText : aboutText.slice(0, 300);

  const socialLinks = author.profile
    ? [
        { icon: FaXTwitter, label: "Twitter", href: author.profile.twitter },
        { icon: FaLinkedin, label: "LinkedIn", href: author.profile.linkedin },
        {
          icon: FaFacebookSquare,
          label: "Facebook",
          href: author.profile.facebook,
        },
        {
          icon: FaInstagram,
          label: "Instagram",
          href: author.profile.instagram,
        },
      ].filter((l) => l.href && l.href !== "#")
    : [];

  return (
    <div className="bg-white min-h-screen">
      {/* ══════════════════════════════════
          DARK HERO — author profile
      ══════════════════════════════════ */}
      <div className="bg-[#111110]">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* avatar */}
            <div
              className="relative w-28 h-28 md:w-32 md:h-32 rounded-full
                            overflow-hidden flex-shrink-0 bg-gray-700 ring-4
                            ring-gray-700"
            >
              {author.avatar ? (
                <Image
                  src={author.avatar}
                  alt={authorName}
                  fill
                  className="object-cover"
                  sizes="128px"
                  priority
                />
              ) : (
                <div
                  className="w-full h-full bg-red-600 flex items-center
                                justify-center text-white font-bold text-4xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {authorName.charAt(0)}
                </div>
              )}
            </div>

            {/* info */}
            <div className="flex-1 min-w-0">
              <p
                className="text-red-500 text-[11px] font-bold uppercase
                             tracking-widest mb-2"
              >
                Author
              </p>
              <h1
                className="text-3xl md:text-4xl font-bold text-white
                           leading-tight mb-1"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {authorName}
              </h1>

              {author.title && (
                <p className="text-gray-400 text-sm mb-3">{author.title}</p>
              )}

              {/* bio */}
              {bioText && (
                <div className="mb-4 max-w-2xl">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {displayBio}
                    {isBioLong && !bioExpanded && "…"}
                  </p>
                  {isBioLong && (
                    <button
                      onClick={() => setBioExpanded(!bioExpanded)}
                      className="mt-2 text-red-400 text-xs font-bold uppercase
                                 tracking-widest hover:text-red-300 transition-colors"
                    >
                      {bioExpanded ? "Show Less" : "Read More"}
                    </button>
                  )}
                </div>
              )}

              {/* stats + social */}
              <div className="flex flex-wrap items-center gap-4">
                {typeof author.post_count === "number" && (
                  <span className="text-xs text-gray-400">
                    <span className="text-white font-bold text-sm">
                      {author.post_count}
                    </span>{" "}
                    Articles
                  </span>
                )}
                {author.location && (
                  <span className="text-xs text-gray-400">
                    📍 {author.location}
                  </span>
                )}

                {socialLinks.length > 0 && (
                  <div className="flex items-center gap-2 ml-2">
                    {socialLinks.map(({ icon: Icon, label, href }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={label}
                        className="w-8 h-8 rounded-full bg-gray-700
                                   hover:bg-red-600 flex items-center
                                   justify-center text-gray-300 hover:text-white
                                   transition-all duration-150"
                      >
                        <Icon size={14} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
        {/* ABOUT SECTION */}
        {aboutText && (
          <div className="border-b border-gray-100">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 bg-red-600 flex-shrink-0" />
              <h2
                className="text-xl font-bold text-gray-900"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                About
              </h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap max-w-3xl">
              {displayAbout}
              {isAboutLong && !aboutExpanded && "…"}
            </p>
            {isAboutLong && (
              <button
                onClick={() => setAboutExpanded(!aboutExpanded)}
                className="mt-3 inline-flex items-center gap-1 text-[11px]
                           font-bold text-gray-600 uppercase tracking-widest
                           hover:text-gray-900 transition-colors"
              >
                {aboutExpanded ? "Show Less" : "Read Full Bio"}
                <ChevronRight size={11} />
              </button>
            )}
          </div>
        )}

        {/* ARTICLES */}
        {posts.length > 0 ? (
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1 h-6 bg-red-600 flex-shrink-0" />
              <h2
                className="text-xl font-bold text-gray-900"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Articles by {authorName}
              </h2>
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">
                {posts.length} total
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts.slice(0, visibleCount).map((post, index) => (
                <article
                  key={post.id || post.postid || post.slug || `${authorName}-${index}`}
                  className="group"
                >
                  <Link href={getPostUrl(post)}>
                    <div
                      className="relative w-full overflow-hidden mb-4 rounded-sm"
                      style={{ height: "190px" }}
                    >
                      {post.feature_image ? (
                        <Image
                          src={post.feature_image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-[1.03]
                                     transition-transform duration-400"
                          sizes="33vw"
                        />
                      ) : (
                        <div
                          className="w-full h-full bg-gray-100 flex
                                        items-center justify-center"
                        >
                          <span
                            className="text-gray-300 text-xs uppercase
                                           tracking-widest"
                          >
                            No Image
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>

                  <p
                    className="text-[11px] text-red-600 font-bold uppercase
                                 tracking-widest mb-1"
                  >
                    {formatDate(post.publish_date)}
                  </p>

                  <Link href={getPostUrl(post)}>
                    <h3
                      className="text-[15px] font-bold text-gray-900 leading-snug
                                 mb-2 group-hover:text-gray-500 transition-colors
                                 line-clamp-3"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {post.title}
                    </h3>
                  </Link>

                  {post.meta_description && (
                    <p
                      className="text-xs text-gray-500 leading-relaxed
                                   line-clamp-2 mb-3"
                    >
                      {post.meta_description}
                    </p>
                  )}

                  <Link
                    href={getPostUrl(post)}
                    className="inline-flex items-center gap-0.5 text-[11px]
                               font-bold text-gray-600 uppercase tracking-widest
                               hover:text-gray-900 transition-colors"
                  >
                    Read More <ChevronRight size={11} />
                  </Link>
                </article>
              ))}
            </div>

            {visibleCount < posts.length && (
              <div className="text-center mt-10 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setVisibleCount((v) => v + 9)}
                  className="px-10 py-3 border-2 border-gray-900 text-gray-900
                             text-[11px] font-bold uppercase tracking-widest
                             hover:bg-gray-900 hover:text-white
                             transition-all duration-200"
                >
                  Load More Articles
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-gray-200 rounded">
            <p className="text-gray-400 text-sm">No articles published yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
