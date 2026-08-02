import { motion } from "framer-motion";

function FloatingParticles() {
  return (
    <>
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-purple-400 rounded-full opacity-60"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [0, -50, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + Math.random() * 5,
          }}
        />
      ))}
    </>
  );
}

export default FloatingParticles;