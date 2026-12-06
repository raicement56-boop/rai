// Full-width photo at the top of a page. The header floats over it.
//   variant: 'home' | 'about' | 'projects' | 'commercial' | 'environment' | 'articles' (sets the height)
//   title:   optional heading shown over the photo (Home has none)
export default function PageHero({ variant, image, title, violet = false }) {
  return (
    <section className={`hero hero--${variant}`} style={{ backgroundImage: `url(${image})` }}>
      {title ? <h1 className={`hero__title${violet ? ' hero__title--violet' : ''}`}>{title}</h1> : null}
    </section>
  );
}
