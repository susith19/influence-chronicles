// app/post/[slug]/page.jsx
import PostClient from './PostClient';
import {
  fetchSeoSettings,
  buildMetadata,
  buildJsonLd
} from "../../../lib/generatePageMetadata";
import JsonLd from "../../components/JsonLd";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

function resolveImageUrl(img) {
  if (!img) return '';
  if (/^(https?:)?\/\//i.test(img)) return img;
  const BASE = API_BASE_URL.replace(/\/+$/, '');
  if (img.startsWith('/uploads')) return `${BASE}${img}`;
  if (img.startsWith('uploads/'))  return `${BASE}/${img}`;
  return `${BASE}/uploads/static/${img}`;
}

function resolvePost(p) {
  if (!p) return p;
  return {
    ...p,
    feature_image: resolveImageUrl(p.feature_image),
    author: p.author
      ? { ...p.author, avatar: resolveImageUrl(p.author.avatar) }
      : p.author,
  };
}

async function getPostData(slug) {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/posts/slug/${slug}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const json = await res.json();
    const data = json?.data || json || null;
    if (!data) return null;

    return {
      ...resolvePost(data),
      latestStories: Array.isArray(data.latestStories)
        ? data.latestStories.map(resolvePost)
        : [],
      tags: Array.isArray(data.tags) ? data.tags : [],
    };
  } catch (err) {
    console.error('❌ Post fetch error:', err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostData(slug);
  const seo = await fetchSeoSettings();

  return buildMetadata({
    seo,
    title: post.title,
    description: post.meta_description,
    image: post.feature_image,
    urlType: "post",
    slug: post.slug,
    author: post.author,
    publishedAt: post.created_at,
    updatedAt: post.updated_at,
    category: post.categories?.[0],
    faqs: post.faqs,
  });
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPostData(slug);
  const seo = await fetchSeoSettings();
  const jsonLd = buildJsonLd({
    seo,
    title: post.title,
    description: post.meta_description,
    image: post.feature_image,
    urlType: "post",
    slug: post.slug,
    author: post.author,
    publishedAt: post.created_at,
    updatedAt: post.updated_at, 
    category: post.categories?.[0],
    faqs: post.faqs,
  });
  return (
    <>
      {/* ✅ Inject structured data */}
     <JsonLd data={jsonLd} />

      <PostClient slug={slug} post={post} />
    </>
  );
}