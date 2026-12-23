import React,{useId} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowUpRight,Aperture,Camera,Video,Radio,Clapperboard} from 'lucide-react';
import {hero} from '../data/content';

// All shapes use the reference design grid: 984 x 652
const PANEL='M0 30Q0 0 30 0H514Q546 0 542 30L522 214Q518 238 494 242L414 256Q390 260 385 282L362 384Q357 410 332 408L28 368Q0 364 0 336Z';
const PHOTO='M603 0H954Q984 0 984 30V622Q984 652 954 652H362Q332 652 338 624L402 304Q408 280 432 277L522 262Q546 258 549 234L574 28Q578 0 603 0Z';
const STATS='M0 424Q0 396 28 399L318 437Q346 442 341 468L311 628Q306 652 280 652H28Q0 652 0 624Z';
const ease=[.22,1,.36,1];

// Mobile shapes, grid: 348 x 389
const M_PANEL='M0 22Q0 0 24 0H250Q278 0 272 26L240 138Q234 160 214 166L198 171Q182 176 178 194L173 215Q169 233 148 237L60 257Q20 268 0 298Z';
const M_PHOTO='M6 250L200 100L272 14H322Q346 14 346 40V365Q346 389 322 389H30Q6 389 6 365Z';

// Shared class lists
const layer='pointer-events-none absolute inset-0 max-[900px]:pointer-events-auto max-[900px]:relative';
const bg='absolute inset-0 h-full w-full overflow-visible max-[900px]:hidden';
// Stickers: left/top are the centre points taken from the design
const tag="pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center text-center font-['Manrope',sans-serif] font-bold leading-[1.15] tracking-[-.03em]";
const shadow='shadow-[0_1cqw_2.4cqw_#0003]';
const circle=`${tag} ${shadow} rounded-full`;

