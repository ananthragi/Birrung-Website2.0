import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-guard";
import { getContentDocument, publishContentDocument } from "@/lib/db/content";

export async function POST(request: Request, context: { params: Promise<{ key: string }> }) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  const { key } = await context.params;
  const docKey = decodeURIComponent(key);
  const doc = await getContentDocument(docKey);
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await publishContentDocument(docKey);

  revalidatePath("/blog");
  revalidatePath("/");
  if (docKey.startsWith("industry:")) {
    const slug = docKey.replace("industry:", "");
    revalidatePath(`/solution/${slug}`);
  }

  return NextResponse.json({ ok: true });
}