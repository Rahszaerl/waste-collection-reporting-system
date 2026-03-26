import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import LogoutButton from "../components/LogoutButton";

function Schedule() {
  const user = JSON.parse(localStorage.getItem("user"));

  const schedules = [
    {
      id: 1,
      day: "Monday",
      time: "6:00 AM - 12:00 PM",
      zone: "Zone A",
      areas: "Barangay 1, 2, 3",
      wasteType: "Residential & General Waste",
      color: "text-emerald-400",
    },
    {
      id: 2,
      day: "Tuesday",
      time: "7:00 AM - 1:00 PM",
      zone: "Zone B",
      areas: "Barangay 4, 5, 6",
      wasteType: "Commercial Waste",
      color: "text-blue-400",
    },
    {
      id: 3,
      day: "Wednesday",
      time: "6:00 AM - 12:00 PM",
      zone: "Zone C",
      areas: "Barangay 7, 8, 9",
      wasteType: "Bulk & Special Items",
      color: "text-amber-400",
    },
    {
      id: 4,
      day: "Thursday",
      time: "7:00 AM - 1:00 PM",
      zone: "Zone D",
      areas: "Barangay 10, 11, 12",
      wasteType: "Residential & General Waste",
      color: "text-violet-400",
    },
    {
      id: 5,
      day: "Friday",
      time: "6:00 AM - 12:00 PM",
      zone: "Zone A",
      areas: "Barangay 1, 2, 3",
      wasteType: "Residential & General Waste",
      color: "text-emerald-400",
    },
    {
      id: 6,
      day: "Saturday",
      time: "7:00 AM - 1:00 PM",
      zone: "Zone B",
      areas: "Barangay 4, 5, 6",
      wasteType: "Commercial Waste",
      color: "text-blue-400",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-slate-950 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <header className="border-b border-white/10 bg-white/5 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-xl font-bold tracking-wide text-emerald-400">
              Waste Collection System
            </h1>
          </motion.div>

          <motion.nav
            className="hidden items-center gap-4 text-sm md:flex"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {user?.role === "admin" && (
              <Link
                to="/admin"
                className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-900 transition hover:bg-cyan-300"
              >
                Dashboard
              </Link>
            )}

            <Link to="/" className="text-slate-300 hover:text-white">
              Home
            </Link>
            <Link to="/reports" className="text-slate-300 hover:text-white">
              Reports
            </Link>
            <Link to="/schedule" className="text-slate-300 hover:text-white">
              Schedule
            </Link>

            <LogoutButton />
          </motion.nav>
        </div>
      </header>

      <motion.main
        className="mx-auto max-w-7xl px-6 py-12"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <motion.div
          className="mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2
            variants={itemVariants}
            className="mb-2 text-4xl font-bold"
          >
            Collection Schedule
          </motion.h2>
          <motion.p variants={itemVariants} className="text-slate-300">
            Weekly waste collection schedule by zone and area
          </motion.p>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {schedules.map((schedule) => (
            <motion.div
              key={schedule.id}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl transition hover:border-white/20 hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{schedule.day}</h3>
                  <p className={`${schedule.color} font-semibold`}>
                    {schedule.zone}
                  </p>
                </div>
                <div className="text-right text-xs font-medium text-slate-400">
                  {schedule.time}
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                <div>
                  <p className="text-xs text-slate-400">Areas</p>
                  <p className="text-sm text-slate-200">{schedule.areas}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Waste Type</p>
                  <p className="text-sm text-slate-200">{schedule.wasteType}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          whileHover={{ y: -3 }}
          className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8"
        >
          <h3 className="flex items-center text-xl font-semibold text-sky-300">
            <span className="mr-3">ℹ️</span> Important Notes
          </h3>

          <ul className="mt-4 space-y-3 text-slate-300">
            <li className="flex items-start">
              <span className="mr-3">•</span>
              <span>
                Collection schedules are subject to change during public holidays
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span>
              <span>
                If collection is missed, please report it on the Reports page
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span>
              <span>
                Bulk items and special waste require advance notice - contact
                your barangay
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span>
              <span>
                Please ensure bins are placed at the curb by 6:00 AM on collection day
              </span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/reports"
              className="inline-block rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
            >
              Report Missed Collection
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/"
              className="inline-block rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </motion.main>
    </motion.div>
  );
}

export default Schedule;