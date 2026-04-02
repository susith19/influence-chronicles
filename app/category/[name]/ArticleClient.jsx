// app/category/[name]/ArticleClient.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

function toTitle(str = '') {
  return str.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getPostUrl(post) {
  return post?.slug ? `/post/${post.slug}` : `/post/${post?.id}`;
}

function NoData({ message = 'No data found' }) {
  return (
    <div className="flex items-center justify-center py-24">
      <p className="text-gray-400 text-xs tracking-widest uppercase">
        {message}
      </p>
    </div>
  );
}

export default function ArticleClient({ name, data }) {
  const [visibleCount, setVisibleCount] = useState(9);

  if (!data) {
    return (
      <div className="min-h-screen bg-white">
        <div className="bg-[#111111] py-16 px-6 text-center">
          <h1
            className="text-4xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {toTitle(name)}
          </h1>
        </div>
        <NoData message="Category not found. Please check the URL and try again." />
      </div>
    );
  }

  const posts        = Array.isArray(data.posts) ? data.posts : [];
  const heroPost     = posts[0] || null;
  const gridPosts    = posts.slice(1);
  const latestStories = Array.isArray(data.latestStories)
    ? data.latestStories
    : [];
  const catName = data.category?.name || toTitle(name);

  return (
    <div className="bg-white min-h-screen">

      {/* ══════════════════════════════════
          HERO BANNER — dark like About/Contact
      ══════════════════════════════════ */}
      <div className="bg-[#111111] py-14 px-6 text-center">
        <p className="text-red-500 text-[11px] font-bold uppercase tracking-widest mb-3">
          Category
        </p>
        <h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {catName}
        </h1>
        <div className="w-16 h-px bg-red-600 mx-auto mb-5" />
        {data.category?.description && (
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed italic">
            {data.category.description}
          </p>
        )}
        <p className="text-gray-600 text-xs mt-4 uppercase tracking-widest">
          {posts.length} Article{posts.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

          {/* ════════════════════════════
              LEFT — articles
          ════════════════════════════ */}
          <div className="lg:col-span-3 space-y-12">

            {/* HERO POST */}
            {heroPost && (
              <article className="group">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pb-10 border-b border-gray-200">

                  {/* image */}
                  <Link
                    href={getPostUrl(heroPost)}
                    className="block relative overflow-hidden order-last md:order-first"
                    style={{ height: '280px' }}
                  >
                    {heroPost.feature_image ? (
                      <Image
                        src={heroPost.feature_image}
                        alt={heroPost.title}
                        fill
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        priority
                        sizes="50vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100" />
                    )}
                    {/* category badge on image */}
                    <div className="absolute top-0 left-0 right-0 bg-gray-900/90 py-2 px-4">
                      <p className="text-white text-[11px] font-bold uppercase tracking-widest text-center">
                        {catName}
                      </p>
                    </div>
                  </Link>

                  {/* text */}
                  <div>
                    <Link href={getPostUrl(heroPost)}>
                      <h2
                        className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-4 hover:text-gray-600 transition-colors"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {heroPost.title}
                      </h2>
                    </Link>

                    {heroPost.meta_description && (
                      <p className="text-gray-500 text-sm leading-relaxed mb-5">
                        {heroPost.meta_description}
                      </p>
                    )}

                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-5 border-t border-b border-gray-100 py-3">
                      {heroPost.author && (
                        <Link
                          href={`/author/${heroPost.author.username}`}
                          className="font-semibold text-gray-700 hover:text-gray-900 transition-colors"
                        >
                          {heroPost.author.name}
                        </Link>
                      )}
                      {heroPost.author && heroPost.publish_date && (
                        <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
                      )}
                      <span>{formatDate(heroPost.publish_date)}</span>
                    </div>

                    <Link
                      href={getPostUrl(heroPost)}
                      className="inline-flex items-center gap-1.5 px-6 py-2.5
                                 bg-[#111111] text-white text-[11px] font-bold
                                 uppercase tracking-widest rounded
                                 hover:bg-gray-700 transition-colors"
                    >
                      Read Article <ChevronRight size={12} />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* GRID POSTS */}
            {gridPosts.length > 0 ? (
              <>
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-1 h-6 bg-red-600 flex-shrink-0" />
                    <h2
                      className="text-xl font-bold text-gray-900"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      More Stories
                    </h2>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {gridPosts.slice(0, visibleCount).map((post) => (
                      <article key={post.id} className="group">

                        {/* image */}
                        <Link
                          href={getPostUrl(post)}
                          className="block relative overflow-hidden mb-4"
                          style={{ height: '190px' }}
                        >
                          {post.feature_image ? (
                            <Image
                              src={post.feature_image}
                              alt={post.title}
                              fill
                              className="object-cover group-hover:scale-[1.03] transition-transform duration-400"
                              sizes="33vw"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-100" />
                          )}
                        </Link>

                        {/* meta */}
                        <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-2 uppercase tracking-wider">
                          <span className="font-semibold text-red-600">
                            {catName}
                          </span>
                          {heroPost?.publish_date && (
                            <>
                              <span>·</span>
                              <span>{formatDate(post.publish_date)}</span>
                            </>
                          )}
                        </div>

                        {/* title */}
                        <Link href={getPostUrl(post)}>
                          <h3
                            className="text-[15px] font-bold text-gray-900 leading-snug mb-2
                                       group-hover:text-gray-500 transition-colors line-clamp-3"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          >
                            {post.title}
                          </h3>
                        </Link>

                        {post.meta_description && (
                          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-3">
                            {post.meta_description}
                          </p>
                        )}

                        <Link
                          href={getPostUrl(post)}
                          className="inline-flex items-center gap-0.5 text-[11px] font-bold
                                     text-gray-600 uppercase tracking-widest
                                     hover:text-gray-900 transition-colors"
                        >
                          Read More <ChevronRight size={11} />
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>

                {/* LOAD MORE */}
                {visibleCount < gridPosts.length && (
                  <div className="text-center pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setVisibleCount((v) => v + 9)}
                      className="px-10 py-3 border-2 border-gray-900 text-gray-900
                                 text-[11px] font-bold uppercase tracking-widest
                                 hover:bg-gray-900 hover:text-white transition-all duration-200"
                    >
                      Load More Articles
                    </button>
                  </div>
                )}
              </>
            ) : (
              !heroPost && <NoData message="No articles in this category yet." />
            )}
          </div>

          {/* ════════════════════════════
              SIDEBAR — Latest Stories
          ════════════════════════════ */}
          <aside className="lg:col-span-1">
            <div className="sticky top-40 space-y-8">

              {/* Latest Stories */}
              {latestStories.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-5 pb-3 border-b-2 border-gray-900">
                    <div className="w-1 h-5 bg-red-600 flex-shrink-0" />
                    <h3
                      className="text-base font-bold text-gray-900 uppercase tracking-wide"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Latest Stories
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {latestStories.slice(0, 8).map((story) => (
                      <Link
                        key={story.id}
                        href={getPostUrl(story)}
                        className="group flex gap-3 pb-4 border-b border-gray-100 last:border-0"
                      >
                        {/* thumbnail */}
                        {story.feature_image && (
                          <div className="relative w-16 h-14 flex-shrink-0 overflow-hidden">
                            <Image
                              src={story.feature_image}
                              alt={story.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              sizes="64px"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4
                            className="text-[13px] font-bold text-gray-900 leading-snug
                                       group-hover:text-gray-500 transition-colors line-clamp-2 mb-1"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          >
                            {story.title}
                          </h4>
                          <p className="text-[11px] text-gray-400">
                            {formatDate(story.publish_date)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}


            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}