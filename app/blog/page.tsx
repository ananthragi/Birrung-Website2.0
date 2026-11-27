import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Doc } from "@/components/doc";
import { getBlogIndexContent } from "@/lib/cms";
import { listPublicPosts } from "@/lib/blog";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const index = await getBlogIndexContent();
  return {
    title: index.title,
    description: index.lede,
    alternates: { canonical: "/blog" },
    openGraph: { title: index.title, url: "/blog" },
  };
}

export default async function BlogPage() {
  const index = await getBlogIndexContent();
  const posts = await listPublicPosts();

  return (
    <Doc eyebrow="Journal" title={index.title} lede={index.lede} path="/blog">
      <div className="journal">
        {posts.map((post) => (
          <article key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              {post.imageUrl ? (
                <Image
                  src={post.imageUrl}
                  alt=""
                  width={1200}
                  height={675}
                  style={{ width: "100%", height: "auto", borderRadius: "12px", marginBottom: "0.5rem" }}
                  unoptimized={post.imageUrl.startsWith("http")}
                />
              ) : null}
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </Link>
          </article>
        ))}
      </div>
    </Doc>
  );
}