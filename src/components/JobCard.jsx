import { motion } from "framer-motion";
import StatusBadge from "./StatusBadge";

const JobCard = ({
  jobTitle,
  company,
  appliedDate,
  status,
}) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="rounded-2xl p-6 bg-white/40 backdrop-blur-md
                 border border-[#aaaaaa]/30 shadow-sm cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {jobTitle}
          </h3>
          <p className="text-sm text-[#bbbbbb] mt-1">
            {company}
          </p>
        </div>

        {/* Placeholder menu */}
        <span className="text-gray-400 text-xl leading-none">⋮</span>
      </div>

      {/* Meta */}
      <p className="text-sm text-gray-600 mt-4">
        Applied on: {appliedDate}
      </p>

      {/* Status */}
      <div className="mt-4">
        <StatusBadge status={status} />
      </div>
    </motion.div>
  );
};

export default JobCard;
