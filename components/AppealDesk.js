'use client';
import { useRef, useState } from 'react';
import { Words } from './Text';
import useSteps from './useSteps';
import { COMPANY } from '@/lib/site';

const STEPS = [
  ['It drafts the appeal', 'The letter is written from the patient’s own chart and the payer’s own medical policy. Nothing else goes in.'],
  ['Every sentence points to its source', 'The first claim opens the therapy note it came from, on the exact page.'],
  ['The reviewer can check each one', 'The second sentence rests on the physician’s note, highlighted where it matters.'],
  ['No source means no approval', 'The third sentence has nothing behind it in the chart, so the letter cannot be approved.'],
  ['A person signs it off', 'The weak sentence comes out, a reviewer approves the letter, and your team sends it.'],
];
const SOURCES = [
  null,
  ['Physical therapy note, page 2', 'Completed 6 weeks of PT; pain unchanged at 7/10.', 'Patient reports difficulty with stairs.'],
  ['Physician note, page 4', 'Conservative management exhausted.', 'Lumbar MRI ordered to evaluate radiculopathy.'],
  ['No source found', 'Nothing in the chart supports this sentence.', 'Approval is blocked until it is fixed.'],
  null,
];

// [second the scene starts, what is happening on screen]
const SCENES = [
  [0, 'The overview: every open denial, and the money it is holding up.'],
  [4, 'The queue ranks denials by money at stake and days left to file.'],
  [9, 'This $2,450 claim was refused as “not medically necessary”.'],
  [14, 'AppealDesk drafts the letter. One sentence has no source, so it turns red.'],
  [28, 'Click a sentence and the exact line in the patient’s chart opens beside it.'],
  [39, 'The weak sentence is removed and the missing document is attached.'],
  [49, 'A second person checks the letter against three questions.'],
  [59, 'Approved. The letter is locked.'],
  [64, 'Cover page, letter and evidence become one PDF, ready for the insurer.'],
];

function Film() {
  const [scene, setScene] = useState(0);
  const bar = useRef(null);
  const tick = ({ currentTarget: v }) => {
    if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
    let i = SCENES.length - 1;
    while (i > 0 && v.currentTime < SCENES[i][0]) i--;
    setScene(i);
  };
  return (
    <section className="dark green film" data-film="">
      <div className="up film-pin">
        <figure className="frame">
          <video src="/media/appealdesk.mp4" poster="/media/appealdesk.jpg" muted loop playsInline preload="none" onTimeUpdate={tick} aria-label="Screen recording of AppealDesk: opening a denied claim, drafting the appeal, checking sources and approving it" />
        </figure>
        <div className="film-note">
          <p className="caption" key={scene}>{SCENES[scene][1]}</p>
          <div className="film-bar" aria-hidden="true"><i ref={bar} /></div>
          <p>Real product, sample patient data. <a href={COMPANY.appealdeskFilm} target="_blank" rel="noopener noreferrer">Watch it with sound</a></p>
        </div>
      </div>
    </section>
  );
}

const Arrow = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15L15 5M7 5h8v8" /></svg>;

export default function AppealDesk() {
  const [ref, s] = useSteps(5);
  return (
    <>
      <section id="appealdesk" className="dark green appeal-top">
        <p className="up wrap meet">Meet AppealDesk, our new product.</p>
        <div className="spot appeal-spot" data-form="appeal" />
        <div className="up wrap appeal-head">
          <Words>Denied is not the last word.</Words>
          <div>
            <p>AppealDesk is our new product for US medical billing companies. It turns a denied insurance claim into an appeal letter with a source behind every sentence.</p>
            <div className="actions">
              <a className="btn yellow" href={COMPANY.appealdeskDemo} target="_blank" rel="noopener noreferrer">Book a demo <Arrow /></a>
              <a className="btn line-btn" href={COMPANY.appealdesk} target="_blank" rel="noopener noreferrer">Visit AppealDesk <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="dark green why">
        <div className="up wrap why-in">
          <div>
            <Words>What happens when insurance says no.</Words>
            <p>A US clinic treats a patient and bills the insurer. Sometimes the insurer refuses to pay.</p>
            <p>The clinic can fight that. But someone has to read the patient’s chart, find the insurer’s own rule, write the letter, attach the proof and file it before the deadline. When the queue is long, the smaller claims run out of time and the money is lost.</p>
            <p>AppealDesk does the reading and the writing. Your team makes the decision.</p>
          </div>
          <div className="slip" data-loop="" aria-hidden="true">
            <div className="slip-card">
              <header><b>Northbeam Health Plan</b><span>Notice of denial</span></header>
              <dl><div><dt>Claim</dt><dd>CLM-2026-88412</dd></div><div><dt>Service</dt><dd>Lumbar MRI</dd></div><div><dt>Reason</dt><dd>Not medically necessary</dd></div><div><dt>Days left to appeal</dt><dd>31</dd></div></dl>
              <p>Amount refused <strong>$2,450.00</strong></p>
              <div className="denied">Denied</div>
            </div>
          </div>
          <p className="lead-in">Now follow this one claim through AppealDesk, from refusal to approved appeal.</p>
        </div>
      </section>

      <Film />

      <section className="dark green letter-run" ref={ref}>
        <div className={`up letter-pin wrap s${s}`}>
          <div className="letter-copy">
            {STEPS.map(([t, d], i) => (
              <div key={t} className={i === s ? 'on' : i < s ? 'past' : ''}><h3>{t}</h3><p>{d}</p></div>
            ))}
            <div className="ticks" aria-hidden="true">{STEPS.map(([t], i) => <i key={t} className={i <= s ? 'on' : ''} />)}</div>
          </div>
          <div className="desk" aria-hidden="true">
            <div className="paper back two" /><div className="paper back" />
            <div className="paper">
              <header><b>Appeal of claim CLM-2026-88412</b><span>Northbeam Health Plan, $2,450.00</span></header>
              <h4>Medical necessity</h4>
              <p className="l1">The chart records six weeks of physical therapy without <span className="nb">relief. <sup>1</sup></span></p>
              <p className="l2">An MRI was ordered after conservative care <span className="nb">failed. <sup>2</sup></span></p>
              <p className="l3"><span>The patient may meet the imaging <span className="nb">criteria. <sup>?</sup></span></span></p>
              <p className="l4">Please reverse the denial and reprocess the claim.</p>
              <div className="stamp">Approved<small>by a reviewer</small></div>
            </div>
            {SOURCES.map((c, i) => c && (
              <div key={c[0]} className={`source c${i}${i === s ? ' on' : ''}`}><b>{c[0]}</b><mark>{c[1]}</mark><span>{c[2]}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark green appeal-facts">
        <div className="up wrap">
          <Words>Built for work where a wrong sentence costs money.</Words>
          <ul data-rows="">
            <li><h3>The model cannot send anything</h3><p>It has no tools to email, submit or change a record. A person on the billing team reviews and sends every appeal.</p></li>
            <li><h3>Patient data is encrypted first</h3><p>Identifiers and clinical text are encrypted in the application before the database sees them, and every view is logged.</p></li>
            <li><h3>A second no is not the end</h3><p>Upheld denials move to the next appeal level with their own letter and deadline, for Medicare and commercial payers.</p></li>
          </ul>
          <a className="btn yellow" href={COMPANY.appealdeskDemo} target="_blank" rel="noopener noreferrer">Try it on your own denials for 30 days <Arrow /></a>
        </div>
      </section>
    </>
  );
}
