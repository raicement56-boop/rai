import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import { getAllArticles } from '@/lib/articles';

// How many of the newest articles show on the home page. Change this number to show more or fewer.
const SHOWN = 3;

// "Latest Articles & News" at the end of the home page. It fills itself from the article files,
// so a new article appears here automatically when it is one of the newest.
export default function LatestArticles() {
  const articles = getAllArticles().slice(0, SHOWN);
  if (articles.length === 0) return null;

  return (
    <section className="latest">
      <div className="box">
        <div className="latest__head">
          <h2 className="latest__title">Latest Articles &amp; News</h2>
          <Link className="latest__all" href="/articles">
            View all articles &rarr;
          </Link>
        </div>

        <div className="articles__grid">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} as="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}
