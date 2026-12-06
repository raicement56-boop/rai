import CtaBand from '@/components/CtaBand';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Products',
  description:
    'Rai Cement DUMU range: CEM-IV (B)/P-32.5N, CEM-II ULTRA and CEM-I ULTRA PLUS, with their applications.',
  path: '/products',
  image: images.bagBlue,
});

// The Certifications block that sits between the quality rows and the banner on the
// live site is left out for now, while the certificates are being updated.

const products = [
  {
    accent: '#4676b9',
    name: 'CEM-IV (B)/P-32.5N',
    description:
      'DUMU 32.5N (CEM-IV) is a normal standard strength cement for general-purpose with wide usage from general construction. It has low heat of hydration in mass concrete with long term durability and low carbon footprint. It is resistance to aggressive chemical attack and best product for waterlogged sites.',
    applications: [
      'Mortar for brick laying and plastering tiling suspended slabs and staircases.',
      'Plastering and domestic house construction.',
      'Casting, walls, girdles, paving slabs, pavement slabs, blocks etc.',
      'Items made of normal and reinforced concrete in environments with low and moderate aggressiveness',
    ],
    closing:
      'The physical and chemical composition of this product is carefully controlled to ensure consistent performance in the strength as per cement class 32.5N specifications requirements.',
    image: images.bagBlue,
    alt: 'Blue Rai Cement DUMU 32.5 bag',
  },
  {
    accent: '#ff0000',
    name: 'CEM- II ULTRA',
    description: 'DUMU ULTRA 42.5 is a high strength class cement.',
    applications: [
      'Prestressed and posttensioned concrete for foundations, Road works, columns, beams, slabs, girdles, bearing walls, windmill foundations, railway stopers high rise structures.',
      'Special floor screeds and mortars.',
      'Precast elements made of normal and reinforced concrete, used for repairs in civil and industrial works, fillings, coating etc.',
    ],
    closing:
      'The physical and chemical composition of this product is carefully controlled to ensure consistent performance in the strength as per cement class 42.5 CEM-II specifications requirements.',
    image: images.bagRed,
    alt: 'Red Rai Cement DUMU Ultra bag',
  },
  {
    accent: '#ffa51e',
    name: 'CEM - I -ULTRA PLUS',
    description:
      'DUMU ULTRA PLUS 42.5 is a high strength class cement with early strength development and rapid hardening enhancing early DE-molding in concrete and large precast applications, best for specialized concrete applications.',
    applications: [
      'Bridge constructions',
      'Prestressed concrete, shotcrete, shaft constructions, concrete roads reinforced concrete for foundations, columns, beams, slabs, girdles, bearing walls etc.',
      'Precast elements made of normal and reinforced concrete, used for repairs in civil and industrial works, fillings, coating etc.',
      'Special floor screeds and mortars',
    ],
    closing:
      'The physical and chemical composition of this product is carefully controlled to ensure consistent performance in the strength as per cement class 42.5 specifications requirements.',
    image: images.bagOrange,
    alt: 'Orange Rai Cement DUMU Ultra Plus bag',
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="page-start">
        <div className="box">
          <h1 className="page-title">Our Products!</h1>

          {products.map((product) => (
            <article className="product" key={product.name} style={{ '--accent': product.accent }}>
              <div className="product__text">
                <hr className="product__rule" />
                <h2 className="product__name">{product.name}</h2>
                <p className="product__desc">{product.description}</p>
                <h3 className="product__apps">Applications.</h3>
                <ol className="product__list">
                  {product.applications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
                <p className="product__closing">{product.closing}</p>
              </div>
              <div className="product__media">
                <img src={product.image} alt={product.alt} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="quality">
        <h2 className="quality__title">
          Remarkable Quality Control and Standardization Remains a Constant Factor.
        </h2>

        <div className="box">
          <div className="quality__row">
            <div className="quality__copy">
              <h3 className="quality__heading">Remarkable quality and standard</h3>
              <p className="quality__para">
                All our products across all ranges have been tested and certified by the Kenya Bureau of Standards
                (KEBS). We have strict quality control to ensure we meet our clients’ needs.
              </p>
            </div>
            <img
              src={images.qualityLab}
              alt="Quality control and assurance at the Rai Cement laboratory"
              loading="lazy"
            />
          </div>

          <div className="quality__row quality__row--flip">
            <img
              src={images.qualityPlant}
              alt="The plant control room, ensuring operations run smoothly"
              loading="lazy"
            />
            <div className="quality__copy">
              <h3 className="quality__heading">Health And Safety Measures</h3>
              <p className="quality__para">
                We have put in place health and safety precautions to minimize the levels of accidents while working.
                This ensures our employees work efficiently to give top-notch products.
              </p>
            </div>
          </div>
        </div>
      </section>

      <img
        className="banner"
        src={images.banner}
        alt="Stands up to the test of time! DUMU Blue 32.5N, DUMU Ultra and DUMU Ultra Plus bags"
        loading="lazy"
      />

      <CtaBand
        heading="Need Help With Cement That Stands Up strong? We Are Experts!"
        href="/contact"
        tone="grey"
        wide
      />
    </>
  );
}
