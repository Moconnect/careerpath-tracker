import { useState } from "react";
import { motion } from "framer-motion";
import StatCard from "../components/StatCard";
import JobsPanel from "../panels/JobsPanel";

const Dashboard = () => {
  const [activePanel, setActivePanel] = useState("jobs");

  const stats = [
    {
      key: "jobs",
      value: 1245,
      label: "Total Job Applications",
      icon: "users",
      color: "#d5defd",
    },
    {
      key: "interviews",
      value: 89,
      label: "Interviews",
      icon: "folder",
      color: "#f0cbd7",
    },
    {
      key: "skills",
      value: 342,
      label: "Skills Progress",
      icon: "check-circle",
      color: "#d5defd",
    },
    {
      key: "goals",
      value: 24,
      label: "Learning Goals",
      icon: "bell",
      color: "#f0cbd7",
    },
  ];

  return (
    <section className="bg-[#dbe6db] px-6 py-10 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Dashboard Overview
          </h1>
          <p className="text-[#bbbbbb] mt-2">
            Manage your career progress in one place
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10">
          
          {/* LEFT — Stats Tabs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {stats.map((stat) => (
              <StatCard
                key={stat.key}
                {...stat}
                active={activePanel === stat.key}
                onClick={() => setActivePanel(stat.key)}
              />
            ))}
          </motion.div>

          {/* RIGHT — Content Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="w-full"
          >
            {activePanel === "jobs" && <JobsPanel />}

            {activePanel === "interviews" && (
              <div className="text-gray-600">
                Interviews panel coming soon
              </div>
            )}

            {activePanel === "skills" && (
              <div className="text-gray-600">
                Skills panel coming soon
              </div>
            )}

            {activePanel === "goals" && (
              <div className="text-gray-600">
                Learning goals panel coming soon
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Dashboard;
