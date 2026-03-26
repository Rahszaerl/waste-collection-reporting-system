import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import LogoutButton from "../components/LogoutButton";

function Reports() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        console.error(data.error || "Failed to fetch reports");
        return;
      }

      setReports(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to submit report");
        return;
      }

      alert("Report submitted successfully!");
      setTitle("");
      setDescription("");
      fetchReports();
    } catch (error) {
      console.error("Submit error:", error);
      alert("Failed to submit report");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    if (status === "Resolved") {
      return "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20";
    }

    if (status === "In Progress") {
      return "bg-sky-500/10 text-sky-300 border border-sky-500/20";
    }

    return "bg-amber-500/10 text-amber-300 border border-amber-500/20";
  };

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
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-xl font-bold tracking-wide text-emerald-400">
              Waste Collection System
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Submit and track community waste reports
            </p>
          </motion.div>

          <motion.nav
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Link
              to="/"
              className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-medium text-white transition hover:bg-white/10"
            >
              Back to Home
            </Link>

            <Link
              to="/schedule"
              className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-medium text-white transition hover:bg-white/10"
            >
              View Schedule
            </Link>

            <LogoutButton />
          </motion.nav>
        </div>
      </header>

      <motion.main
        className="mx-auto max-w-7xl px-6 py-10"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="mb-10 grid gap-8 lg:grid-cols-2">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={itemVariants}
              className="mb-3 inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300"
            >
              Community reporting
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold leading-tight md:text-5xl"
            >
              Report waste issues in a fast and simple way.
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-lg text-slate-300"
            >
              Submit complaints such as missed collection, overflowing bins,
              illegal dumping, and other waste-related concerns in your area.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h3 className="text-lg font-semibold text-emerald-300">
                  Easy Submission
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Create a report with a clear title and description in just a
                  few seconds.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h3 className="text-lg font-semibold text-sky-300">
                  Track Progress
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Monitor report status from pending to resolved as the admin
                  updates the system.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            whileHover={{ y: -3 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white">Create New Report</h3>
            <p className="mt-2 text-sm text-slate-400">
              Fill in the details below to submit a waste concern.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Report Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Overflowing garbage bin"
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400/40"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Description
                </label>
                <textarea
                  placeholder="Describe the issue and location..."
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400/40"
                  rows="6"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit Report"}
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-3xl font-bold text-white">Submitted Reports</h3>
              <p className="mt-1 text-slate-400">
                Review the reports you have submitted.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
            >
              Total: {reports.length}
            </motion.div>
          </div>

          {reports.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center"
            >
              <h4 className="text-xl font-semibold text-white">
                No reports yet
              </h4>
              <p className="mt-2 text-slate-400">
                Your submitted waste reports will appear here.
              </p>
            </motion.div>
          ) : (
            <motion.div
              className="grid gap-5"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {reports.map((report) => (
                <motion.div
                  key={report._id}
                  variants={itemVariants}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-white/20"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-3xl">
                      <h4 className="text-xl font-bold text-emerald-300">
                        {report.title}
                      </h4>
                      <p className="mt-2 text-slate-300">
                        {report.description}
                      </p>
                    </div>

                    <span
                      className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                        report.status
                      )}`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-4 text-sm text-slate-400">
                    Created: {new Date(report.createdAt).toLocaleString()}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.section>
      </motion.main>
    </motion.div>
  );
}

export default Reports;