"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ContentPreview } from "@/components/admin/content-preview";
import type { EditorField, EditorSection } from "@/lib/home-editor-fields";

type FieldDef = EditorField & { section?: string };

export function ContentEditor({
  docKey,
  label,
  fields,
  sections,
  initial,
}: {
  docKey: string;
  label: string;
  fields?: FieldDef[];
  sections?: EditorSection[];
  initial: Record<string, string>;
}) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");
  const encodedKey = encodeURIComponent(docKey);

  const resolvedSections: EditorSection[] = useMemo(() => {
    if (sections?.length) return sections;
    return [
      {
        id: "fields",
        title: "Fields",
        defaultOpen: true,
        fields: fields ?? [],
      },
    ];
  }, [sections, fields]);

  const visibleSections = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return resolvedSections;
    return resolvedSections
      .map((section) => ({
        ...section,
        fields: section.fields.filter(
          (field) =>
            field.label.toLowerCase().includes(q) ||
            field.key.toLowerCase().includes(q) ||
            section.title.toLowerCase().includes(q),
        ),
      }))
      .filter((section) => section.fields.length > 0);
  }, [resolvedSections, filter]);

  function setField(key: string, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function saveDraft() {
    setBusy(true);
    setMessage("");
    const response = await fetch(`/api/admin/content/${encodedKey}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label, draft: values }),
    });
    setBusy(false);
    if (!response.ok) {
      setMessage("Save failed");
      return;
    }
    setMessage("Draft saved.");
    router.refresh();
  }

  async function publish() {
    setBusy(true);
    await saveDraft();
    const response = await fetch(`/api/admin/content/${encodedKey}/publish`, { method: "POST" });
    setBusy(false);
    if (!response.ok) {
      setMessage("Publish failed");
      return;
    }
    setMessage("Published to the live website.");
    router.refresh();
  }

  const previewHref =
    docKey === "page:home"
      ? "/"
      : docKey === "blog:index"
        ? "/blog"
        : docKey.startsWith("industry:")
          ? `/solution/${docKey.replace("industry:", "")}`
          : "/";

  const totalFields = resolvedSections.reduce((sum, section) => sum + section.fields.length, 0);

  return (
    <div className="admin-editor-layout">
      <div className="admin-card admin-form admin-editor-fields">
        <div className="admin-editor-toolbar">
          <div>
            <p className="admin-muted" style={{ margin: 0 }}>
              {docKey}
            </p>
            <p className="admin-muted" style={{ margin: "0.25rem 0 0" }}>
              {totalFields} fields · organised in sections · large text areas for long copy
            </p>
          </div>
          <label className="admin-editor-search">
            <span className="admin-muted">Find field</span>
            <input
              type="search"
              placeholder="Search e.g. review, metric, hero…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </label>
        </div>

        {visibleSections.map((section) => (
          <details key={section.id} className="admin-editor-section" open={filter ? true : section.defaultOpen}>
            <summary>
              <span>{section.title}</span>
              <span className="admin-muted">{section.fields.length}</span>
            </summary>
            {section.description ? <p className="admin-muted admin-editor-section-desc">{section.description}</p> : null}
            <div className="admin-editor-section-fields">
              {section.fields.map((field) => (
                <label key={field.key}>
                  {field.label}
                  {field.hint ? <span className="admin-field-hint">{field.hint}</span> : null}
                  {field.multiline ? (
                    <textarea
                      className={field.rows && field.rows >= 6 ? "is-large" : undefined}
                      rows={field.rows ?? 4}
                      value={values[field.key] ?? ""}
                      onChange={(e) => setField(field.key, e.target.value)}
                    />
                  ) : (
                    <input value={values[field.key] ?? ""} onChange={(e) => setField(field.key, e.target.value)} />
                  )}
                </label>
              ))}
            </div>
          </details>
        ))}

        {visibleSections.length === 0 ? <p className="admin-muted">No fields match “{filter}”.</p> : null}

        {message ? <p>{message}</p> : null}
        <div className="admin-actions admin-editor-sticky-actions">
          <button type="button" className="admin-btn admin-btn-primary" disabled={busy} onClick={saveDraft}>
            Save draft
          </button>
          <button type="button" className="admin-btn" disabled={busy} onClick={publish}>
            Publish
          </button>
          <Link className="admin-btn" href={previewHref} target="_blank" rel="noreferrer">
            View live page
          </Link>
        </div>
        <p className="admin-muted">Left: detailed draft editor. Right: live preview (Publish to update the public site).</p>
      </div>
      <aside className="admin-editor-preview" aria-label="Content preview">
        <ContentPreview docKey={docKey} values={values} />
      </aside>
    </div>
  );
}
