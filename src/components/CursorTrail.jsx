import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { work, services } from "../data/content";
const images = [...work, ...services].map((x) => x.image);
export default function CursorTrail({ children }) {
  const [items, setItems] = useState([]);
  const last = useRef(null),
    seq = useRef(0),
    timers = useRef(new Set());
  const reduced = useReducedMotion();
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  function move(e) {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    if (last.current && Math.hypot(x - last.current.x, y - last.current.y) < 85)
      return;
    last.current = { x, y };
    const id = seq.current++;
    setItems((a) => [
      ...a.slice(-6),
      { id, x, y, src: images[id % images.length] },
    ]);
    const t = setTimeout(() => {
      setItems((a) => a.filter((v) => v.id !== id));
      timers.current.delete(t);
    }, 650);
    timers.current.add(t);
  }
  return (
    <div
      className="trail-zone"
      onPointerMove={move}
      onPointerLeave={() => {
        last.current = null;
        setItems([]);
      }}
    >
      {children}
      <div className="trail-layer" aria-hidden="true">
        <AnimatePresence>
          {items.map((v) => (
            <motion.img
              key={v.id}
              src={v.src}
              style={{ left: v.x, top: v.y }}
              initial={{
                opacity: 0,
                scale: 0.65,
                filter: "blur(9px)",
                x: "-50%",
                y: "-50%",
              }}
              animate={{ opacity: 0.95, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(12px)", y: "-25%" }}
              transition={{ type: "spring", stiffness: 170, damping: 20 }}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
