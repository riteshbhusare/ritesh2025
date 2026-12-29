import {useEffect,useState} from 'react';

const sections=['home','projects','experience','about','contact'];
export default function Navigation(){
  const [active,setActive]=useState('home');
  const [open,setOpen]=useState(false);
  const [solid,setSolid]=useState(false);
  useEffect(()=>{
    function sync(){
      setSolid(window.scrollY>20);
      const seen=sections.filter(id=>document.getElementById(id)!.getBoundingClientRect().top<=window.innerHeight*.38);
      setActive(window.scrollY+innerHeight>=document.documentElement.scrollHeight-4?'contact':seen[seen.length-1]||'home');
    }
    function escape(e:KeyboardEvent){if(e.key==='Escape' && open){setOpen(false);document.getElementById('menu')?.focus()}}
    function dismiss(e:MouseEvent){if(!(e.target as Element).closest('#menu'))setOpen(false)}
    sync();
    window.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('resize',sync);
    document.addEventListener('keydown',escape);
    document.addEventListener('click',dismiss);
    return ()=>{
      window.removeEventListener('scroll',sync);
      window.removeEventListener('resize',sync);
      document.removeEventListener('keydown',escape);
      document.removeEventListener('click',dismiss);
    };
  },[open]);
  return (
    <header className={solid?'solid':''}>
    <div className="wrap bar">
      <a className="logo" href="#home" aria-label="Ritesh Bhusare, home">RB<span>.</span></a>
      <nav id="navigation" aria-label="Main navigation" className={open?'open':''}>
          {sections.map(id=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{id[0].toUpperCase()+id.slice(1)}</a>)}
        </nav>
      <a className="btn resume" href="/resume.pdf" download="Ritesh_Bhusare_Cloud_DevOps.pdf"><svg aria-hidden="true"><use href="#download"/></svg>Resume</a>
      <button id="menu" aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)} aria-label="Toggle navigation"><svg aria-hidden="true"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button>
    </div>
  </header>
  
  );
}
