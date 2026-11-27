import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import { loadEnvLocal } from "./load-env-local.mjs";

loadEnvLocal();

const staticPosts = [
  {
    slug: "fifty-screens-in-a-week",
    title: "Fifty screens in a week",
    body: "Aref Aasi’s team deployed 50 retail screens in under a week, from the same dashboard.",
  },
  {
    slug: "use-the-televisions-you-have",
    title: "Use the televisions you have",
    body: "Birrung plays on smart devices you already own. No proprietary player is required.",
  },
  {
    slug: "breakfast-then-lunch-then-dinner",
    title: "Breakfast, then lunch, then dinner",
    body: "Dayparts change the screen on a schedule, without someone standing at the display.",
  },
];

const blogIndex = {
  doc_key: "blog:index",
  label: "Blog index",
  draft: {
    title: "Field notes",
    lede: "A few things customers already tell us, gathered in one place.",
  },
};

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@birrung.com.au";
  const password = process.env.ADMIN_PASSWORD ?? "changeme-now";
  const database = process.env.MYSQL_DATABASE ?? "birrung";

  const connection = await mysql.createConnection({
    host: process.env.MYSQL_HOST ?? "127.0.0.1",
    port: Number(process.env.MYSQL_PORT ?? "3306"),
    user: process.env.MYSQL_USER ?? "root",
    password: process.env.MYSQL_PASSWORD ?? "",
    database,
  });

  const hash = await bcrypt.hash(password, 12);
  await connection.execute(
    `INSERT INTO admins (email, password_hash) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
    [email.toLowerCase(), hash],
  );

  for (const post of staticPosts) {
    await connection.execute(
      `INSERT INTO blog_posts (slug, title, body, status, published_at)
       VALUES (?, ?, ?, 'published', CURRENT_TIMESTAMP)
       ON DUPLICATE KEY UPDATE title = VALUES(title), body = VALUES(body)`,
      [post.slug, post.title, post.body],
    );
  }

  await connection.execute(
    `INSERT INTO content_documents (doc_key, label, draft_json, published_json)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE label = VALUES(label)`,
    [
      blogIndex.doc_key,
      blogIndex.label,
      JSON.stringify(blogIndex.draft),
      JSON.stringify(blogIndex.draft),
    ],
  );

  await connection.end();
  console.log(`Seeded admin ${email}, blog posts, and blog index content.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});