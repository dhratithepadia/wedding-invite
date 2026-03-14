import { motion } from "framer-motion";
import { useState } from "react";

export default function Intro({ onEnter, audioRef }) {
  const [open, setOpen] = useState(false);

  const handleEnter = () => {
    if (open) return;
    setOpen(true);

    // Start music (after user tap)
    if (!audioRef.current) {
      audioRef.current = new Audio("/music.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    audioRef.current.play().catch(() => {});

    // Enter invitation after full animation
    setTimeout(() => {
      onEnter();
    }, 2600);
  };

  return (
    <div className="intro-screen" onClick={handleEnter}>
      {/* BACKGROUND */}
      <motion.img
        src="/intro.jpg"
        alt="Wedding Background"
        className="intro-bg"
        initial={{ scale: 1 }}
        animate={{ scale: open ? 1.08 : 1 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
      />

      {/* SOFT GOLD GLOW */}
      <motion.div
        className="center-glow"
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />

      {/* OM GANESH SYMBOL */}
      <motion.div
        className="om-symbol"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: open ? 0 : 1,
          scale: open ? 0.9 : 1,
        }}
        transition={{ duration: 1.2 }}
      >
        🕉
      </motion.div>

      {/* LEFT DOOR */}
      <motion.div
        className="door door-left"
        animate={{ rotateY: open ? -110 : 0 }}
        transition={{ duration: 1.6, ease: "easeInOut", delay: 0.4 }}
      />

      {/* RIGHT DOOR */}
      <motion.div
        className="door door-right"
        animate={{ rotateY: open ? 110 : 0 }}
        transition={{ duration: 1.6, ease: "easeInOut", delay: 0.4 }}
      />

      {!open && <p className="intro-text">Tap to Open</p>}
    </div>
  );
}
