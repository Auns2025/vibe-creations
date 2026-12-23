import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
export default function Loader({ onDone }) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const words = [
    "CONCERTS",
    "PHOTOGRAPHY",
    "VIDEOGRAPHY",
    "LIVE STREAMING",
    "CINEMATOGRAPHY",
  ];
  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    const t = setInterval(() => setStep((s) => Math.min(s + 1, 4)), 360);
    const end = setTimeout(onDone, 2200);
    return () => {
      clearInterval(t);
      clearTimeout(end);
    };
  }, [onDone, reduced]);
  return (
    <motion.div
      className="loader"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-label="Loading website"
    >
      <span>VIBE CREATIONS MEDIA</span>
      <div className="loader-word">
        <AnimatePresence mode="wait">
          <motion.strong
            key={step}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            {words[step]}
          </motion.strong>
        </AnimatePresence>
      </div>
      <div className="loader-track">
        <motion.i
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.2, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
