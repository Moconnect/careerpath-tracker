import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const images = [
  "/mockups/dashboard.png",
  "/mockups/jobs.png",
  "/mockups/skills.png",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      3500
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center px-6 pt-24 overflow-hidden bg-gradient-to-br from-[#dbe6db] via-[#d5defd] to-[#f0cbd7]">
      
      {/* Ambient Glow */}
      <motion.div
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-[#d5defd]/40 blur-[120px] rounded-full top-1/3 left-1/2 -translate-x-1/2"
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Track Your Career Progress
          </h1>

          <p className="mt-6 text-gray-600 max-w-xl mx-auto lg:mx-0">
            Organize job applications, skills, and learning goals in one calm,
            modern dashboard.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            
            {/* Get Started → Auth */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/auth")}
              className="px-8 py-3 rounded-full bg-[#d5defd] text-gray-800 font-semibold shadow-md"
            >
              Get Started
            </motion.button>

            {/* View Dashboard → Protected */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/dashboard")}
              className="px-8 py-3 rounded-full border border-[#aaaaaa] text-gray-700 hover:bg-[#f0cbd7]/40"
            >
              View Dashboard
            </motion.button>

          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-lg mx-auto">
          <div className="rounded-xl overflow-hidden shadow-xl bg-white/60 backdrop-blur-md border border-[#aaaaaa]">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={images[index]}
                alt="Preview"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5 }}
                className="w-full h-auto object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
