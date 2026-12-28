import Nav from '@/components/Nav';
import World from '@/components/World';
import Motion from '@/components/Motion';
import Form from '@/components/Form';
import { Words } from '@/components/Text';
import { Footer } from '@/components/Contact';
import { COMPANY } from '@/lib/site';

export const metadata = {
  title: 'Student projects',
  description: 'Final year project help for engineering and computer science students: development, documentation, code walkthroughs, presentation practice and an internship with certificate, from ₹20,000.',
  alternates: { canonical: '/student-projects' },
};

const HELP = [
  ['The build', 'A working application with its full source code, database and APIs, and a clean interface.'],
  ['The documentation', 'System design, technical documentation, a user manual and an installation guide.'],
  ['The understanding', 'We walk you through the code and the architecture until you can explain every part of it yourself.'],
  ['The presentation', 'Slide templates, demo preparation and practice for the questions you will be asked.'],
  ['The internship', 'You do an internship with us as part of your project, and get an internship certificate when you complete it.'],
];
const PRICES = [
  ['Basic', '₹20,000 to ₹25,000', 'Simple applications with the core features.', 'Expense tracker, library management, weather app, resume builder', 'Basic documentation, code explanation and 1 month of help after delivery'],
  ['Standard', '₹30,000 to ₹35,000', 'More features, with a database behind them.', 'Event management, blood donation portal, movie recommendations, house price prediction', 'Full documentation, code walkthrough and 2 months of help after delivery'],
  ['Advanced', '₹45,000 to ₹50,000', 'AI, machine learning or real-time features.', 'Smart parking, e-learning portal, AI chatbot, secure file sharing', 'Full documentation, detailed walkthrough, presentation support and 3 months of help after delivery'],
];

export default function StudentProjects() {
  return (
    <>
      <World />
      <Motion />
      <Nav />
      <main id="main">
        <section className="page-top careers-top">
          <div className="spot page-spot" data-form="cap" />
          <div className="up wrap">
            <h1>A final year project you can explain.</h1>
            <p>We help students in India build a real application, document it, and understand it well enough to defend it.</p>
            <div className="actions"><a className="btn" href="#start">Tell us your idea</a><a className="btn line-btn" href="#pricing">See prices</a></div>
          </div>
        </section>
        <section className="roles">
          <div className="up wrap">
            <Words>What we help with</Words>
            <ul data-rows="">{HELP.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section>
        <section className="plain" id="pricing">
          <div className="up wrap">
            <Words>What it costs</Words>
            <ul className="prices" data-rows="">
              {PRICES.map(([t, p, d, eg, inc]) => (
                <li key={t}><div><h3>{t}</h3><p className="price">{p}</p></div><div><p>{d}</p><p>{inc}.</p><p className="tools">For example: {eg}</p></div></li>
              ))}
            </ul>
            <p className="promise">If you are not happy with the quality, we redo the work or refund you. Every project includes the internship and its certificate. Students who do well may also be offered a paid internship on real client projects.</p>
          </div>
        </section>
        <section className="dark navy contact" id="start">
          <div className="up wrap contact-in">
            <div><Words>What are you building?</Words><p>Send us what you have, even if it is one sentence. We reply within 24 hours.</p><ul className="ways"><li><a href={COMPANY.studentWhatsapp} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></li></ul></div>
            <Form kind="student" />
          </div>
          <div className="up"><Footer /></div>
        </section>
      </main>
    </>
  );
}
