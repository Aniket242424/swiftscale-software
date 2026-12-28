import Mark from './Mark';
import { Ink } from './Text';

export default function Opening() {
  return (
    <>
      <section className="hero">
        <div className="spot hero-spot" data-form="bird"><Mark className="fallback" /></div>
        <div className="up hero-copy">
          <h1>
            {['We build AI', 'for the work', 'nobody gets to.'].map((l, i) => (
              <span className="line" key={l}><span style={{ '--i': i }}>{l} </span></span>
            ))}
          </h1>
          <div className="hero-foot">
            <p>SwiftScale is a product engineering company in Pune. Our newest product, AppealDesk, helps US medical billing teams appeal denied insurance claims.</p>
            <div className="actions">
              <a className="btn" href="#appealdesk">See AppealDesk</a>
              <a className="btn line-btn" href="#contact">Talk to us</a>
            </div>
          </div>
        </div>
      </section>
      <section className="statement">
        <div className="up wrap">
          <Ink>Every team has work that matters and keeps getting left, because it is slow and has to be exact. We build software that does the slow part, shows where every answer came from, and leaves the decision to a person.</Ink>
        </div>
        <div className="spot ribbon-spot" data-form="ribbon" />
      </section>
    </>
  );
}
