import { motion } from "framer-motion";

const AuthCard = ({ children }) => {
  return (
    <motion.div
      initial={{ scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md rounded-2xl bg-white/40 backdrop-blur-md border border-[#aaaaaa]/30 shadow-xl p-8"
    >
      <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
        CareerTrack
      </h1>
      {children}
    </motion.div>
  );
};

export default AuthCard;
