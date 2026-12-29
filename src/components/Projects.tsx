import {useEffect,useRef,useState} from 'react';
import {projects} from '../projects';
import Blog from './Blogs';

type Project=typeof projects[number];

function Tags({project}:{project:Project}){
  return <div className="tags">{project.stack.map(tool=><span key={tool}>{tool}</span>)}</div>;
}

function Artwork({project}:{project:Project}){
  return <img src={'/assets/'+project.id+'.webp'} alt="" width="720" height="358"/>;
}

function Walkthrough({items,start,close}:{items:Project[],start:number,close:()=>void}){
  const [index,setIndex]=useState(start);
  const project=items[index];
  const dialog=useRef<HTMLDialogElement>(null);
  const closeButton=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    const el=dialog.current!;
    if(!el.open)el.showModal();
    el.scrollTop=0;
    closeButton.current?.focus({preventScroll:true});
  },[index]);
  const step=(change:number)=>setIndex(n=>(n+change+items.length)%items.length);
  return <dialog ref={dialog} aria-labelledby="project-title" onClose={close}
    onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
    onKeyDown={e=>{
      if(e.key==='ArrowLeft')step(-1);
      if(e.key==='ArrowRight')step(1);
    }}>
    <button id="close" ref={closeButton} aria-label="Close project" onClick={()=>dialog.current?.close()}><svg aria-hidden="true"><use href="#cross"/></svg></button>
    <div id="case">
      <Artwork project={project}/>
      <div className="story">
        <div className="browse">
          <button onClick={()=>step(-1)}>Previous</button>
          <span aria-live="polite">{index+1} of {items.length}</span>
          <button onClick={()=>step(1)}>Next project</button>
        </div>
        <h2 id="project-title" aria-live="polite">{project.title}<span>.</span></h2>
        <Tags project={project}/>
        <p>{project.intro}</p>
        <ol>{project.steps.map(([title,description])=><li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
        <div className="result"><h3>What I verified</h3><p>{project.result}</p></div>
        {project.repo && <a href={'https://github.com/riteshbhusare/'+project.repo} target="_blank" rel="noopener" className="btn"><svg aria-hidden="true"><use href="#github"/></svg>View on GitHub</a>}
      </div>
    </div>
  </dialog>;
}

export default function Projects(){
  const [filter,setFilter]=useState('All');
  const [selected,setSelected]=useState<number|null>(null);
  const items=projects.filter(p=>filter==='All'||p.categories.includes(filter));
  return <section id="projects" className="wrap">
    <div className="section-head">
      <h2>Selected projects<span>.</span></h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {['All','AWS','DevOps','Tools'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}
      </div>
    </div>
    <div className="cards" id="cards">
      {items.map((p,i)=><article className="card" key={p.id}>
        <div className="art"><Artwork project={p}/></div>
        <div className="info">
          <h3><button aria-haspopup="dialog" onClick={()=>setSelected(i)}>{p.title}</button></h3>
          <p>{p.intro}</p><Tags project={p}/>
          <div className="read" aria-hidden="true">View project <span>+</span></div>
        </div>
      </article>)}
    </div>
    <p className="sr" role="status">{items.length} projects shown</p>
    <Blog/>
    {selected!==null && <Walkthrough items={items} start={selected} close={()=>setSelected(null)}/>}
  </section>;
}
