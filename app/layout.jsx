import Header from "./components/Header";
import Footer from "./components/Footer";
import { SeoProvider } from "./components/seoprovider";
import GoogleTagManager from "./components/GoogleTagManager";
import "./globals.css";


export async function generateMetadata() {
  const seoRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE}/api/site/seo`,
    { cache: "no-store" }
  );

  const seo = await seoRes.json();

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
  const favicon = seo?.data?.site_icon;

  const faviconUrl = favicon
    ? `${API_BASE}/${favicon}`
    : "/favicon.ico";
  return {
    title: seo?.data?.site_name,
    description: seo?.data?.site_description,
    icons: {
      icon: faviconUrl,
      shortcut: faviconUrl,
      apple: faviconUrl,
    },
  };
}

export default async function RootLayout({ children }) {
  const seoRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE}/api/site/seo`,
    { cache: "no-store" }
  );

  const seo = await seoRes.json();

  return (
    <html lang="en">
      <body>
        {seo?.data?.google_analytics_id && (
          <GoogleTagManager gtmId={seo.data.google_analytics_id} />
        )}

        <SeoProvider seo={seo?.data}>
          <Header seo={seo?.data} />
          {children}
          <Footer />
        </SeoProvider>
      </body>
    </html>
  );
}
