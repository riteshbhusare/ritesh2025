// Each entry powers a project card and its full walkthrough.
export const projects = [
  {
    id: 'tiers', title: 'Three-tier web app', categories: ['AWS'],
    stack: ['EC2', 'Nginx', 'Node.js', 'RDS'],
    intro: 'A React storefront that reads product data from a MySQL database on AWS.',
    steps: [
      ['Web layer', 'I deployed the React frontend on EC2 and configured Nginx to forward API requests to the Node.js service.'],
      ['Application layer', 'The API handles the product request and queries MySQL. Database access stays in the backend, separate from the browser.'],
      ['Database layer', 'I used Amazon RDS for MySQL to store the product catalogue. The API sends the results back to the frontend as JSON.']
    ],
    result: 'I called /products with curl and checked the response. All six products came back from the database.'
  },
  {
    id: 'terraform', title: 'AWS with Terraform', categories: ['AWS','DevOps'],
    stack: ['Terraform', 'VPC', 'EC2', 'S3'],
    intro: 'Three reusable modules that provision eight AWS resources and start an Apache website.',
    steps: [
      ['Network', 'I built a VPC module with a public subnet, an internet gateway and routing. The module exposes the subnet ID for the compute module.'],
      ['Compute', 'I passed the subnet ID to the EC2 module, opened HTTP access and used instance user data to install and start Apache at launch.'],
      ['Storage and outputs', 'A separate module creates the S3 bucket. The root configuration returns the bucket name, instance ID and website URL.']
    ],
    result: 'Terraform planned eight additions. After applying the plan I opened the site in a browser, verified the page and destroyed the lab resources.',
    repo: 'terraform-project-'
  },
  {
    id: 'linux', title: 'Linux & Docker dashboard', categories: ['Tools','DevOps'],
    stack: ['Python', 'Streamlit', 'Paramiko'],
    intro: 'A dashboard for checking a remote Linux host and its Docker containers over SSH.',
    steps: [
      ['Connection', 'I built a Streamlit form for the host, port, username and password. Paramiko opens the SSH connection from the Python process.'],
      ['System checks', 'The dashboard runs predefined Linux commands for CPU load, memory, disk space and uptime.'],
      ['Docker checks', 'The same connection can list Docker containers and images on the remote machine.']
    ],
    result: 'I could check host resources and container status together without typing each command into a terminal. I use this as a local tool for machines I control.',
    repo: 'linux-docker-toolkit'
  },
  {
    id: 'pipeline', title: 'GitHub to S3 pipeline', categories: ['AWS','DevOps'],
    stack: ['GitHub', 'CodeBuild', 'CodePipeline'],
    intro: 'A commit to the main branch automatically updates a static website on Amazon S3.',
    steps: [
      ['Source', 'I connected the GitHub repository to CodePipeline and selected the main branch. The GitHub App needed access to the repository for automatic triggers to work.'],
      ['Build', 'My CodeBuild buildspec collects the HTML, CSS, scripts, images and libraries into a single output directory.'],
      ['Deploy', 'The deploy stage publishes the build artifact to the S3 website bucket. I also corrected an IAM role permission that blocked an early run.']
    ],
    result: 'After installing the GitHub App, I committed an edit to index.html. The pipeline started automatically and finished successfully.',
    repo: 'github-s3-codepipeline-workshop'
  },
  {
    id: 'serverless', title: 'Serverless employee records', categories: ['AWS'],
    stack: ['Lambda', 'SQS', 'DynamoDB'],
    intro: 'A web form that queues employee records for processing and reads them back through an API.',
    steps: [
      ['Receive', 'The S3 frontend sends a POST request through API Gateway. A producer Lambda function puts the record on an SQS queue.'],
      ['Process', 'A consumer Lambda reads the queue and stores the employee in DynamoDB using the employee ID as the partition key.'],
      ['Retrieve', 'A separate Lambda function handles GET requests and returns records to the web page.']
    ],
    result: 'I checked the POST response and then fetched the records with GET. A successful POST meant the request had been accepted. The later read confirmed the write.'
  },
  {
    id: 'monitoring', title: 'Kubernetes monitoring', categories: ['DevOps','Tools'],
    stack: ['Kubernetes', 'Prometheus', 'Grafana'],
    intro: 'A cluster monitoring lab for tracing missing metrics from the dashboard back to the source.',
    steps: [
      ['Collect', 'I set up Prometheus in a Kubernetes cluster and checked which targets it could reach.'],
      ['Troubleshoot', 'When metrics were missing, I checked the target status in Prometheus and corrected the collection setup.'],
      ['Visualise', 'I connected Grafana to Prometheus and imported the Node Exporter Full dashboard to inspect node-level metrics.']
    ],
    result: 'I checked that the Prometheus targets were up and used the dashboard to inspect the node metrics. I learned to check collection first when a panel is empty.'
  }
];
