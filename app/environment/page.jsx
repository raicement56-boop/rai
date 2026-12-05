import PageHero from '@/components/PageHero';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Environment',
  description:
    'Rai Cement’s tree-growing and forest protection work, and how the company runs its facilities in an environmentally responsible way.',
  path: '/environment',
  image: images.treesA,
});

const gallery = [
  { src: images.treesA, alt: 'Tree seedlings planted in the community' },
  { src: images.treesB, alt: 'Young trees growing in a field' },
  { src: images.treesC, alt: 'A row of young trees' },
  { src: images.treesD, alt: 'Trees planted beside the road' },
];

export default function EnvironmentPage() {
  return (
    <>
      <PageHero variant="environment" image={images.heroEnvironment} title="Environment" />

      <section className="env-intro">
        <div className="box">
          <p className="env-intro__text">
            Kenya’s forests are of critical importance to the country as they support communities by providing
            much-needed ecosystems goods and services including fuelwood, herbs, air purification, water,
            eco-tourism, sports, and recreation. We continue to spearhead an urgent culture of tree growing and
            forest protection within communities to enable the conservation of sustainable livelihoods.
          </p>
        </div>
      </section>

      <section>
        <div className="box">
          <div className="env-gallery">
            {gallery.map((photo) => (
              <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="env-green">
        <div className="box">
          <div className="env-green__grid">
            <div className="env-green__head">
              <h2 className="green__title">Go Green Campaign</h2>
              <span className="accent-rule" aria-hidden="true" />
            </div>

            <div>
              <img
                className="env-green__image"
                style={{ height: 387 }}
                src={images.goingGreen}
                alt="Young trees growing at the Rai Cement site"
                loading="lazy"
              />
              <p className="env-green__text env-green__text--below">
                Operation of the company’s facilities is done in an environmentally responsible manner in compliance
                with environmental regulations and other requirements which relate to the company’s environmental
                footprint.
              </p>
            </div>

            <div>
              <p className="env-green__text env-green__text--above">
                We strive to minimize the creation of waste, wherever practicable in its operations, and the safe and
                responsible recycling, beneficial reuse, or disposal of wastes in compliance with applicable laws and
                regulations.
              </p>
              <img
                className="env-green__image"
                style={{ height: 402 }}
                src={images.nursery}
                alt="A tree nursery"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
