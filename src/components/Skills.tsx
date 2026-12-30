import { useState, type CSSProperties } from 'react';
import {
  Activity, Box, Boxes, Braces, CircleDot, Cloud, Code, Container, Database,
  GitBranch, GitPullRequest, Globe, HardDrive, KeyRound, Layers, LineChart,
  Network, Pause, Play, Server, Settings, Terminal, Workflow, Zap
} from 'lucide-react';

const sets = [
  {name:'Cloud', color:'#ff996a', icon:Cloud, title:'AWS',
    items:[['EC2',Server],['S3',HardDrive],['VPC',Network],['IAM',KeyRound],['RDS',Database],['Lambda',Zap]]},
  {name:'Delivery', color:'#68cdff', icon:GitBranch, title:'CI/CD',
    items:[['Git',GitBranch],['Jenkins',Settings],['CodePipeline',GitPullRequest],['Docker',Container],['Kubernetes',Boxes]]},
  {name:'Automation', color:'#bd9aff', icon:Workflow, title:'IaC & scripts',
    items:[['Terraform',Layers],['Ansible',Box],['Python',Braces],['Bash',Code]]},
  {name:'Operations', color:'#50e3bb', icon:Activity, title:'Ops',
    items:[['Linux',Terminal],['Nginx',Globe],['Prometheus',CircleDot],['Grafana',LineChart],['CloudWatch',Activity]]}
] as const;

export default function Skills(){
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = sets[selected];
  const Icon = current.icon;
  return <section aria-labelledby="tools-title" className="toolkit">
    <div>
      <h2 id="tools-title">Tools I work with<span>.</span></h2>
      <div className="tool-list" role="group" aria-label="Choose tools to show in the orbit">
        {sets.map(({name,icon:Symbol,color,items},index)=>
          <button key={name} type="button" style={{'--tone':color} as CSSProperties}
            aria-pressed={index===selected} onClick={()=>setSelected(index)}>
            <Symbol aria-hidden="true"/>
            <span><strong>{name}</strong><span>{index===0?'AWS · ':''}{items.map(([tool])=>tool).join(', ')}</span></span>
          </button>
        )}
      </div>
    </div>
    <div className={'tool-visual'+(paused?' paused':'')} style={{'--tone':current.color} as CSSProperties}>
      <div className="planetarium" aria-hidden="true">
        <div className="hub"><Icon/><strong>{current.title}</strong></div>
        <div className="orbit" key={current.name}>
          {current.items.map(([name,Tool],i)=>{
            const theta=i*2*Math.PI/current.items.length;
            return <div key={name} className="satellite" style={{left:(50+50*Math.sin(theta))+'%',top:(50-50*Math.cos(theta))+'%'}}>
              <div><Tool/><span>{name}</span></div>
            </div>;
          })}
        </div>
      </div>
      <button className="motion" type="button" aria-label={paused?'Resume rotation':'Pause rotation'}
        title={paused?'Resume rotation':'Pause rotation'} onClick={()=>setPaused(!paused)}>
        {paused?<Play aria-hidden="true"/>:<Pause aria-hidden="true"/>}
      </button>
    </div>
  </section>;
}
