'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  } catch { return ''; }
}

function getPostUrl(post) {
  return post?.slug ? `/post/${post.slug}` : `/post/${post?.postid}`;
}

export default function TagClient({ tag_slug, data }) {
  const [visibleCount, setVisibleCount] = useState(9);

  if (!data?.tag) {
    return (
      <div className="min-h-screen bg-white">
        <div className="bg-[#111111] py-16 px-6 text-center">
          <h1
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Tag Not Found
          </h1>
        </div>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <p className="text-gray-500 mb-6">
            No articles found for this tag.
          </p>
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

  const { tag, posts = [] } = data;

  return (
    <div className="bg-white min-h-screen">

      {/* ══════════════════════════════════
          DARK HEADER
      ══════════════════════════════════ */}
      <div className="bg-[#111111] py-14 px-6 text-center">
        <p className="text-red-500 text-[11px] font-bold uppercase
                       tracking-widest mb-3">
          Tag
        </p>
        <h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {tag.name}
        </h1>
        <div className="w-16 h-px bg-red-600 mx-auto mb-4" />
        <p className="text-gray-400 text-sm italic">
          Discover all articles tagged with{' '}
          <span className="text-white font-semibold">"{tag.name}"</span>
        </p>
        <p className="text-gray-600 text-xs mt-3 uppercase tracking-widest">
          {posts.length} Article{posts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* ══════════════════════════════════
          ARTICLES GRID
      ══════════════════════════════════ */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        {posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts.slice(0, visibleCount).map((post) => (
                <article key={post.postid || post.id} className="group">

                  {/* image */}
                  <Link href={getPostUrl(post)}>
                    <div
                      className="relative w-full overflow-hidden mb-4 rounded-sm"
                      style={{ height: '200px' }}
                    >
                      {post.feature_image ? (
                        <Image
                          src={post.feature_image}
                          alt={post.feature_image_alt || post.title}
                          fill
                          className="object-cover group-hover:scale-[1.03]
                                     transition-transform duration-400"
                          sizes="33vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-100" />
                      )}
                    </div>
                  </Link>

                  {/* meta */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold text-red-600
                                      uppercase tracking-widest">
                      {tag.name}
                    </span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-[11px] text-gray-400">
                      {formatDate(post.created_at || post.publish_date)}
                    </span>
                  </div>

                  {/* title */}
                  <Link href={getPostUrl(post)}>
                    <h2
                      className="text-[15px] font-bold text-gray-900 leading-snug
                                 mb-2 group-hover:text-gray-500 transition-colors
                                 line-clamp-3"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {post.title}
                    </h2>
                  </Link>

                  {post.meta_description && (
                    <p className="text-xs text-gray-500 leading-relaxed
                                   line-clamp-2 mb-3">
                      {post.meta_description}
                    </p>
                  )}

                  {/* footer */}
                  <div className="flex items-center justify-between
                                  pt-3 border-t border-gray-100">
                    {post.author && (
                      <Link
                        href={`/author/${post.author?.username}`}
                        className="text-[11px] text-gray-500 hover:text-gray-900
                                   transition-colors font-medium"
                      >
                        {post.author?.name}
                      </Link>
                    )}
                    <Link
                      href={getPostUrl(post)}
                      className="inline-flex items-center gap-0.5 text-[11px]
                                 font-bold text-gray-600 uppercase tracking-widest
                                 hover:text-gray-900 transition-colors ml-auto"
                    >
                      Read <ChevronRight size={11} />
                    </Link>
                  </div>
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
          </>
        ) : (
          <div className="text-center py-16 border border-dashed
                          border-gray-200 rounded">
            <p className="text-gray-400 text-sm">
              No articles found for this tag.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}