import Nav from './Nav';
import { Footer } from './Contact';
import { COMPANY } from '@/lib/site';

/* A part is [heading, text]. Text is a string, or an array of strings and { list: [...] }. */
export default function Legal({ title, updated, intro, parts }) {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="page-top legal">
          <div className="wrap">
            <h1>{title}</h1>
            <p className="where">Last updated {updated}</p>
            <p>{intro}</p>
            {parts.map(([h, t]) => <div key={h}><h2>{h}</h2>{[t].flat().map((x) => (x.list ? <ul key={x.list[0]}>{x.list.map((l) => <li key={l}>{l}</li>)}</ul> : <p key={x}>{x}</p>))}</div>)}
            <h2>Contact</h2>
            <p>Questions, or a request about your data? Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
          </div>
        </section>
        <section className="dark navy"><Footer /></section>
      </main>
    </>
  );
}
