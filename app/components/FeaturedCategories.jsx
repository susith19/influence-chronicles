'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const FEATURED_CATEGORIES = ['politics', 'economics', 'technology'];
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

function resolveImg(img) {
  if (!img) return '';
  if (/^(https?:)?\/\//i.test(img)) return img;
  const BASE = API_BASE_URL.replace(/\/+$/, '');
  if (img.startsWith('/uploads')) return `${BASE}${img}`;
  return `${BASE}/uploads/static/${img}`;
}

function getPostUrl(post) {
  return post?.slug ? `/post/${post.slug}` : `/post/${post?.id}`;
}

export default function FeaturedCategories() {
  const [cats, setCats] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      const results = await Promise.all(
        FEATURED_CATEGORIES.map(async (slug) => {
          try {
            const res = await fetch(
              `${API_BASE_URL}/api/articles/standard/${slug}`
            );
            if (!res.ok) return null;
            const json = await res.json();
            const data = json?.data || json;
            const posts = (data?.posts || []).map((p) => ({
              ...p,
              feature_image: resolveImg(p.feature_image),
            }));
            if (!posts.length) return null;
            return {
              slug,
              name: data?.category?.name || slug,
              posts,
            };
          } catch {
            return null;
          }
        })
      );
      setCats(results.filter(Boolean));
    };

    fetchAll();
  }, []);

  if (!cats.length) return null;

  return (
    <section className="py-10 border-b border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cats.map((cat) => {
          const main = cat.posts[0];
          return (
            <div key={cat.slug} className="group">

              {/* dark category header */}
              <Link href={`/category/${cat.slug}`}>
                <div className="bg-gray-900 hover:bg-gray-700 transition-colors py-2.5 px-4">
                  <h2 className="text-white text-sm font-bold uppercase tracking-widest text-center">
                    {cat.name}
                  </h2>
                </div>
              </Link>

              {/* main image */}
              <Link
                href={getPostUrl(main)}
                className="block relative overflow-hidden"
                style={{ height: '220px' }}
              >
                {main.feature_image ? (
                  <Image
                    src={main.feature_image}
                    alt={main.title}
                    fill
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    sizes="33vw"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100" />
                )}
              </Link>

              {/* title */}
              <div className="pt-3 pb-2">
                <Link href={getPostUrl(main)}>
                  <h3
                    className="text-[16px] font-bold text-gray-900 leading-snug mb-1.5 hover:text-gray-600 transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {main.title}
                  </h3>
                </Link>

                {/* sub posts */}
                {cat.posts.slice(1, 3).map((post, idx) => (
                  <div key={post.id || idx} className="py-2 border-t border-gray-100">
                    <Link href={getPostUrl(post)}>
                      <h4 className="text-[13px] font-semibold text-gray-800 leading-snug hover:text-gray-500 transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                    </Link>
                  </div>
                ))}

                {/* read more → category page */}
                <Link
                  href={`/category/${cat.slug}`}
                  className="inline-flex items-center gap-1 mt-3 text-[11px] font-bold text-gray-600 uppercase tracking-widest hover:text-gray-900 transition-colors"
                >
                  Read More <ChevronRight size={11} />
                </Link>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}