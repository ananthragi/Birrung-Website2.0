"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type BlogEditorProps = {
  postId?: number;
  initial: {
    slug: string;
    title: string;
    body: string;
    image_url: string | null;
    status: "draft" | "published";
  };
};

export function BlogEditor({ postId, initial }: BlogEditorProps) {
  const router = useRouter();
  const [slug, setSlug] = useState(initial.slug);
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [imageUrl, setImageUrl] = useState(initial.image_url ?? "");
  const [status, setStatus] = useState(initial.status);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function saveDraft() {
    setBusy(true);
    setMessage("");
    const payload = { slug, title, body, image_url: imageUrl || null };
    const url = postId ? `/api/admin/blog/${postId}` : "/api/admin/blog";
    const method = postId ? "PUT" : "POST";
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setBusy(false);
    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setMessage(data.error ?? "Save failed");
      return;
    }
    const data = (await response.json()) as { id?: number };
    setMessage("Draft saved.");
    if (!postId && data.id) {
      router.replace(`/admin/blog/${data.id}`);
      router.refresh();
    } else {
      router.refresh();
    }
  }

  async function publish(action: "publish" | "unpublish") {
    if (!postId) {
      setMessage("Save the draft before publishing.");
      return;
    }
    setBusy(true);
    const response = await fetch(`/api/admin/blog/${postId}/publish`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    setBusy(false);
    if (!response.ok) {
      setMessage("Publish failed");
      return;
    }
    const data = (await response.json()) as { status?: "draft" | "published" };
    if (data.status) setStatus(data.status);
    setMessage(action === "publish" ? "Published to the live site." : "Moved back to draft.");
    router.refresh();
  }

  const previewHref = slug ? `/blog/${slug}?preview=1` : "#";

  return (
    <Card>
      <div className="admin-form">
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          URL slug
          <input value={slug} onChange={(e) => setSlug(e.target.value)} required />
        </label>
        <label>
          Image URL
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://… or /images/example.webp"
          />
        </label>
        {imageUrl ? <img className="admin-preview-img" src={imageUrl} alt="" /> : null}
        <label>
          Body
          <textarea value={body} onChange={(e) => setBody(e.target.value)} required />
        </label>
        <p className="admin-muted">
          Status:{" "}
          <span className={`admin-badge ${status === "published" ? "is-published" : "is-draft"}`}>{status}</span>
        </p>
        {message ? <p>{message}</p> : null}
        <div className="admin-actions">
          <button type="button" className="admin-btn admin-btn-primary" disabled={busy} onClick={saveDraft}>
            Save draft
          </button>
          <button type="button" className="admin-btn" disabled={busy || !postId} onClick={() => publish("publish")}>
            Publish
          </button>
          <button type="button" className="admin-btn" disabled={busy || !postId} onClick={() => publish("unpublish")}>
            Unpublish
          </button>
          {slug ? (
            <Link className="admin-btn" href={previewHref} target="_blank" rel="noreferrer">
              Preview
            </Link>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="admin-card">{children}</div>;
}