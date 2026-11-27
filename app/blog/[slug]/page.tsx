import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Doc } from "@/components/doc";
import { JsonLd } from "@/lib/jsonld";
import { getAdminIdFromCookies } from "@/lib/auth/session";
import { getPublicPost, listAllPostSlugsForBuild } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export const revalidate = 30;

export async function generateStaticParams() {
  const slugs = await listAllPostSlugsForBuild();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.body,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.body, url: `/blog/${post.slug}`, type: "article" },
  };
}

export default async function PostPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const { preview } = await searchParams;
  const adminId = await getAdminIdFromCookies();
  const allowDraftPreview = preview === "1" && Boolean(adminId);
  const post = await getPublicPost(slug, { allowDraftPreview });
  if (!post) notFound();

  return (
    <Doc eyebrow="Field notes" title={post.title} path={`/blog/${post.slug}`}>
      {post.status === "draft" ? (
        <p className="admin-muted" style={{ marginBottom: "1rem" }}>
          Draft preview — not visible to the public until you publish.
        </p>
      ) : null}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.body,
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
          author: { "@type": "Organization", name: "Birrung" },
          publisher: { "@type": "Organization", name: "Birrung" },
          ...(post.imageUrl ? { image: post.imageUrl } : {}),
        }}
      />
      {post.imageUrl ? (
        <Image
          src={post.imageUrl}
          alt=""
          width={1400}
          height={788}
          style={{ width: "100%", height: "auto", borderRadius: "16px", marginBottom: "1.25rem" }}
          unoptimized={post.imageUrl.startsWith("http")}
        />
      ) : null}
      <p>{post.body}</p>
      <p>
        <Link href="/blog">All field notes</Link>
      </p>
    </Doc>
  );
}