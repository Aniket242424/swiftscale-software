import { Words } from './Text';
import { WAYS } from '@/lib/site';

export default function Ways() {
  return (
    <section className="ways-in">
      <div className="up wrap">
        <Words>Three ways to work with us</Words>
        <ul data-rows="">{WAYS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </div>
    </section>
  );
}
