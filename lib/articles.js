import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

// Every article is one text file in content/articles (see UPDATING.md).
// The file name becomes the web address: how-to-store-cement.md -> /articles/how-to-store-cement
const dir = path.join(process.cwd(), 'content', 'articles');
const required = ['title', 'date', 'summary', 'image', 'imageAlt'];

// Reads the header (key: value lines between two --- lines) and the text under it.
function parse(file, source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: the file must start with a header between two --- lines.`);

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(':');
    if (!line.trim() || colon === -1) continue;
    data[line.slice(0, colon).trim()] = line
      .slice(colon + 1)
      .trim()
      .replace(/^(["'])(.*)\1$/, '$2');
  }

  for (const key of required) {
    if (!data[key]) throw new Error(`${file}: the header is missing "${key}".`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    throw new Error(`${file}: "date" must look like 2026-12-03.`);
  }

  return { data, body: match[2].trim() };
}

// Newest first. Articles with the same date follow their "order" number (lowest first).
function readAll() {
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.md') && !name.startsWith('_'))
    .map((name) => {
      const { data, body } = parse(name, fs.readFileSync(path.join(dir, name), 'utf8').replace(/^\uFEFF/, ''));
      return {
        slug: name.replace(/\.md$/, ''),
        title: data.title,
        date: data.date,
        summary: data.summary,
        image: data.image,
        imageAlt: data.imageAlt,
        order: Number(data.order) || 999,
        body,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order || a.title.localeCompare(b.title));
}

export function getAllArticles() {
  return readAll();
}

export function getArticle(slug) {
  const articles = readAll();
  const index = articles.findIndex((article) => article.slug === slug);
  if (index === -1) return null;

  const article = articles[index];
  // Tables get a wrapper so they scroll sideways on phones instead of breaking the page.
  const html = marked
    .parse(article.body)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');

  return { ...article, html, previous: articles[index - 1] || null, next: articles[index + 1] || null };
}

export function formatDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
