import PageHero from '@/components/PageHero';
import FactsBand from '@/components/FactsBand';
import CtaBand from '@/components/CtaBand';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Rai Cement was established in January 2017 to serve customers in the North Rift, South Rift, Nyanza and Western regions, from a plant on the Kericho-Kisumu highway.',
  path: '/about',
  image: images.humanResource,
});

export default function AboutPage() {
  return (
    <>
      <PageHero variant="about" image={images.heroAbout} title="About Us" violet />

      <section className="about-intro">
        <div className="box">
          <div className="about-intro__grid">
            <div>
              <p className="about-intro__kicker">High Quality Tactical Solutions</p>
              <h2 className="about-intro__title">Finding A Permanent Solution Is Our Ultimate Goal!</h2>
              <p className="about-intro__para">
                Rai Cement was established in January 2017 to cater to the needs and requirements of customers in the
                North Rift, South Rift, Nyanza and Western regions. Our cement manufacturer is based in Nyanza
                province along the Kericho-Kisumu highway. We are masters in manufacturing quality cement capable of
                any project! We embrace modern technology to provide quality products we ensure personalized
                attention to all our customers (approximately 250+ ).
              </p>
            </div>
            <p className="about-intro__side">
              Our goal is to bridge the supply and demand gap in the construction industry by providing quality and
              permanent solutions through our products.
            </p>
          </div>
        </div>
      </section>

      <FactsBand boldNameOnly />

      <section className="hr-row">
        <div className="hr-row__grid">
          <div>
            <h2 className="hr-row__title">Human Resource</h2>
            <p className="hr-row__para">
              Our team comprises highly experienced, motivated, qualified personnel in all departments. Our
              departments include finance and accounts, plant and technical, sales, marketing and customer service,
              quality control, administration and procurement, logistics and garage, personnel and HR, IT and
              imports. We value interpersonal relationships through work culture transformation for passivity and
              energy.
            </p>
          </div>
          <img
            className="hr-row__image"
            src={images.humanResource}
            alt="Two colleagues passing a clipboard"
            loading="lazy"
          />
        </div>
      </section>

      <CtaBand
        heading="Need Help With Choosing Quality Cement? We Are Experts!"
        label="Contact Us"
        href="/contact"
        wide
      />
    </>
  );
}
