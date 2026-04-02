import PostClient from '../../post/[slug]/PostClient';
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

async function getPageData(slug) {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/pages/slug/${slug}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const json = await res.json();
    const data = json?.data || json || null;
    if (!data) return null;
    return {
      ...data,
      feature_image: resolveImageUrl(data.feature_image),
      latestStories: [],
      tags:          [],
    };
  } catch (err) {
    console.error('❌ Page fetch error:', err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPageData(slug);
  const seo = await fetchSeoSettings();
  return buildMetadata({
    seo,
    title: post.title,
    description: post.meta_description,
    urlType: "page",
    slug: post.slug,
    publishedAt: post.created_at,
    updatedAt: post.updated_at
  });
}

export default async function StaticPage({ params }) {
  const { slug } = await params;
  const post = await getPageData(slug);
  const seo = await fetchSeoSettings();
  const jsonLd = buildJsonLd({
    seo,
    title: post.title,
    description: post.meta_description,
    urlType: "page",
    slug: post.slug,
    publishedAt: post.created_at,
    updatedAt: post.updated_at
  });
  return (
    <>
      {/* ✅ Inject structured data */}
      <JsonLd data={jsonLd} />
      <PostClient slug={slug} post={post} isPage={true} />
    </>
  );
}