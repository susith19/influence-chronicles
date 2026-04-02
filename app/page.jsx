import HomeClient from './HomeClient';
import {
  fetchSeoSettings,
  generatePageMetadata,
} from "../lib/generatePageMetadata";
import JsonLd from "./components/JsonLd";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

function resolveImageUrl(img) {
  if (!img) return '';
  if (/^(https?:)?\/\//i.test(img)) return img;
  const BASE = API_BASE_URL.replace(/\/+$/, '');
  if (img.startsWith('/static'))          return `${BASE}/uploads${img}`;
  if (img.startsWith('/uploads/static'))  return `${BASE}${img}`;
  if (img.startsWith('/uploads'))         return `${BASE}${img}`;
  if (img.startsWith('uploads/avatars'))  return `${BASE}/${img}`;
  if (img.startsWith('uploads/'))         return `${BASE}/${img}`;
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


/* ---------- SEO ---------- */
export async function generateMetadata() {
  const seo = await fetchSeoSettings();
  return generatePageMetadata({ seo, urlType: "website" });
}

async function getHomeData() {
  const empty = {
    heroPost: null,
    centerPosts: [],
    rightPosts: [],
    categories: [],
    latest: [],
    headlines: [],
  };

  try {
    const res = await fetch(`${API_BASE_URL}/api/homepage`, { cache: 'no-store' });
    if (!res.ok) return empty;
    const data = await res.json();

    return {
      heroPost:     data.heroPost    ? resolvePost(data.heroPost) : null,
      centerPosts:  (data.centerPosts  || []).map(resolvePost),
      rightPosts:   (data.rightPosts   || []).map(resolvePost),
      latest:       (data.latest       || []).map(resolvePost),
      headlines:    (data.headlines    || []),
      categories:   (data.categories   || []).map((cat) => ({
        ...cat,
        items: (cat.items || []).map(resolvePost),
      })),
    };
  } catch (err) {
    console.error('❌ Home error:', err);
    return empty;
  }
}

export default async function HomePage() {
  const data = await getHomeData();
  const seo = await fetchSeoSettings();
  const {jsonLd} = generatePageMetadata({ seo, urlType: "website" });
  return (
    <>
    <JsonLd data={jsonLd} />
      <HomeClient {...data} />
    </>
  );
}