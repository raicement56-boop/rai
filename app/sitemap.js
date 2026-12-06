import { site } from '@/lib/site';
import { getAllArticles } from '@/lib/articles';

const paths = ['/', '/about', '/products', '/commercial', '/articles', '/projects', '/environment', '/contact'];

export default function sitemap() {
  const pages = paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));

  const articles = getAllArticles().map((article) => ({
    url: `${site.url}/articles/${article.slug}`,
    lastModified: new Date(`${article.date}T00:00:00Z`),
  }));

  return [...pages, ...articles];
}
