import { useEffect, useRef } from "react";

export default function LogoMarquee({ direction = 'left', speed = 20 }: {direction?: 'left' | 'right'; speed?: number}){
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root = containerRef.current;
    if (!root) return;
    const list = root.querySelector('.logos') as HTMLDivElement;
    if (!list) return;
    list.style.animationDuration = `${speed}s`;
  },[speed]);
  const logos = ['Walker & Co','1440','Fountain','Brex','Good Inside','ViralCuts'];
  return (
    <div ref={containerRef} style={{position:'relative', overflow:'hidden'}}>
      <style>{`
        .logos{display:flex; gap:48px; align-items:center; padding:14px 0;}
        .logos img, .pill{filter: grayscale(1); opacity:0.9; transition: transform 200ms ease, filter 200ms ease, opacity 200ms ease}
        .logos img:hover, .pill:hover{filter:none; opacity:1; transform: scale(1.05)}
        .scroll{animation: marquee linear infinite}
        @keyframes marquee{from{transform: translateX(${direction==='left' ? '0' : '-50%'})} to{transform: translateX(${direction==='left' ? '-50%' : '0'})}}
        .fadeL, .fadeR{position:absolute; top:0; bottom:0; width:80px; pointer-events:none}
        .fadeL{left:0; background: linear-gradient(90deg, rgba(0,0,0,0.6), transparent)}
        .fadeR{right:0; background: linear-gradient(270deg, rgba(0,0,0,0.6), transparent)}
      `}</style>
      <div className="fadeL"/>
      <div className="fadeR"/>
      <div className="logos scroll" style={{width:'200%', display:'flex'}}>
        {[...logos, ...logos].map((t,i)=> (
          <div key={i} className="pill" style={{color:'#cbd0d7', border:'1px solid rgba(255,255,255,0.08)', padding:'10px 16px', borderRadius:999}}>{t}</div>
        ))}
      </div>
    </div>
  )
}