export default function Hero({isLoaded=false}){
  const reduced=useReducedMotion();
  const clip=useId();

  // Entrance animation: starts when the loader has finished
  const enter=(from,to,delay,duration=.65)=>({
    initial:reduced?false:from,
    animate:isLoaded?to:from,
    transition:{delay:reduced?0:delay,duration,ease},
  });
  const line=(content,i)=><span className="block overflow-hidden pb-[.04em]"><motion.span className="block whitespace-nowrap" {...enter({y:'110%',opacity:0},{y:0,opacity:1},.72+i*.1,.86)}>{content}</motion.span></span>;

  return <section className="mx-auto w-[min(1180px,94%)] pb-1.5 pt-3.5 [container-type:inline-size] max-[900px]:w-[min(520px,calc(100%_-_16px))] max-[900px]:pt-1">
    <div className="relative aspect-[984/652] max-[900px]:grid max-[900px]:aspect-auto max-[900px]:grid-cols-1">
      <div className={`${layer} max-[900px]:z-10 max-[900px]:[grid-area:1/1]`}>
        <svg className={bg} viewBox="0 0 984 652" aria-hidden="true"><path d={PANEL} className="fill-[var(--accent)]"/></svg>
        <svg className="absolute inset-0 hidden h-full w-full overflow-visible max-[900px]:block" viewBox="0 0 348 389" aria-hidden="true"><path d={M_PANEL} className="fill-[var(--accent)] stroke-white stroke-[14] [paint-order:stroke]"/></svg>
        <div className="pointer-events-auto relative w-[52%] pl-[3.7cqw] pt-[4cqw] text-white max-[900px]:w-[74%] max-[900px]:pl-[7cqw] max-[900px]:pt-[6.5cqw]">
          <h1 className="mb-[1.5cqw] font-['Manrope',sans-serif] text-[length:4.3cqw] font-extrabold leading-[1.08] tracking-[-.055em] max-[900px]:mb-[2.6cqw] max-[900px]:text-[length:6.7cqw] max-[900px]:leading-[1.18]">
            {line('Your Events,',0)}{' '}
            {line(<mark className="rounded-[1.1cqw] bg-white px-[.12em] text-[var(--accent)] max-[900px]:rounded-[1.8cqw]">Beautifully Crafted</mark>,1)}{' '}
            {line('And Brought To',2)}{' '}
            {line('Life By Vibe.',3)}
          </h1>
          <motion.p className="mb-[1.8cqw] max-w-[31cqw] text-[length:1.35cqw] leading-[1.45] max-[900px]:mb-[3.6cqw] max-[900px]:max-w-[45cqw] max-[900px]:text-[length:2.9cqw] max-[900px]:leading-[1.35]" {...enter({y:18,opacity:0},{y:0,opacity:1},1.08)}>Capturing moments and transforming visions into unforgettable visual experiences.</motion.p>
          <motion.a className="inline-flex items-center gap-[1.2cqw] rounded-[.8cqw] bg-white px-[2.4cqw] py-[1.1cqw] text-[length:1.25cqw] font-bold text-black max-[900px]:gap-[3cqw] max-[900px]:rounded-[2.4cqw] max-[900px]:px-[4cqw] max-[900px]:py-[2.4cqw] max-[900px]:text-[length:3.1cqw]" href="#work" {...enter({y:18,opacity:0},{y:0,opacity:1},1.22)}>Explore our work <ArrowUpRight size={16}/></motion.a>
        </div>
      </div>

      <motion.div className={`${layer} max-[900px]:aspect-[348/389] max-[900px]:[grid-area:1/1]`} {...enter({opacity:0,scale:1.035},{opacity:1,scale:1},.58,.9)}>
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible max-[900px]:hidden" viewBox="0 0 984 652" role="img" aria-label="Live concert audience and stage">
          <defs><clipPath id={clip}><path d={PHOTO}/></clipPath></defs>
          <g clipPath={`url(#${clip})`}>
            <rect x="332" width="652" height="652" fill="#9aa5d3"/>
            <image href={hero} x="332" width="652" height="652" preserveAspectRatio="xMidYMid slice"/>
          </g>
        </svg>
        <svg className="absolute inset-0 hidden h-full w-full max-[900px]:block" viewBox="0 0 348 389" role="img" aria-label="Live concert audience and stage">
          <defs><clipPath id={`${clip}m`}><path d={M_PHOTO}/></clipPath></defs>
          <g clipPath={`url(#${clip}m)`}>
            <rect width="348" height="389" fill="#9aa5d3"/>
            <image href={hero} width="348" height="389" preserveAspectRatio="xMidYMid slice"/>
          </g>
        </svg>

        <a className={`${tag} ${shadow} left-[66.8%] top-[51.5%] h-[13.7cqw] w-[13.7cqw] rotate-[18deg] gap-[1cqw] rounded-[2.6cqw] bg-[var(--accent)] text-[length:1.9cqw] text-white max-[900px]:left-[55.7%] max-[900px]:top-[66.3%] max-[900px]:h-[19.5cqw] max-[900px]:w-[19.5cqw] max-[900px]:gap-[1.4cqw] max-[900px]:rounded-[4cqw] max-[900px]:text-[length:2.75cqw]`} href="#photography"><Camera className="h-[4.2cqw] w-[4.2cqw] max-[900px]:h-[6cqw] max-[900px]:w-[6cqw]"/>Photography</a>
        <span className={`${circle} left-[86.2%] top-[58.7%] h-[9.6cqw] w-[9.6cqw] rotate-[22deg] bg-white text-[length:1.25cqw] text-black max-[900px]:left-[84%] max-[900px]:top-[70.2%] max-[900px]:h-[14.5cqw] max-[900px]:w-[14.5cqw] max-[900px]:text-[length:2.5cqw]`}>Sharjah,<br/>UAE</span>
        <a className={`${circle} left-[52.1%] top-[78.7%] h-[14.6cqw] w-[14.6cqw] -rotate-[22deg] bg-[#080d33] text-[length:2cqw] text-white max-[900px]:left-[35%] max-[900px]:top-[87%] max-[900px]:h-[20cqw] max-[900px]:w-[20cqw] max-[900px]:text-[length:2.75cqw]`} href="#live-streaming">Live<br/>Streaming</a>
        <a className={`${tag} ${shadow} left-[73.1%] top-[76.5%] h-[4.6cqw] w-[18cqw] -rotate-[21deg] rounded-[1.5cqw] bg-white text-[length:2.1cqw] text-black max-[900px]:left-[62.4%] max-[900px]:top-[84.6%] max-[900px]:h-[7.8cqw] max-[900px]:w-[27.5cqw] max-[900px]:rounded-[2.6cqw] max-[900px]:text-[length:3cqw]`} href="#videography">Videography</a>
        <a className={`${tag} left-[86.8%] top-[84.2%] h-[11.7cqw] w-[12.2cqw] text-white max-[900px]:left-[81.5%] max-[900px]:top-[91%] max-[900px]:h-[17cqw] max-[900px]:w-[18cqw]`} href="#cinematography">
          <svg className="absolute inset-0 h-full w-full overflow-visible fill-[var(--accent)] drop-shadow-[0_8px_14px_#0004]" viewBox="0 0 120 115" aria-hidden="true"><path d="M78 6Q92 -3 95 14L119 99Q123 116 106 113L10 87Q-7 81 6 70Z"/></svg>
          <b className="relative left-[.6cqw] top-[1cqw] rotate-[14deg] text-[length:1.9cqw] max-[900px]:left-[1cqw] max-[900px]:top-[1.8cqw] max-[900px]:text-[length:2.8cqw]">Cinema</b>
        </a>
      </motion.div>

      <div className={`${layer} max-[900px]:mx-[1.5cqw] max-[900px]:mt-[3cqw] max-[900px]:rounded-[5cqw] max-[900px]:border-[1.5px] max-[900px]:border-dashed max-[900px]:border-black/30 max-[900px]:px-[5cqw] max-[900px]:py-[3.5cqw] max-[900px]:[grid-area:2/1]`}>
        <svg className={bg} viewBox="0 0 984 652" aria-hidden="true"><path d={STATS} className="fill-none stroke-[#555] stroke-[1.4] [stroke-dasharray:9_8]"/></svg>
        <div className="pointer-events-auto absolute left-[3.7cqw] top-[68.5%] w-[27cqw] max-[900px]:static max-[900px]:grid max-[900px]:w-auto max-[900px]:grid-cols-[auto_1fr] max-[900px]:items-center max-[900px]:gap-x-[4cqw]">
          <div className="max-[900px]:border-r max-[900px]:border-black/20 max-[900px]:pr-[4cqw]">
            <strong className="block font-['Manrope',sans-serif] text-[length:4.7cqw] font-extrabold leading-none tracking-[-.04em] max-[900px]:text-[length:9.5cqw]">04</strong>
          <span className="block font-['Manrope',sans-serif] text-[length:2.1cqw] font-bold tracking-[-.03em] max-[900px]:max-w-[20cqw] max-[900px]:text-[length:4cqw] max-[900px]:leading-[1.05]">Creative services</span>
          </div>
          <div>
            <div className="my-[1.6cqw] flex max-[900px]:my-0 max-[900px]:justify-between" aria-hidden="true">{[Camera,Video,Radio,Clapperboard,Aperture].map((Icon,i)=><i key={i} className="-mr-[1cqw] grid h-[4.3cqw] w-[4.3cqw] place-items-center rounded-full border-2 border-white bg-[#eef0fb] text-[var(--accent)] max-[900px]:mr-0 max-[900px]:h-[9.6cqw] max-[900px]:w-[9.6cqw] max-[900px]:rounded-[2.4cqw] max-[900px]:border-0"><Icon className="h-[2cqw] w-[2cqw] max-[900px]:h-[5cqw] max-[900px]:w-[5cqw]"/></i>)}</div>
          <p className="flex flex-wrap items-center gap-[.7cqw] text-[length:1.2cqw] max-[900px]:mt-[2.4cqw] max-[900px]:gap-[2cqw] max-[900px]:text-[length:3.1cqw]"><em className="text-[length:1.6cqw] not-italic tracking-[.1em] text-[var(--accent)] max-[900px]:text-[length:4cqw]" aria-label="5 out of 5 stars">★★★★★</em>Client feedback</p>
          </div>
        </div>
      </div>
    </div>
  </section>
}