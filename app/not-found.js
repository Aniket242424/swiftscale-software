import Nav from '@/components/Nav';
import World from '@/components/World';
export default function NotFound() {
  return (<><World /><Nav /><main id="main"><section className="page-top lost"><div className="spot lost-spot" data-form="bird" /><div className="up wrap"><h1>This page has flown.</h1><p>The address may have changed. <a href="/">Go to the home page</a></p></div></section></main></>);
}
