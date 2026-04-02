import AuthorClient from './AuthorClient';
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

function avatarUrl(filename) {
  if (!filename) return '';
  if (/^(https?:)?\/\//i.test(filename)) return filename;
  const BASE = API_BASE_URL.replace(/\/+$/, '');
  const clean = filename.replace(/^\/+/, '');
  return `${BASE}/${clean}`;
}

async function getAuthorData(username) {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/posts/author/${username}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const json   = await res.json();
    const apiData = json?.data || json || {};

    const posts = Array.isArray(apiData.posts)
      ? apiData.posts.map((p) => ({
          ...p,
          feature_image: resolveImageUrl(p.feature_image),
        }))
      : [];

    const author = apiData.author
      ? { ...apiData.author, avatar: avatarUrl(apiData.author.avatar) }
      : null;

    return { author, posts };
  } catch (err) {
    console.error('❌ Author fetch error:', err);
    return null;
  }
}

function transformPostsToItems(posts, siteUrl) {
  if (!Array.isArray(posts) || posts.length === 0) {
    return [];
  }

  return posts.slice(0, 50).map((post) => {
    // Extract fields with fallbacks
    const title = post.title || post.heading || '';
    const slug = post.slug || '';
    const datePublished = post.published_date || post.publishedDate || null;
    const authorName = post.author?.name || null;
    const excerpt = post.excerpt || post.description || null;
    const featureImage = post.feature_image || null;

    return {
      // Required fields for ItemList
      title,
      url: `${siteUrl}/post/${slug}`,
      
      // Recommended fields for better schema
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
  const { username } = await params;
  const data = await getAuthorData(username);
  const seo = await fetchSeoSettings();

  // Handle not found
  if (!data || !data.author) {
    return buildMetadata({
      seo,
      title: "Author Not Found",
      description: "The requested author could not be found.",
    });
  }

  const { author, posts } = data;

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 1: Transform posts to items format for ItemList schema
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const siteUrl = seo?.site_url?.replace(/\/+$/, '') || '';
  const items = transformPostsToItems(posts, siteUrl);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 2: Build metadata with all required parameters
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  return buildMetadata({
    // Required for schema generation
    seo,
    title: author.name,
    slug: username,
    urlType: "author",                    // ✅ MUST be "author"
    
    // Recommended for better metadata
    description: author.profile?.bio || `Articles and posts by ${author.name}`,
    image: author.avatar,
    author: author.name,                  // ✅ Author name string
    
    // NEW: Items for ItemList and CollectionPage schemas
    items: items,                         // ✅ Transformed posts
  });
}

export default async function AuthorPage({ params }) {
  const { username } = await params;
  const data = await getAuthorData(username);
  const seo = await fetchSeoSettings();

  // Handle not found
  if (!data || !data.author) {
    return (
      <div className="error-page">
        <h1>Author Not Found</h1>
        <p>The requested author could not be found.</p>
      </div>
    );
  }

  const { author, posts } = data;

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 1: Transform posts to items (MUST match generateMetadata)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const siteUrl = seo?.site_url?.replace(/\/+$/, '') || '';
  const items = transformPostsToItems(posts, siteUrl);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // STEP 2: Build JSON-LD schemas with SAME parameters
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const jsonLd = buildJsonLd({
    // Same parameters as generateMetadata()
    seo,
    title: author.name,
    slug: username,
    urlType: "author",                    // ✅ MUST be "author"
    description: author.profile?.bio || `Articles and posts by ${author.name}`,
    image: author.avatar,
    author: author.name,
    items: items,                         // ✅ Same items array
  });

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Render page with JSON-LD schemas
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  return (
    <>
      <JsonLd data={jsonLd} />
      <AuthorClient username={username} data={data} />
    </>
  );
}