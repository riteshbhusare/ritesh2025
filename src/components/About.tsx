import { Cloud, GraduationCap, MapPin, Terminal } from 'lucide-react';
import Skills from './Skills';

const roles = [
  {
    title: 'DevOps Intern',
    company: 'Farmseasy Tech Solutions Pvt. Ltd.',
    dates: 'Oct 2025 – Aug 2026',
    icon: Cloud,
    detail: 'I helped the team set up a CI/CD pipeline for a React application on AWS. I also monitored EC2 instances and helped with IAM permissions and VPC access.',
    topics: ['AWS', 'CI/CD', 'EC2', 'IAM']
  },
  {
    title: 'Industrial Training',
    company: 'LinuxWorld Informatics Pvt. Ltd.',
    dates: 'Jun 2025 – Aug 2025',
    icon: Terminal,
    detail: 'I practised Linux commands, file permissions and remote access over SSH. Then I learned how web applications run on EC2 and how AWS services connect.',
    topics: ['Linux', 'SSH', 'AWS']
  }
];

function Contours(){
  return <svg viewBox="0 0 280 190" aria-hidden="true" className="contours">
    {Array.from({length:16},(_,n)=>
      <path key={n} d={`M 0 ${142+n*6} C 156 ${224-n*9}, 119 ${12+n*8}, 201 ${42+n*7} S 272 ${19+n*4}, 312 ${-36+n*5}`}/>
    )}
  </svg>;
}

export default function About(){
  return <>
    <section className="wrap journey" id="experience">
      <h2>Experience<span>.</span></h2>
      <div className="roles">
        {roles.map(({title,company,dates,icon:Icon,detail,topics})=>
          <article className="job" key={company}>
            <Contours/>
            <div className="job-date"><span><Icon aria-hidden="true"/></span>{dates}</div>
            <h3>{title}</h3>
            <div className="company">{company}</div>
            <p>{detail}</p>
            <ul>{topics.map(t=><li key={t}>{t}</li>)}</ul>
          </article>
        )}
      </div>
    </section>
    <section id="about" className="wrap bio">
      <div className="bio-grid">
        <div className="studio"><img width="1120" height="840" loading="lazy" src="/assets/desk.webp" alt="An illustrated coding desk with a laptop, a cup of chai and a raven at a sunset window."/></div>
        <div className="bio-copy">
          <h2>About me<span>.</span></h2>
          <p className="opening">I’m <strong>Ritesh Ishwar Bhusare</strong>, a Computer Science graduate from Maharashtra.</p>
          <p>I started by running Linux commands over SSH. When I caught myself repeating the same checks, I put them into a Python dashboard. That’s still how I approach a new project. I do the work by hand first, then look for the parts I can automate.</p>
          <div className="bio-meta">
            <div><MapPin aria-hidden="true"/><span>Chhatrapati Sambhajinagar, India</span></div>
            <div><GraduationCap aria-hidden="true"/><span>MGM University · 2023 – 2026<small>Dr. G. Y. Pathrikar College of Computer Science &amp; IT</small></span></div>
          </div>
        </div>
      </div>
      <Skills/>
    </section>
  </>;
}
