import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import ArticleCard from '@/components/ArticleCard';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';
import { getAllArticles } from '@/lib/articles';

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
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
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
