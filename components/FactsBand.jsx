import Counter from './Counter';
import { images } from '@/lib/images';

// "Incredible Facts" band: the same block appears on Home and About.
export default function FactsBand({ boldNameOnly = false }) {
  // On the live Home page this whole paragraph is bold; on About only the company name is.
  const innovative =
    ' takes pride in how fast it provides creative solutions to its clients. Our clients and stakeholders have confidence in us they include: masons, engineers, architects, and individual non-stage players.';

  return (
    <section
      className="facts"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.51), rgba(0, 0, 0, 0.51)), url(${images.factsBg})`,
      }}
    >
      <div className="box">
        <div className="facts__top">
          <div>
            <p className="facts__kicker">Incredible Facts</p>
            <h2 className="facts__title">Numbers Speak For Themselves</h2>
          </div>
          <div className="facts__counter">
            <Counter to={150} suffix="+" />
            <p className="facts__counter-label">Channel Partners</p>
          </div>
        </div>

        <hr className="facts__rule" />

        <p className="facts__statement">
          Quality Comes First! We Make Sure That Every Minute Detail Is Looked Into While Manufacturing Even The
          Smallest Product In our Product Range. Our Focus Is 100% On Client Needs And Satisfaction.
        </p>

        <div className="facts__cols">
          <div>
            <h3>Innovative Solutions</h3>
            <p>
              <strong>Rai cement limited</strong>
              {boldNameOnly ? innovative : <strong>{innovative}</strong>}
            </p>
          </div>
          <div>
            <h3>Quality Assurance</h3>
            <p>
              <strong>
                Why use our products? Our advantages include; quality adherence, maintaining sensitive delivery
                schedules, fair pricing and efficient after-sales services. Our products play a major role when it
                comes to building public infrastructure.
              </strong>
            </p>
          </div>
          <div>
            <h3>Simplifying construction, with quality and pocket-friendly products.</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
