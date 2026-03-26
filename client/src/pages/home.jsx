// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";

function Home() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10 bg-white/5 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-wide text-emerald-400">
            Waste Collection System
          </h1>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link to="/" className="text-slate-300 hover:text-white">
              Home
            </Link>
            <Link to="/reports" className="text-slate-300 hover:text-white">
              Reports
            </Link>
            <Link to="/schedule" className="text-slate-300 hover:text-white">
              Schedule
            </Link>

            {user.role === "admin" && (
              <Link to="/admin" className="text-slate-300 hover:text-white">
                Admin
              </Link>
            )}

            <LogoutButton />
          </nav>
        </div>
      </header>

      <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-3 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300"
          >
            Smarter community waste management
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold leading-tight md:text-6xl"
          >
            Report waste issues and track collection with ease.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-xl text-lg text-slate-300"
          >
            A modern waste collection and reporting platform for residents,
            collectors, and administrators.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              to="/reports"
              className="rounded-2xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-500/20"
            >
              Create Report
            </Link>

            <Link
              to="/schedule"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white"
            >
              View Schedule
            </Link>

            {user.role === "admin" && (
              <Link
                to="/admin"
                className="rounded-2xl border border-sky-400/20 bg-sky-400/10 px-6 py-3 font-semibold text-sky-300"
              >
                Open Admin Dashboard
              </Link>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid gap-4"
        >
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-emerald-300">
              Quick Reporting
            </h3>
            <p className="mt-2 text-slate-300">
              Residents can submit missed collection, illegal dumping, and bin
              overflow reports.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-sky-300">
              Live Monitoring
            </h3>
            <p className="mt-2 text-slate-300">
              Track report progress from pending to resolved in one dashboard.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-amber-300">
              Collection Scheduling
            </h3>
            <p className="mt-2 text-slate-300">
              Show collection days by zone, barangay, or waste category.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default Home;