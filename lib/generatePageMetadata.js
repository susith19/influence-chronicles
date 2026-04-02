const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE||
  "http://localhost:4000";

/* ── helpers ── */

const cleanSlug = (slug = "") => String(slug).replace(/^\/+|\/+$/g, "");

export function buildImageUrl(img) {
  if (!img) return "";
  if (/^(https?:)?\/\//i.test(img)) return img;

  const BASE = `${API_BASE}`;
  const clean = img?.replace?.(/^\/+/, "") || "";

  if (clean.startsWith("uploads/")) return `${BASE}/${clean}`;
  if (clean.startsWith("site/"))    return `${BASE}/uploads/${clean}`;
  if (clean.startsWith("static/"))  return `${BASE}/uploads/${clean}`;

  return `${BASE}/uploads/static/${clean}`;
}

function buildCanonicalUrl({ siteUrl, urlType, slug }) {
  const s = cleanSlug(slug);
  switch (urlType) {
    case "post":     return `${siteUrl}/post/${s}`;
    case "category": return `${siteUrl}/category/${s}`;
    case "tag":      return `${siteUrl}/tag/${s}`;
    case "author":   return `${siteUrl}/author/${s}`;
    case "page":     return `${siteUrl}/${s}`;
    default:         return siteUrl;
  }
}

/* ── fetch site SEO settings (server-side, cached) ── */

export async function fetchSeoSettings() {
  try {
    const res = await fetch(`${API_BASE}/api/site/seo`, {
       cache: "no-store", // cache for 1 hour
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch {
    return null;
  }
}

/* ── structured data builders ── */

function buildOrganizationLd(seo, siteUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: seo.site_title,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: buildImageUrl(seo.logo),
    },
    sameAs: [
      seo.facebook_url,
      seo.twitter_url,
      seo.linkedin_url,
      seo.youtube_url,
    ].filter(Boolean),
  };
}

function buildArticleLd({ seo, canonicalUrl, finalTitle, finalDescription, finalImage, finalAuthor, publishedAt, updatedAt }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    headline: finalTitle,
    description: finalDescription,
    image: [finalImage],
    author: { "@type": "Person", name: finalAuthor },
    publisher: {
      "@type": "Organization",
      name: seo.site_title,
      logo: {
        "@type": "ImageObject",
        url: buildImageUrl(seo.logo),
        width: 600,
        height: 60,
      },
    },
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
  };
}

/**
 * Build BreadcrumbList schema for all page types
 * Supports: post (with category), category, tag, author, and page
 */
function buildBreadcrumbLd({ siteUrl, category, finalTitle, canonicalUrl, urlType, slug }) {
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
  ];

  let position = 2;

  // For posts, add category as intermediate breadcrumb
  if (urlType === "post" && category) {
    items.push({
      "@type": "ListItem",
      position,
      name: category.name,
      item: `${siteUrl}/category/${cleanSlug(category.slug)}`,
    });
    position++;
  }

  // Add the current page
  if (urlType === "category") {
    items.push({
      "@type": "ListItem",
      position,
      name: finalTitle,
      item: canonicalUrl,
    });
  } else if (urlType === "tag") {
    items.push({
      "@type": "ListItem",
      position,
      name: `Posts tagged "${finalTitle}"`,
      item: canonicalUrl,
    });
  } else if (urlType === "author") {
    items.push({
      "@type": "ListItem",
      position,
      name: `Articles by ${finalTitle}`,
      item: canonicalUrl,
    });
  } else if (urlType === "post") {
    items.push({
      "@type": "ListItem",
      position,
      name: finalTitle,
      item: canonicalUrl,
    });
  } else if (urlType === "page") {
    items.push({
      "@type": "ListItem",
      position,
      name: finalTitle,
      item: canonicalUrl,
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

/**
 * Build CollectionPage schema for category, tag, and author pages
 * Provides structured info about the collection of items
 */
function buildCollectionPageLd({ urlType, finalTitle, finalDescription, finalImage, canonicalUrl, seo }) {
  if (!["category", "tag", "author"].includes(urlType)) return null;

  let description = finalDescription;
  let name = finalTitle;

  if (urlType === "tag") {
    name = `Posts tagged: ${finalTitle}`;
    description = description || `Explore articles tagged with "${finalTitle}"`;
  } else if (urlType === "author") {
    name = `Articles by ${finalTitle}`;
    description = description || `Read articles written by ${finalTitle}`;
  } else if (urlType === "category") {
    name = finalTitle;
    description = description || `Browse articles in the ${finalTitle} category`;
  }

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    name,
    description,
    url: canonicalUrl,
    ...(finalImage && {
      image: {
        "@type": "ImageObject",
        url: finalImage,
      },
    }),
    isPartOf: {
      "@type": "WebSite",
      name: seo.site_title,
      url: canonicalUrl.split("/").slice(0, 3).join("/"),
    },
  };
}

/**
 * Build ItemList schema for category, tag, and author pages
 * Provides structured data about items in the collection (posts)
 * @param {object} opts
 * @param {string} opts.urlType - "category" | "tag" | "author"
 * @param {string} opts.canonicalUrl - The collection page URL
 * @param {Array} opts.items - Array of posts: [{ title, description, image, url, datePublished, author }]
 */
function buildItemListLd({ urlType, canonicalUrl, items = [] }) {
  if (!["category", "tag", "author"].includes(urlType) || !Array.isArray(items) || items.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: canonicalUrl,
    numberOfItems: items.length,
    itemListElement: items.slice(0, 50).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: item.url,
      name: item.title,
      ...(item.description && { description: item.description }),
      ...(item.image && {
        image: {
          "@type": "ImageObject",
          url: item.image,
        },
      }),
      ...(item.datePublished && { datePublished: item.datePublished }),
      ...(item.author && {
        author: {
          "@type": "Person",
          name: item.author,
        },
      }),
    })),
  };
}

function buildFaqLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/* ── MAIN EXPORT ── */

/**
 * Call this inside generateMetadata() in any Next.js page.
 * Returns a Next.js Metadata object + `jsonLd` array for <script> tags.
 *
 * @param {object} opts
 * @param {string}  opts.title
 * @param {string}  opts.description
 * @param {string}  [opts.author]
 * @param {string}  [opts.slug]
 * @param {string}  [opts.image]
 * @param {string}  [opts.urlType]   - "post"|"category"|"tag"|"author"|"page"|"website"
 * @param {object}  [opts.category]  - { name, slug } — post pages only
 * @param {string}  [opts.publishedAt]
 * @param {string}  [opts.updatedAt]
 * @param {Array}   [opts.faqs]
 * @param {Array}   [opts.items]     - For category/tag/author pages: [{ title, description, image, url, datePublished, author }]
 * @param {boolean} [opts.noIndex]
 * @param {object}  [opts.seo]       - pass in result of fetchSeoSettings()
 * @returns {import("next").Metadata & { jsonLd: object[] }}
 */
export function generatePageMetadata({
  title,
  description,
  author,
  slug,
  image,
  urlType = "website",
  category,
  publishedAt,
  updatedAt,
  faqs = [],
  items = [],
  noIndex = false,
  seo,
}) {
  if (!seo) return { title: title || "Untitled", jsonLd: [] };

  const siteUrl = typeof seo.site_url === "string"
    ? seo.site_url.replace(/\/+$/, "")
    : "";

  const finalTitle       = title       || seo.seo_title       || seo.site_title;
  const finalDescription = description || seo.seo_description || seo.tagline || "";
  const finalAuthor      = author?.trim?.() || seo.site_title;
  const finalImage       = buildImageUrl(image || seo.logo);

  const shouldCanonicalize =
    slug && ["post", "category", "tag", "author", "page"].includes(urlType);

  const canonicalUrl = shouldCanonicalize
    ? buildCanonicalUrl({ siteUrl, urlType, slug })
    : siteUrl;

  /* ── JSON-LD blocks ── */
  const jsonLd = [buildOrganizationLd(seo, siteUrl)];

  // Add breadcrumbs for all relevant page types
  if (["post", "category", "tag", "author", "page"].includes(urlType)) {
    jsonLd.push(buildBreadcrumbLd({ siteUrl, category, finalTitle, canonicalUrl, urlType, slug }));
  }

  // Article schema for posts
  if (urlType === "post") {
    jsonLd.push(buildArticleLd({ seo, canonicalUrl, finalTitle, finalDescription, finalImage, finalAuthor, publishedAt, updatedAt }));
    if (Array.isArray(faqs) && faqs.length) jsonLd.push(buildFaqLd(faqs));
  }

  // CollectionPage schema for category, tag, author pages
  if (["category", "tag", "author"].includes(urlType)) {
    const collectionLd = buildCollectionPageLd({ urlType, finalTitle, finalDescription, finalImage, canonicalUrl, seo });
    if (collectionLd) jsonLd.push(collectionLd);

    // ItemList schema for collections with items
    const itemListLd = buildItemListLd({ urlType, canonicalUrl, items });
    if (itemListLd) jsonLd.push(itemListLd);
  }

  /* ── Next.js Metadata object ── */
  return {
    title: `${finalTitle} | ${finalDescription}` ,
    description: finalDescription,
    authors: [{ name: finalAuthor }],
    robots: noIndex ? "noindex,follow" : undefined,

    alternates: shouldCanonicalize ? { canonical: canonicalUrl } : undefined,

    openGraph: {
      type: urlType === "post" ? "article" : "website",
      title: finalTitle,
      description: finalDescription,
      url: canonicalUrl,
      siteName: seo.site_title,
      images: finalImage ? [{ url: finalImage }] : undefined,
      ...(urlType === "post" && {
        publishedTime: publishedAt,
        modifiedTime: updatedAt || publishedAt,
        authors: [finalAuthor],
      }),
    },

    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: finalImage ? [finalImage] : undefined,
    },

    verification: seo.google_search_console_api_key
      ? { google: seo.google_search_console_api_key }
      : undefined,
    jsonLd,
  };
}

export function buildMetadata(opts) {
  const { jsonLd, ...metadata } = generatePageMetadata(opts);
  return metadata;
}

export function buildJsonLd(opts) {
  const { jsonLd } = generatePageMetadata(opts);
  return jsonLd;
}