import PageHero from '@/components/PageHero';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Commercial',
  description:
    'Rai Cement distribution network, fleet and customers: how Rai Cement supports major construction projects across the region.',
  path: '/commercial',
  image: images.commercialMasons,
});

export default function CommercialPage() {
  return (
    <>
      <PageHero variant="commercial" image={images.heroCommercial} title="commercial" />

      <section className="commercial-intro">
        <div className="box">
          <h2 className="commercial-intro__title">Highest Degree of Quality and Standardization</h2>
          <div className="commercial-intro__text">
            <p>
              Rai cement limited in the shortest period of time has become a force to reckon with in the
              geographical area of operation. Today it enjoys the customers and stake holder’s confidence at the
              highest level which includes Masons, Engineers, architects, and individual non-stage players. The
              distribution channels across the areas totals to approximate 250 traders alone selling Rai cement
              products making it one of the major products sold across the counter. It also enables the customers to
              have an easy access to Rai cement products from the place of living or construction sites.
            </p>
            <p>
              In Rai cement limited we value the customer most and work 24/7 to ensure continuity in the projects.
              Rai cement is a major player when it comes to major projects may it be multi-storey buildings, Roads
              construction and dams all over the region one may find Rai cement products in use which is testimony
              to quality adherence, fair pricing, maintaining sensitive deliver schedules backed up by efficient
              after sales service.
            </p>
          </div>
        </div>
      </section>

      <section className="commercial-grid">
        <div className="box">
          <div className="commercial-grid__inner">
            <div className="commercial-grid__col commercial-grid__col--1">
              <div className="commercial-grid__text">
                <h3 className="commercial-grid__heading">Quality</h3>
                <p className="commercial-grid__para">
                  Our high quality cement have made major contribution to various infrastructural development in
                  Kenya and particulary in the Western part of the country for the five years that we have been in
                  service, creating high-performance products that are durable, easy to use, respond to clients’
                  expectations and anticipate future needs
                </p>
              </div>
              <img
                className="commercial-grid__image"
                style={{ height: 412 }}
                src={images.commercialMasons}
                alt="Masons laying blocks on a building site"
                loading="lazy"
              />
            </div>

            <div className="commercial-grid__col commercial-grid__col--2">
              <img
                className="commercial-grid__image"
                style={{ height: 339 }}
                src={images.commercialPort}
                alt="Container port with ships and cranes"
                loading="lazy"
              />
              <div className="commercial-grid__text">
                <h3 className="commercial-grid__heading">Fleet</h3>
                <p className="commercial-grid__para">
                  We boast of our large fleet of delivery trucks always on the road to delivery cement to our
                  esteemed customers. We understand the demands of commercial activities and that is why we take our
                  logistics very seriously. We have a team of dedicated drivers, engineers and mechanics ready to
                  always ensure we work 24/7 in delvery.
                </p>
              </div>
            </div>

            <div className="commercial-grid__col commercial-grid__col--3">
              <div className="commercial-grid__text">
                <h3 className="commercial-grid__heading">Customer Satisfaction</h3>
                <p className="commercial-grid__para">
                  We closely and regularly monitor our products to maintain the highest standards of quality
                  consistence and strength. These are achieved through constantly reviewing and improving our
                  production processes to ensure optimal efficiency, with the lowest possible impact on product
                  quality and the environment.
                </p>
              </div>
              <img
                className="commercial-grid__image"
                style={{ height: 375 }}
                src={images.commercialBuilding}
                alt="A multi-storey building under construction"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="commercial-map">
        <div className="box">
          <iframe
            className="commercial-map__frame"
            title="RAI CEMENT DISTRIBUTION NETWORK"
            src="https://www.google.com/maps/d/embed?mid=18I6Ku2UYMPG2jCTF2pC5ELGNIAPb1Uh4&ehbc=2E312F"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
