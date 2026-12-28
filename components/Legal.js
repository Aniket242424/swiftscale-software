import Nav from './Nav';
import { Footer } from './Contact';
import { COMPANY } from '@/lib/site';

export default function Legal({ title, intro, parts }) {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="page-top legal">
          <div className="wrap">
            <h1>{title}</h1>
            <p className="where">Last updated May 15, 2026</p>
            <p>{intro}</p>
            {parts.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}
            <h2>Contact</h2>
            <p>Questions, or a request about your data? Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
          </div>
        </section>
        <section className="dark navy"><Footer /></section>
      </main>
    </>
  );
}
