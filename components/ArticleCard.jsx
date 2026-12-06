import Link from 'next/link';
import { formatDate } from '@/lib/articles';

// One article card. It is used on the Articles page and in "Latest Articles & News" on the home page.
// `as` is the heading level of the title: 'h2' on the Articles page, 'h3' under a section heading.
export default function ArticleCard({ article, as: Title = 'h2' }) {
  const href = `/articles/${article.slug}`;

  return (
    <article className="post-card">
      <Link className="post-card__media" href={href} tabIndex={-1} aria-hidden="true">
        <img src={article.image} alt="" loading="lazy" />
      </Link>
      <div className="post-card__body">
        <p className="post-card__meta">
          <span className="post-card__tag">Rai Cement</span>
          <span className="post-card__date">{formatDate(article.date)}</span>
        </p>
        <Title className="post-card__title">
          <Link href={href}>{article.title}</Link>
        </Title>
        <p className="post-card__excerpt">{article.summary}</p>
        <Link className="post-card__more" href={href}>
          Read more &rarr;
        </Link>
      </div>
    </article>
  );
}
