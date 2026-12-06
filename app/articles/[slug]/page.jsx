import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaBand from '@/components/CtaBand';
import { WhatsAppIcon } from '@/components/Icons';
import { site, whatsappLink } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';
import { getAllArticles, getArticle, formatDate } from '@/lib/articles';

// Only the articles that exist as files get a page; any other address shows the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: `/articles/${article.slug}`,
    image: article.image,
    type: 'article',
    publishedTime: article.date,
  });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const shareHref = `https://wa.me/?text=${encodeURIComponent(`${article.title} ${site.url}/articles/${article.slug}`)}`;
  const askHref = whatsappLink(`Hello Rai Cement, I read your article "${article.title}" and have a question.`);

  return (
    <>
      <article className="article">
        <div className="article__box">
          <Link className="article__cat" href="/articles">
            Rai Cement
          </Link>
          <h1 className="article__title">{article.title}</h1>
          <p className="article__meta">{formatDate(article.date)} &middot; Rai Cement</p>

          <img className="article__cover" src={article.image} alt={article.imageAlt} />

          <div className="article__body" dangerouslySetInnerHTML={{ __html: article.html }} />

          <div className="article__actions">
            <a className="btn btn--outline" href={shareHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Share on WhatsApp
            </a>
            <a className="btn btn--whatsapp" href={askHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Ask Rai Cement on WhatsApp
            </a>
          </div>

          <nav className="article__nav" aria-label="More articles">
            <div className="article__nav-prev">
              {article.previous ? (
                <Link href={`/articles/${article.previous.slug}`}>&larr; {article.previous.title}</Link>
              ) : null}
            </div>
            <div className="article__nav-all">
              <Link href="/articles">Back to articles</Link>
            </div>
            <div className="article__nav-next">
              {article.next ? <Link href={`/articles/${article.next.slug}`}>{article.next.title} &rarr;</Link> : null}
            </div>
          </nav>
        </div>
      </article>

      <CtaBand
        heading="Need Help With Choosing Quality Cement? We Are Experts!"
        label="Contact Us"
        href="/contact"
        tone="grey"
      />
    </>
  );
}
