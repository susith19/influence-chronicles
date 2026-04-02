// app/category/[name]/page.jsx
import ArticleClient from './ArticleClient';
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
  return `${BASE}/uploads/static/${img}`;
}

async function getCategoryData(name) {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/articles/standard/${name}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const json = await res.json();
    const data = json?.data || json || null;
    if (!data) return null;

    const posts = Array.isArray(data.posts)
      ? data.posts.map((p) => ({
          ...p,
          feature_image: resolveImageUrl(p.feature_image),
        }))
      : [];

    // ← also resolve latestStories images
    const latestStories = Array.isArray(data.latestStories)
      ? data.latestStories.map((s) => ({
          ...s,
          feature_image: resolveImageUrl(s.feature_image),
        }))
      : [];

    return {
      ...data,
      posts,
      latestStories,
    };
  } catch (err) {
    console.error('❌ Category fetch error:', err);
    return null;
  }
}

/**
 * Transform posts to ItemList schema format
 */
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

/**
 * Generate page metadata (for HTML head)
 * Called by Next.js automatically
 */
export async function generateMetadata({ params }) {
  const { name } = await params;
  const category = await getCategoryData(name);
  const seo = await fetchSeoSettings();

  if (!category) {
    return buildMetadata({
      seo,
      title: "Category Not Found",
      description: "The requested category could not be found.",
    });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 1: Transform posts to items for ItemList schema
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const siteUrl = seo?.site_url?.replace(/\/+$/, '') || '';
  const items = transformPostsToItems(category.posts, siteUrl);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 2: Build metadata with all required parameters
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  return buildMetadata({
    // Required for schema generation
    seo,
    title: category?.category?.name || name.replace(/-/g, ' '),
    slug: name,
    urlType: "category",                  // ✅ MUST be "category"
    
    // Recommended for better metadata
    description: category?.category?.description || '',
    
    // NEW: Items for ItemList and CollectionPage schemas
    items: items,                         // ✅ Transformed posts
  });
}

export default async function CategoryPage({ params }) {
  const { name } = await params;
  const data = await getCategoryData(name);
  const seo = await fetchSeoSettings();

  if (!data) {
    return (
      <div className="flex items-start justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mt-20">
          <h2 className="text-3xl font-bold text-gray-900">Not Found</h2>
          <p className="text-gray-600 text-md mt-2">
            The article you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 1: Transform posts to items (MUST match generateMetadata)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const siteUrl = seo?.site_url?.replace(/\/+$/, '') || '';
  const items = transformPostsToItems(data.posts, siteUrl);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 2: Build JSON-LD schemas with SAME parameters
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const jsonLd = buildJsonLd({
    // Same parameters as generateMetadata()
    seo,
    title: data?.category?.name || name.replace(/-/g, ' '),
    slug: name,
    urlType: "category",                  // ✅ MUST be "category"
    description: data?.category?.description || '',
    items: items,                         // ✅ Same items array
  });

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Render page with JSON-LD schemas
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  return (
    <>
      {/* ✅ Inject structured data */}
      <JsonLd data={jsonLd} />
      <ArticleClient name={name} data={data} />
    </>
  );
}