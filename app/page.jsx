import PageHero from '@/components/PageHero';
import FactsBand from '@/components/FactsBand';
import CtaBand from '@/components/CtaBand';
import LatestArticles from '@/components/LatestArticles';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Home',
  description:
    'Rai Cement: five years of manufacturing excellence, with quality cement for the construction industry in Kenya.',
  path: '/',
  image: images.ogHome,
});

export default function HomePage() {
  return (
    <>
      <PageHero variant="home" image={images.heroHome} />

      <section className="home-intro">
        <div className="box">
          <div className="two-col">
            <div className="home-intro__text">
              <h1 className="home-intro__title">5 Years Of Manufacturing Excellence With Quality At It&apos;s Best!</h1>
              <p className="home-intro__para drop-cap">
                Rai{' '}
                <strong>
                  cement was established with a vision of supporting the construction industry, so as to bridge the
                  gap of demand and supply within a short time while ensuring high-quality standards and ethical
                  business practices.
                </strong>
              </p>
            </div>
            <img
              className="home-intro__image"
              src={images.homeIntro}
              alt="The Rai Cement plant, with its silos behind a lawn and a young tree"
            />
          </div>
        </div>
      </section>

      <FactsBand />

      <section className="deliveries">
        <div className="box">
          <div className="two-col">
            <img
              className="deliveries__image"
              src={images.deliveries}
              alt="Loaded Rai Cement trucks ready to leave the plant"
              loading="lazy"
            />
            <div className="deliveries__text">
              <h2 className="deliveries__title">Timely deliveries</h2>
              <p className="deliveries__para">
                Our fleet of delivery trucks plus the professionalism of our logistics team work round the clock to
                ensure timely, efficient and safe deliveries.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="green">
        <div className="box">
          <div className="green__grid">
            <div>
              <h2 className="green__title">Going green campaign</h2>
              <span className="accent-rule" aria-hidden="true" />
            </div>
            <img className="green__image" src={images.goingGreen} alt="Young trees growing at the Rai Cement site" loading="lazy" />
            <p className="green__para">
              We are committed to sustaining a clean and habitable environment, by following all the environmental
              regulations on manufacturing and waste disposal to ensure a green future for generations to come.
            </p>
          </div>
        </div>
      </section>

      <CtaBand heading="Start construction with quality cement. Talk to the experts!" href="/products" />

      <LatestArticles />
    </>
  );
}
