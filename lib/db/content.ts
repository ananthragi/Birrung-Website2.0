import { query } from "@/lib/db/pool";

export type ContentDocumentRow = {
  id: number;
  doc_key: string;
  label: string;
  draft_json: unknown;
  published_json: unknown | null;
  updated_at: Date;
};

export async function listContentDocuments() {
  return query<ContentDocumentRow[]>(
    `SELECT id, doc_key, label, draft_json, published_json, updated_at FROM content_documents ORDER BY label`,
  );
}

export async function getContentDocument(docKey: string) {
  const rows = await query<ContentDocumentRow[]>(
    `SELECT id, doc_key, label, draft_json, published_json, updated_at FROM content_documents WHERE doc_key = ? LIMIT 1`,
    [docKey],
  );
  return rows[0] ?? null;
}

export async function upsertContentDraft(docKey: string, label: string, draft: Record<string, unknown>) {
  await query(
    `INSERT INTO content_documents (doc_key, label, draft_json)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE label = VALUES(label), draft_json = VALUES(draft_json)`,
    [docKey, label, JSON.stringify(draft)],
  );
}

export async function publishContentDocument(docKey: string) {
  await query(
    `UPDATE content_documents SET published_json = draft_json WHERE doc_key = ?`,
    [docKey],
  );
}

export function parseContentJson(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, string> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (typeof val === "string") out[key] = val;
  }
  return out;
}

export async function getPublishedContentFields(docKey: string) {
  const doc = await getContentDocument(docKey);
  if (!doc?.published_json) return null;
  return parseContentJson(doc.published_json);
}