import TagClient from './TagClient';
import {
  fetchSeoSettings,
  buildMetadata,
  buildJsonLd
} from "../../../lib/generatePageMetadata";
import JsonLd from "../../components/JsonLd";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

function transformPostsToItems(posts, siteUrl) {
  if (!Array.isArray(posts) || posts.length === 0) {
    return [];
  }
 
  return posts.slice(0, 50).map((post) => {
    const title = post.title || post.heading || '';
    const slug = post.slug || '';
    const datePublished = post.published_date || post.created_at || null;
    const authorName = post.author?.name || post.author || null;
    const excerpt = post.excerpt || post.description || null;
    const featureImage = post.feature_image || null;
 
    return {
      // Required fields
      title,
      url: `${siteUrl}/post/${slug}`,
      
      // Recommended fields
      ...(datePublished && { datePublished }),
      ...(authorName && { author: authorName }),
      
      // Optional fields
      ...(excerpt && { description: excerpt }),
      ...(featureImage && { image: featureImage }),
    };
  });
}

function resolveImageUrl(img) {
  if (!img) return '';
  if (/^(https?:)?\/\//i.test(img)) return img;
  const BASE = API_BASE_URL.replace(/\/+$/, '');
  if (img.startsWith('/uploads')) return `${BASE}${img}`;
  if (img.startsWith('uploads/'))  return `${BASE}/${img}`;
  return `${BASE}/uploads/static/${img}`;
}

async function getTagData(tag_slug) {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/posts/tag/${tag_slug}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const json    = await res.json();
    const apiData = json?.data || {};
    const posts   = Array.isArray(apiData.posts)
      ? apiData.posts.map((p) => ({
          ...p,
          feature_image: resolveImageUrl(p.feature_image),
        }))
      : [];
    return { tag: apiData.tag || null, posts };
  } catch (err) {
    console.error('❌ Tag fetch error:', err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { tag_slug } = await params;
  const data = await getTagData(tag_slug);
  const seo = await fetchSeoSettings();
  const siteUrl = seo?.site_url?.replace(/\/+$/, '') || '';
  const items = transformPostsToItems(data.posts, siteUrl);

  return buildMetadata({
    // Required for schema generation
    seo,
    title: data?.tag?.name || "Tag",
    slug: tag_slug,
    urlType: "tag",                       // ✅ MUST be "tag"
    
    // Recommended for better metadata
    description: data?.tag?.description || '',
    
    // NEW: Items for ItemList and CollectionPage schemas
    items: items,                         // ✅ Transformed posts
  });
}

export default async function TagPage({ params }) {
  const { tag_slug } = await params;
  const data = await getTagData(tag_slug);
  const seo = await fetchSeoSettings();
  const siteUrl = seo?.site_url?.replace(/\/+$/, '') || '';
  const items = transformPostsToItems(data.posts, siteUrl);
  const jsonLd = buildJsonLd({
    // Same parameters as generateMetadata()
    seo,
    title: data?.tag?.name || "Tag",
    slug: tag_slug,
    urlType: "tag",                       // ✅ MUST be "tag"
    description: data?.tag?.description || '',
    items: items,                         // ✅ Same items array
  });
  return (
    <>
    <JsonLd data={jsonLd} />
    <TagClient tag_slug={tag_slug} data={data} /></>
  );
}