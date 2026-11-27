import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { getHomeContent } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomeContent();
  return {
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: { canonical: "/" },
  };
}

export default async function Page() {
  const content = await getHomeContent();
  return <HomePage content={content} />;
}
