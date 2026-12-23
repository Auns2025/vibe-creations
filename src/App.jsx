import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Feedback from "./components/Feedback";
import FAQ from "./components/FAQ";
import Loader from "./components/Loader";
import Hero from "./components/Hero";
import CursorTrail from "./components/CursorTrail";
import Clients from "./components/Clients";
import React, { useState, useCallback, useRef } from "react";
import { motion, MotionConfig, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Instagram,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import Header from "./components/Header";
import Reveal from "./components/Reveal";
import { hero, about, services, work } from "./data/content";
const Arrow = () => <ArrowUpRight size={24} />;
function WorksCarousel() {
  const [active, setActive] = useState(0);
  const startX = useRef(null);
  const previous = () => setActive((i) => (i - 1 + work.length) % work.length);
  const next = () => setActive((i) => (i + 1) % work.length);
  const touchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };
  const touchEnd = (e) => {
    if (startX.current === null) return;
    const distance = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(distance) > 45) {
      distance < 0 ? next() : previous();
    }
    startX.current = null;
  };
  return (
    <div className="works-mobile">
      <Reveal>
        <div className="works-mobile-head">
          <div>
            <div className="works-mobile-label">
              <i />
              01 / OUR WORKS
            </div>
            <h2>Featured Projects</h2>
          </div>
          <div
            className="works-mobile-nav"
            aria-label="Featured projects navigation"
          >
            <button
              type="button"
              onClick={previous}
              aria-label="Previous project"
            >
              <ArrowLeft size={19} />
            </button>
            <button type="button" onClick={next} aria-label="Next project">
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </Reveal>
      <div
        className="works-mobile-viewport"
        onTouchStart={touchStart}
        onTouchEnd={touchEnd}
        aria-live="polite"
      >
        <div
          className="works-mobile-track"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {work.map((w, i) => (
            <article
              className="works-mobile-slide"
              key={w.name}
              aria-hidden={i !== active}
            >
              <a href="#contact">
                <div className="works-mobile-photo">
                  <img
                    src={w.image}
                    alt={w.type}
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                  <span className="photo-arrow">
                    <Arrow />
                  </span>
                </div>
                <div className="card-caption">
                  <h3>{w.name}</h3>
                  <span>{w.type}</span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Header />
      <main id="home">
        <Hero isLoaded={!loading} />
        <div className="ticker" aria-hidden="true">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                MAKE IT FELT <b>✳</b> MAKE IT LAST <b>✳</b>{" "}
              </span>
            ))}
          </div>
        </div>
        <section id="work" className="wrap section">
          <div className="work-desktop">
            <CursorTrail>
              <Reveal>
                <div className="eyebrow">01 / OUR WORKS</div>
                <div className="section-head">
                  <h2>
                    Featured <em>Projects</em>
                  </h2>
                  <p>
                    From live concerts and corporate events to cinematic
                    productions, we capture every moment with creativity,
                    precision, and purpose. Explore our work and discover how we
                    bring extraordinary experiences to life.
                  </p>
                </div>
              </Reveal>
            </CursorTrail>
            <div className="work-grid">
              {work.map((w, i) => (
                <Reveal key={w.name} className={"work-card work-" + i}>
                  <a href="#contact">
                    <div className="photo">
                      <img loading="lazy" src={w.image} alt={w.type} />
                      <span className="photo-arrow">
                        <Arrow />
                      </span>
                    </div>
                    <div className="card-caption">
                      <h3>{w.name}</h3>
                      <span>{w.type}</span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
            <p className="note">
              Illustrative photography · Production categories
            </p>
          </div>
          <WorksCarousel />
        </section>
        <section id="services" className="services section">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">02 / OUR SERVICES</div>
              <div className="section-head">
                <h2>
                  Built to <em>create.</em>
                </h2>
                <p>
                  One creative partner, from the first idea to the final frame.
                </p>
              </div>
            </Reveal>
            <div className="service-grid">
              {services.map((s, i) => (
                <Reveal key={s.name}>
                  <a
                    href="#contact"
                    id={s.name.toLowerCase().replace(" ", "-")}
                    className="service-card"
                  >
                    <div className="photo">
                      <img loading="lazy" src={s.image} alt={s.name} />
                    </div>
                    <div className="service-info">
                      <span>0{i + 1} /</span>
                      <Arrow />
                      <h3>{s.name}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="wrap section about">
          <Reveal>
            <div className="photo">
              <img
                loading="lazy"
                src={about}
                alt="Photographer working with professional camera"
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="eyebrow">03 / ABOUT US</div>
            <h2>
              Human stories.
              <br />
              <em>Creative eyes.</em>
            </h2>
            <p>
              At Vibe Creations Media LLC, we specialize in turning your moments
              into timeless visual treasures. We are storytellers focused on
              creativity, precision and quality.
            </p>
            <p>
              We see ourselves as your creative partners. Our goal is to
              transform your vision into a masterpiece that resonates with your
              audience and leaves a lasting impression.
            </p>
            <a className="pill" href="#contact">
              Meet your creative partner <Arrow />
            </a>
          </Reveal>
        </section>
        <Clients />
        <Feedback />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
