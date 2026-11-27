import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { getContentDocument, upsertContentDraft } from "@/lib/db/content";

export async function GET(request: Request, context: { params: Promise<{ key: string }> }) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  const { key } = await context.params;
  const doc = await getContentDocument(decodeURIComponent(key));
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ doc });
}

export async function PUT(request: Request, context: { params: Promise<{ key: string }> }) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  const { key } = await context.params;
  const docKey = decodeURIComponent(key);
  const body = (await request.json()) as { label?: string; draft?: Record<string, unknown> };
  const label = body.label?.trim();
  const draft = body.draft;
  if (!label || !draft) {
    return NextResponse.json({ error: "Label and draft required" }, { status: 400 });
  }
  await upsertContentDraft(docKey, label, draft);
  return NextResponse.json({ ok: true });
}