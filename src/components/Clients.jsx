import React,{useRef,useEffect} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import {useReducedMotion} from 'framer-motion';
import Reveal from './Reveal';

const names=['DoubleTree by Hilton','The Ritz-Carlton','Saeed Ahmed Lootah Charity Foundation','Dubai Medical College for Girls','Asian Paints Berger','Mitel','Ingersoll Rand','CompAir','Arcade Vista Interiors','Magnum Technology Center','Truewood','Creative Concepts','Mindfire Technologies'];

export default function Clients(){
  const track=useRef(null);
  const paused=useRef(false);
  const reduced=useReducedMotion();

  // Moves one whole logo at a time, so no logo is left half visible
  function slide(dir){
    const el=track.current;
    if(!el)return;
    const step=el.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(el).columnGap);
    const max=el.scrollWidth-el.clientWidth;
    let next=(Math.round(el.scrollLeft/step)+dir)*step;
    if(dir>0&&el.scrollLeft>=max-2)next=0;
    if(dir<0&&el.scrollLeft<=2)next=max;
    el.scrollTo({left:next,behavior:reduced?'auto':'smooth'});
  }

  useEffect(()=>{
    if(reduced)return;
    const t=setInterval(()=>{if(!paused.current&&!document.hidden)slide(1)},2500);
    return()=>clearInterval(t);
  },[reduced]);

  const pause=()=>{paused.current=true};
  const play=()=>{paused.current=false};

  return <section id="clients" className="wrap section clients">
    <Reveal>
      <div className="eyebrow">04 / OUR CLIENTS</div>
      <div className="section-head"><h2>Good company.<br/><em>Great stories.</em></h2><p>Brands and organisations we are proud to work with.</p></div>
    </Reveal>
    <div className="slider" onMouseEnter={pause} onMouseLeave={play} onFocus={pause} onBlur={play} onTouchStart={pause} onTouchEnd={play} onTouchCancel={play}>
      <ul className="slider-track" ref={track} aria-label="Our clients">
        {names.map((name,i)=><li className="client-logo" key={name}><img src={`${import.meta.env.BASE_URL}clients/${i+1}.webp`} alt={name}/></li>)}
      </ul>
      <div className="slider-nav">
        <button type="button" onClick={()=>slide(-1)} aria-label="Previous client"><ChevronLeft/></button>
        <button type="button" onClick={()=>slide(1)} aria-label="Next client"><ChevronRight/></button>
      </div>
    </div>
  </section>
}
