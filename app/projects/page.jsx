import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'Some of the projects supplied with Rai Cement: ports, hydro-dams, universities, bridges, roads and housing.',
  path: '/projects',
  image: images.projectPort,
});

// "ratio" is the shape the photo is shown in (width / height), as on the live site.
const cards = [
  {
    image: images.projectPort,
    ratio: '540 / 335',
    alt: 'Kisumu port',
    title: 'Kisumu Port Authority Projects Phase 1 & 2',
    sub: 'Port facilities Construction',
    text: 'We are dedicated towards ensuring that our cement products, meet and even exceed the required standard for port pavements and docks.',
  },
  {
    image: images.projectDam,
    ratio: '540 / 335',
    alt: 'Hydro-dam under construction near Kericho',
    title: 'VS Hydro-dam Project Near Kericho',
    sub: 'Hydro-dam Construction',
    text: 'Rai cement has patnered severally with government agencies in supplying top notch quality cement used in government hydro-dam construction projects.',
  },
  {
    image: images.projectUniversity,
    ratio: '4 / 3',
    alt: 'Multi-storey building at Koitaleel Samoei University, Nandi Hills',
    title: 'Koitaleel Samoei University (Nandi Hills)',
    sub: 'Multi-Storey Buildings',
    text: 'We are proud to the the preferred cement brand, approved, trusted and used by engineers and masons in building multi storey buildings',
  },
  {
    image: images.projectBridge,
    ratio: '4 / 3',
    alt: 'Ugunja bridge under construction',
    title: 'Sino Hydro Limited - Ugunja Bridge',
    sub: 'Bridges Construction',
    text: 'Our cement is quality guaranteed to meet the safety standards required when using cement in bridge construction projects. We are a brand you can trust.',
  },
  {
    image: images.projectRoad,
    ratio: '540 / 338',
    alt: 'Ahero-Katito road project',
    title: 'Ahero-Katito Road Project',
    sub: 'Road Industry',
    text: 'The road industry relies on a concrete foundation for the engineering monument. We have and will always express our corporate commitment to continue providing quality products to guarantee Standard Road projects.',
  },
  {
    image: images.projectHousing,
    ratio: '540 / 338',
    alt: 'Masons building with Rai Cement',
    title: 'Housing & Industrial Building Construction',
    sub: 'Masons using our high quality cement',
    text: 'Masons love using Rai products because we do not only supply, but we listen and continuously engage with them through research and development so as to always supply the product quality that is in demand in the market.',
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero variant="projects" image={images.heroProjects} title="projects" />

      <section className="projects-intro">
        <div className="box">
          <h2 className="projects-intro__title">Finding A Permanent Solution!</h2>
          <p className="projects-intro__para">
            We cater to various industries that require a high degree of quality when it comes to cement use. Our
            cement has been used in road construction projects, airports, railways, shopping malls etc. Rai cement
            limited has been involved in many road projects with international agencies be it county level, KenNHA,
            KURA, KeRRA being a partner in the growth of the nation. The technical team constantly monitors the
            projects by constant visits in the corporate and project sites giving tyhem that much needed confidence.
            We are always there.
          </p>
          <h3 className="projects-intro__sub">Some of the projects we have supplied;</h3>

          <div className="cards">
            {cards.map((card) => (
              <article className="card" key={card.title}>
                <img
                  className="card__image"
                  src={card.image}
                  alt={card.alt}
                  style={{ '--ratio': card.ratio }}
                  loading="lazy"
                />
                <h4 className="card__title">{card.title}</h4>
                <p className="card__sub">{card.sub}</p>
                <p className="card__text">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Need Help With Building Homes? We Are Experts!"
        href="/products"
        variant="sans"
        wide
      />
    </>
  );
}
