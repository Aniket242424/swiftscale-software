'use client';
import useSteps from './useSteps';
import { SERVICES } from '@/lib/site';

export default function Services() {
  const [ref, s, go] = useSteps(SERVICES.length);
  return (
    <section id="services" className="services" ref={ref}>
      <div className="svc-pin wrap">
        <div className="spot svc-spot" data-form={SERVICES[s].form} />
        <div className="up svc-copy">
          <h2>We also build for other teams</h2>
          <ul>
            {SERVICES.map((x, i) => (
              <li key={x.name} className={i === s ? 'on' : ''}>
                <h3><button type="button" onClick={() => go(i)} aria-current={i === s ? 'step' : undefined}>{x.name}</button></h3>
                <div><div><p>{x.text}</p><p className="tools">{x.tools}</p></div></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
