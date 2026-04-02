import Script from "next/script";

export default function JsonLd({ data = [] }) {
  if (!data?.length) return null;

  return data.map((item, i) => (
    <Script
      key={i}
      id={`schema-${i}`}
      type="application/ld+json"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(item),
      }}
    />
  ));
}
