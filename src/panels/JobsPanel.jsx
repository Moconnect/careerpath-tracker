import { motion } from "framer-motion";
import JobCard from "../components/JobCard";

const mockJobs = []; // empty for now (empty state)

const filters = ["All", "Applied", "Interview", "Offer", "Rejected"];

const JobsPanel = () => {
  return (
    <section className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Job Applications
        </h2>
        <p className="text-[#bbbbbb] mt-1">
          Track and manage your job search
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-8 overflow-x-auto">
        {filters.map((filter) => (
          <button
            key={filter}
            className="px-4 py-2 rounded-full text-sm font-medium
                       bg-white/40 backdrop-blur border border-[#aaaaaa]/30
                       hover:bg-white/60 transition"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Content */}
      {mockJobs.length === 0 ? (
        /* Empty State */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 rounded-2xl
                     bg-white/30 backdrop-blur border border-[#aaaaaa]/20"
        >
          <p className="text-lg font-medium text-gray-700">
            No job applications yet
          </p>
          <p className="text-[#bbbbbb] mt-2">
            Start tracking your applications to stay organized.
          </p>

          <button
            className="mt-6 px-6 py-3 rounded-full font-medium
                       bg-[#d5defd] text-gray-900 hover:opacity-90 transition"
          >
            Add your first job
          </button>
        </motion.div>
      ) : (
        /* Job Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockJobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>
      )}
    </section>
  );
};

export default JobsPanel;
