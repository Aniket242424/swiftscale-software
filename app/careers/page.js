import Nav from '@/components/Nav';
import World from '@/components/World';
import Motion from '@/components/Motion';
import Form from '@/components/Form';
import { Words } from '@/components/Text';
import { Footer } from '@/components/Contact';
import { ROLES } from '@/lib/site';

export const metadata = {
  title: 'Careers',
  description: 'Open engineering roles at SwiftScale Software in Pune: test automation, AI systems, full-stack, cloud and mobile.',
  alternates: { canonical: '/careers' },
};

export default function Careers() {
  return (
    <>
      <World />
      <Motion />
      <Nav />
      <main id="main">
        <section className="page-top careers-top">
          <div className="spot careers-spot" data-form="people" />
          <div className="up wrap"><h1>Build the product, and own how it is built.</h1><p>We work together in Pune when it helps and from home when you need to focus. You design things end to end, alongside the founders.</p></div>
        </section>
        <section className="roles">
          <div className="up wrap">
            <Words>Open roles</Words>
            <ul data-rows="">
              {ROLES.map((r) => (
                <li key={r.title}><h3>{r.title}</h3><div><p className="where">{r.where}</p><p>{r.text}</p><p className="tools">{r.stack}</p></div></li>
              ))}
            </ul>
          </div>
        </section>
        <section className="dark navy contact" id="apply">
          <div className="up wrap contact-in"><div><Words>Apply in five minutes.</Words><p>Share a link to your CV, GitHub or portfolio, and tell us about something hard you worked through.</p></div><Form kind="apply" /></div>
          <div className="up"><Footer /></div>
        </section>
      </main>
    </>
  );
}
