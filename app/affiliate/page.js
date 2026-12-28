import Nav from '@/components/Nav';
import World from '@/components/World';
import Motion from '@/components/Motion';
import Form from '@/components/Form';
import { Words } from '@/components/Text';
import { Footer } from '@/components/Contact';

export const metadata = {
  title: 'Sales partner program',
  description: 'Part-time, remote sales associate role with SwiftScale Software: ₹3,000 a month plus a fixed commission on every project you bring in.',
  alternates: { canonical: '/affiliate' },
};

const RATES = [
  ['₹3,000', 'Student projects', 'Worth ₹20,000 to ₹50,000. A good fit if you know other students.'],
  ['₹5,000', 'Websites', 'Worth ₹25,000 to ₹1,00,000. A good fit if you know local businesses.'],
  ['₹8,000', 'Custom software', 'Worth ₹1,00,000 and up. A good fit if you have sold to companies before.'],
];
const JOB = [
  ['What you do', 'Find businesses that need a website or software, get in touch by phone or social media, explain what we build, and pass the good leads to our team.'],
  ['What you need', '12th pass, clear communication, a smartphone with internet, and 3 to 4 hours a day.'],
  ['Where and when', 'Fully remote, from anywhere in India, at hours you choose. We train you on our services and stay on hand.'],
  ['How we hire', 'Two calls. First 15 to 20 minutes about you and your availability, then 30 minutes working through sales situations.'],
];

export default function Affiliate() {
  return (
    <>
      <World />
      <Motion />
      <Nav />
      <main id="main">
        <section className="page-top careers-top">
          <div className="spot page-spot" data-form="link" />
          <div className="up wrap">
            <h1>Know someone who needs software?</h1>
            <p>Join us as a part-time sales associate. You earn ₹3,000 every month, plus a fixed commission on each project you bring in.</p>
            <div className="actions"><a className="btn" href="#apply">Apply</a><a className="btn line-btn" href="#pay">See the pay</a></div>
          </div>
        </section>
        <section className="roles" id="pay">
          <div className="up wrap">
            <Words>Commission per project</Words>
            <ul className="prices" data-rows="">{RATES.map(([p, t, d]) => <li key={t}><p className="rate">{p}</p><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
            <p className="promise">This is on top of the monthly ₹3,000. Commission is paid within 7 days of the project being completed, with no minimum and no deductions.</p>
          </div>
        </section>
        <section className="plain">
          <div className="up wrap">
            <Words>The job</Words>
            <ul data-rows="">{JOB.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section>
        <section className="dark navy contact" id="apply">
          <div className="up wrap contact-in"><div><Words>Apply from your phone.</Words><p>Share a link to your CV or LinkedIn. We contact applicants within 48 hours.</p></div><Form kind="affiliate" /></div>
          <div className="up"><Footer /></div>
        </section>
      </main>
    </>
  );
}
