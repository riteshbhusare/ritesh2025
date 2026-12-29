import Skills from './Skills';
export default function About(){
  return (<>
<section className="wrap split" id="experience">
      <h2>Experience<span>.</span></h2>
      <div className="timeline">
        <article><div className="date">Oct 2025 – Aug 2026</div><h3>DevOps Intern</h3><div className="org">Farmseasy Tech Solutions Pvt. Ltd.</div><p>I helped the team set up a CI/CD pipeline for a React application on AWS. I also monitored EC2 instances and helped with IAM permissions and VPC access.</p></article>
        <article><div className="date">Jun 2025 – Aug 2025</div><h3>Industrial Training</h3><div className="org">LinuxWorld Informatics Pvt. Ltd.</div><p>I practised Linux commands, file permissions and remote access over SSH. Then I learned how web applications run on EC2 and how AWS services connect.</p></article>
      </div>
    </section>
    <section className="wrap split" id="about">
      <h2>About me<span>.</span></h2>
      <div>
        <p>I’m Ritesh Ishwar Bhusare, a Computer Science graduate from Chhatrapati Sambhajinagar, Maharashtra. I studied at MGM University’s Dr. G. Y. Pathrikar College of Computer Science &amp; IT from 2023 to 2026.</p>
        <p>I started by running Linux commands over SSH. Once I found myself repeating the same checks, I put them into a Python dashboard. That experience shaped how I approach new projects. I do the work by hand first, then look for the parts I can automate.</p>
        <Skills/>
</div></section>
  </>);
}
