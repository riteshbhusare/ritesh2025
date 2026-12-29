import {useEffect,useRef} from 'react';

export default function ScrollProgress(){
  const bar=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    function update(){
      const max=document.documentElement.scrollHeight-innerHeight;
      if(bar.current)bar.current.style.transform='scaleX('+(max>0?scrollY/max:0)+')';
    }
    const resize=new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener('scroll',update,{passive:true});
    update();
    return ()=>{resize.disconnect();window.removeEventListener('scroll',update)};
  },[]);
  return <div ref={bar} className="progress" aria-hidden="true"/>;
}
