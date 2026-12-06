import Link from 'next/link';

// The call-to-action band that closes Home, About, Products and Projects.
//   tone    'white' | 'grey'    band colour
//   variant 'slab'  | 'sans'    heading style (Projects uses the bold sans one)
//   wide    true gives the heading a 70% column instead of 80%
export default function CtaBand({ heading, label = 'Learn More', href, tone = 'white', variant = 'slab', wide = false }) {
  const classes = ['cta', `cta--${tone}`, `cta--${variant}`, wide ? 'cta--wide' : ''].filter(Boolean).join(' ');

  return (
    <section className={classes}>
      <div className="cta__inner">
        <h2 className="cta__heading">{heading}</h2>
        <div className="cta__action">
          <Link className="cta__button" href={href}>
            {label}
          </Link>
        </div>
      </div>
    </section>
  );
}
