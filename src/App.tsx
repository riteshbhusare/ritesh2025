import Hero from './components/Hero';
import Navigation from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

export default function App(){
  return <>
    <svg style={{position:"absolute",width:0,height:0}} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <symbol id="download" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/></symbol>
    <symbol id="mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></symbol>
    <symbol id="pin" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.7"/></symbol>
    <symbol id="github" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 .9a11.3 11.3 0 0 0-3.57 22.02c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.07-.69.07-.69 1.14.08 1.74 1.17 1.74 1.17 1 1.73 2.64 1.23 3.28.94.1-.73.39-1.23.72-1.51-2.5-.29-5.14-1.26-5.14-5.59 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.31 3.11 1.15a10.6 10.6 0 0 1 5.66 0c2.16-1.46 3.1-1.15 3.1-1.15.62 1.55.23 2.7.12 2.98a4.37 4.37 0 0 1 1.16 3.03c0 4.34-2.65 5.3-5.17 5.58.41.35.77 1.04.77 2.1v3.08c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .9Z"/></symbol>
    <symbol id="linkedin" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" fillRule="evenodd" d="M3 1.5h18q1.5 0 1.5 1.5v18q0 1.5-1.5 1.5H3q-1.5 0-1.5-1.5V3q0-1.5 1.5-1.5Zm1.65 7.85h3.17v10.08H4.65Zm1.58-5a1.84 1.84 0 1 0 0 3.68 1.84 1.84 0 1 0 0-3.68Zm3.6 5v10.08h3.14v-4.98c0-1.33.26-2.61 1.9-2.61s1.64 1.51 1.64 2.69v4.9h3.14v-5.52c0-2.73-.58-4.82-3.78-4.82-1.54 0-2.57.85-2.99 1.64h-.04V9.35Z"/></symbol>
    <symbol id="layers" viewBox="0 0 24 24"><path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></symbol>
    <symbol id="copy" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5q-2 0-2 2v8q0 2 2 2"/></symbol>
    <symbol id="cross" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
  </svg>
  <a className="skip" href="#projects">Skip to projects</a>
  
    <Navigation/>
    <ScrollProgress/>
    <main>
      <Hero/>
      <Projects/>
      <About/>
      <Contact/>
    </main>
    <footer className="wrap"><small>© 2026 Ritesh Bhusare</small><a href="https://github.com/riteshbhusare">GitHub</a><a href="https://www.linkedin.com/in/ritesh-bhusare-5a209330b/">LinkedIn</a><a href="#home">Back to top</a></footer>
  
  </>;
}
