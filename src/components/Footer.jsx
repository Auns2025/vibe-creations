import React from 'react';
import {Facebook,Instagram,Linkedin,Youtube,Phone,Mail,MapPin,ArrowUpRight,ArrowUp} from 'lucide-react';
import {company,tagline,email,phones,address,nav,socials} from '../data/site';

const icons={facebook:Facebook,instagram:Instagram,linkedin:Linkedin,youtube:Youtube};
const services=nav.slice(1,-1);
const explore=[['Home','home'],['Our Works','work'],['About Us','about'],['Our Clients','clients'],['Contact','contact']];

export default function Footer(){
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-cta">
        <h2>Your story, our passion.</h2>
        <a href="#contact">Contact us <ArrowUpRight size={18}/></a>
      </div>
      <div className="footer-grid">
        <div className="footer-about">
          <a className="brand" href="#home"><img src="/logo.png" alt={company}/></a>
          <p>{tagline}</p>
          <div className="socials">{Object.entries(socials).map(([key,url])=>{const Icon=icons[key];return <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key}><Icon size={18}/></a>})}</div>
        </div>
        <nav aria-label="Services"><h3>Services</h3>{services.map(([n,id])=><a key={id} href={'#'+id}>{n}</a>)}</nav>
        <nav aria-label="Explore"><h3>Explore</h3>{explore.map(([n,id])=><a key={id} href={'#'+id}>{n}</a>)}</nav>
        <address><h3>Contact Us</h3>
          {phones.map(p=><a key={p} href={'tel:'+p.replace(/\s/g,'')}><Phone size={16}/>{p}</a>)}
          <a href={'mailto:'+email}><Mail size={16}/>{email}</a>
          <span><MapPin size={16}/>{address}</span>
        </address>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {company}. All rights reserved.</span>
        <a href="#home">Back to top <ArrowUp size={14}/></a>
      </div>
    </div>
  </footer>
}
