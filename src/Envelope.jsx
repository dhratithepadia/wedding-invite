import { motion } from "framer-motion";
import { useState } from "react";

export default function Envelope({ onOpen }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);

    // Play music (allowed after click)
    const audio = new Audio("/music.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audio.play().catch(() => {});

    // Redirect after animation
    setTimeout(() => {
      onOpen();
    }, 2200);
  };

  return (
    <div className="envelope-screen" onClick={handleOpen}>
      {/* Sparkles */}
      {[...Array(20)].map((_, i) => (
        <motion.span
          key={i}
          className="sparkle"
          animate={{ y: [-20, -120], opacity: [0, 1, 0] }}
          transition={{
            duration: 2,
            delay: Math.random() * 1.5,
            repeat: Infinity,
          }}
          style={{ left: `${Math.random() * 100}%` }}
        />
      ))}

      {/* FULL PAGE FLAP */}
      <motion.div
        className="envelope-flap-full"
        animate={{
          rotateX: opened ? -180 : 0,
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {/* WAX SEAL (CENTERED ON SCREEN) */}
      {!opened && (
        <motion.img
          src="/wax-seal.png"
          className="wax-seal"
          whileTap={{ scale: 0.85 }}
          animate={{
            scale: opened ? 0 : 1,
            opacity: opened ? 0 : 1,
          }}
          transition={{ duration: 0.4 }}
        />
      )}

      {!opened && <p className="envelope-text">Tap to Open Invitation</p>}
    </div>
  );
}
