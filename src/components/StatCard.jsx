import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const ICONS = {
  users: (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  folder: (
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 2h5a2 2 0 0 1 2 2z" />
  ),
  "check-circle": (
    <>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </>
  ),
};

const StatCard = ({ value, label, icon, color, active, onClick }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const duration = 800;
    const step = value / (duration / 16);

    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`rounded-2xl p-6 cursor-pointer transition
        backdrop-blur-md border shadow-sm
        ${
          active
            ? "bg-white/60 border-2"
            : "bg-white/40 border"
        }`}
      style={{ borderColor: color }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            className="text-3xl font-bold"
            style={{ color }}
          >
            {count}
          </p>
          <p className="text-[#bbbbbb] mt-1">
            {label}
          </p>
        </div>

        <div
          className="p-3 rounded-full"
          style={{ backgroundColor: `${color}30` }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{ color }}
          >
            {ICONS[icon]}
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;