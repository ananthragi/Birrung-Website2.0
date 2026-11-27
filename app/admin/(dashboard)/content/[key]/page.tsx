import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { ContentEditor } from "@/components/admin/content-editor";
import {
  BLOG_INDEX_KEY,
  HOME_KEY,
  contentDocToFields,
  defaultHomeFields,
  defaultIndustryFields,
  homeContentFromDoc,
  industryContentLabel,
} from "@/lib/cms";
import { getContentDocument, parseContentJson } from "@/lib/db/content";
import { homeEditorSections } from "@/lib/home-editor-fields";
import { industryBySlug } from "@/lib/industries";

const blogFields = [
  { key: "title", label: "Page title" },
  { key: "lede", label: "Intro", multiline: true, rows: 6 },
];

const industryFields = [
  { key: "pageTitle", label: "Meta / SEO title" },
  { key: "eyebrow", label: "Eyebrow" },
  { key: "title", label: "Hero title" },
  { key: "lede", label: "Hero intro", multiline: true, rows: 8 },
];

export default async function AdminContentEditPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const docKey = decodeURIComponent(key);
  const doc = await getContentDocument(docKey).catch(() => null);

  if (docKey === HOME_KEY) {
    const initial = doc ? homeContentFromDoc(parseContentJson(doc.draft_json)) : defaultHomeFields();
    return (
      <AdminShell title="Edit home page" path="/admin/content" wide>
        <ContentEditor docKey={docKey} label="Home" sections={homeEditorSections} initial={initial} />
      </AdminShell>
    );
  }

  if (docKey === BLOG_INDEX_KEY) {
    const initial = doc
      ? contentDocToFields(doc)
      : { title: "Field notes", lede: "A few things customers already tell us, gathered in one place." };
    return (
      <AdminShell title="Edit blog index" path="/admin/content" wide>
        <ContentEditor docKey={docKey} label="Blog index" fields={blogFields} initial={initial} />
      </AdminShell>
    );
  }

  if (docKey.startsWith("industry:")) {
    const slug = docKey.replace("industry:", "");
    const industry = industryBySlug(slug);
    if (!industry) notFound();
    const initial = doc ? contentDocToFields(doc) : defaultIndustryFields(industry);
    return (
      <AdminShell title={industryContentLabel(slug, industry.label)} path="/admin/content" wide>
        <ContentEditor
          docKey={docKey}
          label={industryContentLabel(slug, industry.label)}
          fields={industryFields}
          initial={initial}
        />
      </AdminShell>
    );
  }

  notFound();
}
