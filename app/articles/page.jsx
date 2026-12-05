import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';
import { getAllArticles, formatDate } from '@/lib/articles';

export const metadata = pageMetadata({
  title: 'Articles',
  description:
    'Practical guides from Rai Cement: choosing cement, storing it, mixing, curing and checking a delivery.',
  path: '/articles',
  image: images.articlesBanner,
});

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <>
      <PageHero variant="articles" image={images.articlesBanner} title="Articles" />

      <section className="articles">
        <div className="box">
          <p className="articles__intro">Practical guides, product knowledge and updates from Rai Cement.</p>

          <div className="articles__grid">
            {articles.map((article) => {
              const href = `/articles/${article.slug}`;
              return (
                <article className="post-card" key={article.slug}>
                  <Link className="post-card__media" href={href} tabIndex={-1} aria-hidden="true">
                    <img src={article.image} alt="" loading="lazy" />
                  </Link>
                  <div className="post-card__body">
                    <p className="post-card__meta">Rai Cement &middot; {formatDate(article.date)}</p>
                    <h2 className="post-card__title">
                      <Link href={href}>{article.title}</Link>
                    </h2>
                    <p className="post-card__excerpt">{article.summary}</p>
                    <Link className="post-card__more" href={href}>
                      Read more &rarr;
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Need Help With Choosing Quality Cement? We Are Experts!"
        label="Contact Us"
        href="/contact"
        tone="grey"
      />
    </>
  );
}
