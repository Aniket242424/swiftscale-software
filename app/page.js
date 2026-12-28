import Nav from '@/components/Nav';
import World from '@/components/World';
import Motion from '@/components/Motion';
import Opening from '@/components/Opening';
import AppealDesk from '@/components/AppealDesk';
import Services from '@/components/Services';
import Ways from '@/components/Ways';
import Work from '@/components/Work';
import Team from '@/components/Team';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <World />
      <Motion />
      <Nav />
      <main id="main">
        <Opening />
        <AppealDesk />
        <Services />
        <Ways />
        <Work />
        <Team />
        <Contact />
      </main>
    </>
  );
}
