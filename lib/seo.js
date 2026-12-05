import { site } from '@/lib/site';
import { images } from '@/lib/images';

// Head tags for one page. Each page names its own address (canonical link and og:url)
// on the current domain and has its own share picture, as on the old site.
// `path` is the page address without the domain, for example '/about'.
// Articles pass type 'article' and their publish date.
export function pageMetadata({ title, description, path, image = images.ogHome, type = 'website', publishedTime }) {
  const fullTitle = `${title} - ${site.name}`;

  return {
    // Written out in full so every page, Home included, is titled "Page - Rai Cement" as on the old site.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: 'en_US',
      images: [{ url: image }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image' },
  };
}
