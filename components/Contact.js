import Link from 'next/link';
import Form from './Form';
import { Words } from './Text';
import { COMPANY } from '@/lib/site';

export function Footer() {
  return (
    <footer className="wrap foot">
      <p>© {new Date().getFullYear()} SwiftScale Software, Pune, India</p>
      <a href={COMPANY.appealdesk} target="_blank" rel="noopener noreferrer">AppealDesk</a>
      <a href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <Link href="/careers">Careers</Link>
      <Link href="/student-projects">Student projects</Link>
      <Link href="/affiliate">Sales partners</Link>
      <Link href="/privacy-policy">Privacy</Link>
      <Link href="/terms-of-service">Terms</Link>
      <Link href="/cookie-policy">Cookies</Link>
    </footer>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="dark navy contact">
      <div className="up wrap contact-in">
        <div>
          <Words>What keeps getting left at your company?</Words>
          <p>Tell us about it in a few lines, or pick a time to talk with the founders.</p>
          <ul className="ways">
            <li><a href={COMPANY.calendly} target="_blank" rel="noopener noreferrer">Book a 30-minute call</a></li>
            <li><a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
          </ul>
        </div>
        <Form kind="contact" />
      </div>
      <div className="spot end-spot" data-form="birdLight" />
      <div className="up"><Footer /></div>
    </section>
  );
}
