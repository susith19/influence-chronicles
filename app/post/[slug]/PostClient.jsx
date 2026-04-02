"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Linkedin, Copy, CheckCircle2 } from "lucide-react";
import Comments from "../../components/Comments";
import "@/app/post.css";

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTimeAgo(dateStr) {
  if (!dateStr) return "";
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();

  if (diffMs < 0) return formatDate(dateStr);

  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;

  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;

  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;

  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;

  return formatDate(dateStr);
}

function getPostUrl(post) {
  return post?.slug ? `/post/${post.slug}` : `/post/${post?.id}`;
}

// ═══════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════════

function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <div className="py-24 px-6 text-center">
        <h1 className="text-4xl font-light text-gray-900 mb-4">
          Article Not Found
        </h1>
        <p className="text-gray-500 mb-8">
          The article you're looking for doesn't exist or has been removed.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-gray-900 text-white
                     text-sm font-medium rounded hover:bg-gray-700 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

function PostHeader({ title, description }) {
  return (
    <div className="">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <h1
          className="text-4xl font-extrabold text-gray-900 leading-tight mb-4"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
          }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="text-sm text-gray-600 italic leading-relaxed max-w-4xl"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

function PostMeta({ author, publishDate, category }) {
  return (
    <div
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 ">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-6 flex-wrap">
            {author && <AuthorMini author={author} />}
            {publishDate && <PublishDateMini date={publishDate} />}
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="px-4 py-2 bg-white border border-gray-300 text-sm
                           font-medium text-gray-900 rounded hover:bg-gray-100
                           transition-colors"
              >
                {category.name}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthorMini({ author }) {
  return (
    <Link
      href={`/author/${author.username}`}
      className="flex items-center gap-3 hover:opacity-70 transition-opacity"
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      <div className="relative w-10 h-10 rounded-full overflow-hidden ">
        {author.avatar ? (
          <Image
            src={author.avatar}
            alt={author.name}
            fill
            className="object-cover"
            sizes="40px"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center
                          text-white font-bold bg-gray-600"
          >
            {author.name?.charAt(0)}
          </div>
        )}
      </div>
      <div>
        <p className="font-semibold text-gray-900">{author.name}</p>
        <p className="text-xs text-gray-500">Author</p>
      </div>
    </Link>
  );
}

function PublishDateMini({ date }) {
  return (
    <div
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      <p className="font-semibold text-gray-900">{formatDate(date)}</p>
      <p className="text-xs text-gray-500">{formatTimeAgo(date)}</p>
    </div>
  );
}

function FeatureImage({ image, alt, caption }) {
  if (!image) return null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <figure>
        <div
          className="relative w-full overflow-hidden rounded-lg shadow-lg"
          style={{ height: "520px" }}
        >
          <Image
            src={image}
            alt={alt || "Feature image"}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>
        {caption && (
          <figcaption className="text-sm text-gray-500 italic mt-3 text-center">
            {caption}
          </figcaption>
        )}
      </figure>
    </div>
  );
}

function PostContent({ content, contentRef }) {
  return (
    <div
      ref={contentRef}
      className="post-content prose prose-lg max-w-none
                 prose-headings:font-light prose-headings:text-gray-900
                 prose-p:text-gray-700 prose-p:leading-relaxed
                 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
                 prose-strong:text-gray-900 prose-strong:font-semibold
                 prose-em:text-gray-600"
      dangerouslySetInnerHTML={{ __html: content || "" }}
    />
  );
}

function PostTags({ tags }) {
  if (!tags?.length) return null;

  return (
    <div
      className="mt-12 pt-8 border-t border-gray-200"
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link
            href={`/tag/${tag.slug}`}
            key={tag.id}
            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm
                       font-medium rounded hover:bg-gray-200 transition-colors"
          >
            {tag.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ShareSection({ url, title }) {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const shareButtons = [
    {
      icon: Facebook,
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      bgColor: "bg-blue-600 hover:bg-blue-700",
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      bgColor: "bg-black hover:bg-gray-800",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      bgColor: "bg-blue-700 hover:bg-blue-800",
    },
  ];

  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <p className="text-sm font-semibold text-gray-600 mb-4">
        Share this article
      </p>
      <div className="flex items-center gap-3 flex-wrap">
        {shareButtons.map(({ icon: Icon, label, href, bgColor }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-2 px-4 py-2 ${bgColor}
                         text-white text-sm font-medium rounded transition-colors`}
          >
            <Icon size={16} /> {label}
          </a>
        ))}
        <button
          onClick={copyLink}
          className="flex items-center gap-2 px-4 py-2
                     border border-gray-300 text-gray-700 text-sm font-medium
                     rounded hover:bg-gray-100 transition-colors"
        >
          {copied ? (
            <>
              <CheckCircle2 size={16} /> Copied!
            </>
          ) : (
            <>
              <Copy size={16} /> Copy Link
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function AuthorBio({ author }) {
  if (!author) return null;

  return (
    <div
      className="mt-12 pt-8 border-t border-gray-200"
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      <div className="flex gap-6 items-start">
        <div
          className="relative w-20 h-20 rounded-full overflow-hidden
                        flex-shrink-0 bg-gray-200"
        >
          {author.avatar ? (
            <Image
              src={author.avatar}
              alt={author.name}
              fill
              className="object-cover"
              sizes="80px"
            />
          ) : (
            <div
              className="w-full h-full bg-gray-400 flex items-center
                            justify-center text-white font-bold text-2xl"
            >
              {author.name?.charAt(0)}
            </div>
          )}
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            About the Author
          </p>
          <Link
            href={`/author/${author.username}`}
            className="text-xl font-light text-gray-900 hover:text-gray-600
                       transition-colors block mb-2"
          >
            {author.name}
          </Link>
          {author.bio && (
            <p className="text-gray-600 leading-relaxed mb-3">{author.bio}</p>
          )}
          <Link
            href={`/author/${author.username}`}
            className="text-sm font-medium text-gray-900 hover:text-gray-600
                       transition-colors"
          >
            View All Articles →
          </Link>
        </div>
      </div>
    </div>
  );
}

function LatestStories({ stories }) {
  if (!stories?.length) return null;

  return (
    <div
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      <h3 className="text-xl font-light text-gray-900 mb-6 pb-3 border-b border-gray-200">
        Latest Stories
      </h3>
      <div className="space-y-6">
        {stories.slice(0, 6).map((story) => (
          <Link
            key={story.id}
            href={getPostUrl(story)}
            className="group flex gap-3 items-start"
          >
            {/* Image */}
            {story.feature_image && (
              <div className="relative w-20 h-16 flex-shrink-0 overflow-hidden rounded-md">
                <Image
                  src={story.feature_image}
                  alt={story.feature_image_alt}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                  sizes="80px"
                />
              </div>
            )}

            {/* Content */}
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-gray-900 leading-snug group-hover:text-gray-600 transition line-clamp-2">
                {story.title}
              </h4>

              <p className="text-xs text-gray-400 mt-1">
                {formatDate(story.publish_date)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function NewsletterWidget() {
  return (
    <div
      className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-8 border border-gray-200"
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
        Newsletter
      </p>
      <h4 className="text-2xl font-light text-gray-900 mb-3 leading-snug">
        Stay Updated
      </h4>
      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
        Get the latest insights and stories delivered weekly to your inbox.
      </p>
      <Link
        href="/#newsletter"
        className="block text-center py-3 bg-gray-900 text-white
                   text-sm font-medium rounded hover:bg-gray-800
                   transition-colors"
      >
        Subscribe
      </Link>
    </div>
  );
}

function Sidebar({ latestStories }) {
  return (
    <aside className="col-span-1 lg:col-span-4">
      <div className="sticky top-40 space-y-8">
        <LatestStories stories={latestStories} />
        <NewsletterWidget />
      </div>
    </aside>
  );
}

function MainArticle({ post, contentRef, isPage }) {
  return (
    <article className={!isPage ? "col-span-1 lg:col-span-8" : ""}>
      {isPage && (
        <h1 className="text-5xl font-light text-gray-900 leading-tight mb-12 text-center">
          {post.title}
        </h1>
      )}

      <PostContent
        content={post.content || post.text_content || ""}
        contentRef={contentRef}
      />

      {!isPage && <PostTags tags={post.tags} />}
      {!isPage && (
        <ShareSection
          url={typeof window !== "undefined" ? window.location.href : ""}
          title={post.title}
        />
      )}
      {!isPage && <AuthorBio author={post.author} />}
      {!isPage && (
        <div className="mt-16 pt-8 border-t border-gray-200">
          <Comments postId={post.postid} />
        </div>
      )}
    </article>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function PostClient({ slug, post, isPage = false }) {
  const contentRef = useRef(null);

  useEffect(() => {
    if (!post) return;
    const container = contentRef.current;
    if (!container) return;

    container.querySelectorAll("a").forEach((a) => {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }, [post]);

  if (!post) {
    return <NotFound />;
  }

  const latestStories = post.latestStories || [];

  return (
    <div className="bg-white min-h-screen">
      {!isPage && (
        <>
          <PostHeader title={post.title} description={post.meta_description} />
          <PostMeta
            author={post.author}
            publishDate={post.publish_date}
            category={post.categories?.[0]}
          />
          <FeatureImage
            image={post.feature_image}
            alt={post.feature_image_alt || post.title}
            caption={post.feature_image_caption}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div
          className={`grid gap-10 ${!isPage ? "grid-cols-12" : "grid-cols-1"}`}
        >
          <MainArticle post={post} contentRef={contentRef} isPage={isPage} />
          {!isPage && <Sidebar latestStories={latestStories} />}
        </div>
      </div>
    </div>
  );
}
