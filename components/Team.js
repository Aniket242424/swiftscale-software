import { Roll, Words } from './Text';
import { TEAM } from '@/lib/site';

export default function Team() {
  return (
    <section id="team" className="team">
      <div className="spot team-spot" data-form="people" />
      <div className="up">
        <div className="wrap team-head">
          <Words>You work with the people who write the code.</Words>
          <p>We are a small team in Pune, led by our four <span className="nb">co-founders</span>.</p>
        </div>
        <ul className="people" data-rows="">
          {TEAM.map((m) => (
            <li key={m.name} className={`roll-on ${m.slab ? `slab ${m.slab}` : ''}`}>
              <div className="who"><h3><Roll>{m.name}</Roll></h3><p>{m.role}</p></div>
              <p className="bio">{m.bio}</p>
              <blockquote>{m.slab ? <Words as="p">{`“${m.quote}”`}</Words> : <p>“{m.quote}”</p>}</blockquote>
            </li>
          ))}
        </ul>
        <p className="wrap hiring">We are hiring engineers in Pune. <a href="/careers">See open roles</a></p>
      </div>
    </section>
  );
}
