import { motion } from "framer-motion";

export default function FlowerShower() {
  return (
    <div className="flower-shower">
      {[...Array(14)].map((_, i) => (
        <motion.img
          key={i}
          src="/petal.png"
          className="petal"
          style={{
    width: `${30 + Math.random() * 30}px`, // 🔥 random size
  }}
          initial={{
            y: -100,
            x: Math.random() * window.innerWidth,
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 360,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 6 + Math.random() * 3,
            delay: Math.random() * 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
