export default function Blog(){
  return (<>
<details id="archive">
        <summary>Earlier projects &amp; writing</summary>
        <div className="labs">
          <article><h3>Cross-region AWS networking</h3><p>I connected networks in Mumbai and Ireland with Transit Gateway peering. After configuring routes, I tested SSH access from the jump server to the database host.</p></article>
          <article><h3>Jenkins and Docker</h3><p>I set up a Jenkins job to pull code from GitHub, run Pytest, build a Docker image and launch the application in a container.</p></article>
          <article><h3>Load balancing with Nginx</h3><p>I ran multiple Flask backends behind Nginx and sent requests through a single endpoint to see which backend handled each one.</p></article>
          <article><h3>Autonomous Ultra</h3><p>I brought my early Python experiments together in a Streamlit app. It combined messaging, news updates and remote server tools in one interface.</p></article>
        
      
          <article><h3>LinuxWorld projects</h3><p>My summer internship archive includes the AstroGuru notebook, a BMI calculator and my first Python messaging scripts.</p><a href="https://github.com/riteshbhusare/Summer_Intership2025">Explore the GitHub archive</a></article>
          <article><h3>Writing on LinkedIn</h3><ul>
            <li><a href="https://www.linkedin.com/posts/ritesh-bhusare-5a209330b_docker-flask-python-activity-7352555433837977600-5hDn">Containerizing Flask with Docker</a></li>
            <li><a href="https://www.linkedin.com/posts/ritesh-bhusare-5a209330b_a-blog-on-the-aws-user-amazon-web-services-activity-7352593106082365440-vdMo">How companies use AWS</a></li>
            <li><a href="https://www.linkedin.com/posts/ritesh-bhusare-5a209330b_in-todays-tech-world-speed-reliability-activity-7350378771754926080-4Efz">Speed and reliability in DevOps</a></li>
          </ul></article>
        </div></details>
  </>);
}
