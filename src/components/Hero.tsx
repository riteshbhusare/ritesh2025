export default function Hero(){
  return (<>
<section id="home">
      <div id="sky" aria-hidden="true"></div>
      <div className="wrap hero">
        <div className="availability">Available for work</div>
        <h1>Ritesh Bhusare<span>.</span></h1>
        <p className="role">Cloud &amp; DevOps Engineer</p>
        <p className="intro">I build infrastructure on AWS, automate deployments and create tools to monitor Linux servers.</p>
        <div className="actions">
          <a className="btn primary" href="#projects"><svg aria-hidden="true"><use href="#layers"/></svg>View projects</a>
          <a className="btn" href="#contact"><svg aria-hidden="true"><use href="#mail"/></svg>Get in touch</a>
        </div>
        <div className="social">
          <a href="https://github.com/riteshbhusare" aria-label="GitHub" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#github"/></svg></a>
          <a href="https://www.linkedin.com/in/ritesh-bhusare-5a209330b/" aria-label="LinkedIn" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#linkedin"/></svg></a>
          <div><svg aria-hidden="true"><use href="#pin"/></svg>Maharashtra, India</div>
        </div>
      </div>
    </section>
    
  </>);
}
