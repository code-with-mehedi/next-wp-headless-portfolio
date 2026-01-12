import { getPageBySlug, getAllPages } from "@/lib/wordpress";
import { generateContentMetadata, stripHtml } from "@/lib/metadata";
import { Section, Container, Prose } from "@/components/craft";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

// Reserved routes that should not be handled by this dynamic route
// These routes already have their own handlers
const RESERVED_ROUTES = ["posts", "pages", "api", "robots.txt", "sitemap.xml"];

// Revalidate pages every hour
export const revalidate = 3600;

/**
 * generateStaticParams: Pre-generates static pages at build time
 * This function runs at build time and fetches ALL WordPress pages,
 * then tells Next.js to pre-generate routes for each page slug.
 * 
 * When you create a new page in WordPress:
 * 1. WordPress creates a page with a slug (e.g., "about", "services")
 * 2. On next build/deploy, this function runs
 * 3. It fetches all pages from WordPress API
 * 4. Returns array like [{ slug: "about" }, { slug: "services" }]
 * 5. Next.js pre-generates /about and /services routes
 */
export async function generateStaticParams() {
  const pages = await getAllPages();

  // Filter out reserved routes and the "home" page (handled by root page.tsx)
  return pages
    .filter((page) => !RESERVED_ROUTES.includes(page.slug) && page.slug !== "home")
    .map((page) => ({
      slug: page.slug,
    }));
}

/**
 * generateMetadata: Generates SEO metadata for each page
 * This runs for each page to set title, description, OG tags, etc.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  // Don't handle reserved routes
  if (RESERVED_ROUTES.includes(slug)) {
    return {};
  }

  const page = await getPageBySlug(slug);

  if (!page) {
    return {};
  }

  const description = page.excerpt?.rendered
    ? stripHtml(page.excerpt.rendered)
    : stripHtml(page.content.rendered).slice(0, 200) + "...";

  return generateContentMetadata({
    title: page.title.rendered,
    description,
    slug: page.slug,
    basePath: "", // Top-level route, no base path
  });
}

/**
 * Page Component: Renders the actual page content
 * This is the main component that fetches and displays WordPress page data.
 * 
 * How it works:
 * 1. User visits /about
 * 2. Next.js extracts slug="about" from URL
 * 3. Calls getPageBySlug("about") to fetch from WordPress API
 * 4. Renders the page content
 * 5. If page doesn't exist, shows 404
 */
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Don't handle reserved routes - let Next.js 404 handle them
  if (RESERVED_ROUTES.includes(slug)) {
    notFound();
  }

  // Dynamically fetch page data from WordPress
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <Section>
      <Container>
        <Prose>
          <h2>{page.title.rendered}</h2>
          <div dangerouslySetInnerHTML={{ __html: page.content.rendered }} />
        </Prose>
      </Container>
    </Section>
  );
}

