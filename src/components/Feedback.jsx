import React from 'react';
import Reveal from './Reveal';
import {testimonials} from '../data/site';

export default function Feedback(){
  return <section className="wrap section feedback">
    <Reveal><div className="eyebrow">05 / CLIENT FEEDBACK</div><h2>Kind <em>words.</em></h2></Reveal>
    <div className="feedback-grid">{testimonials.map(t=><Reveal key={t.name}><figure>
      <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>“{t.quote}”</blockquote>
      <figcaption><strong>{t.name}</strong><span>{t.city}</span></figcaption>
    </figure></Reveal>)}</div>
  </section>
}
