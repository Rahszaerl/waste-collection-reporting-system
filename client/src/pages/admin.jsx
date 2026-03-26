import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import LogoutButton from "../components/LogoutButton";

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [stats, setStats] = useState({
    totalReports: 0,
    pendingReports: 0,
    resolvedReports: 0,
    totalUsers: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchAdminStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        console.error(data.error || "Failed to fetch admin stats");
        return;
      }

      setStats(data);
    } catch (error) {
      console.error("Admin stats fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const statCards = [
    {
      title: "Total Reports",
      value: stats.totalReports,
      accent: "text-cyan-300",
      dot: "bg-cyan-400",
      subtext: "All submitted reports",
    },
    {
      title: "Pending Reports",
      value: stats.pendingReports,
      accent: "text-amber-300",
      dot: "bg-amber-400",
      subtext: "Waiting for admin action",
    },
    {
      title: "Resolved Reports",
      value: stats.resolvedReports,
      accent: "text-emerald-300",
      dot: "bg-emerald-400",
      subtext: "Completed successfully",
    },
    {
      title: "Registered Users",
      value: stats.totalUsers,
      accent: "text-violet-300",
      dot: "bg-violet-400",
      subtext: "Total active accounts",
    },
  ];

  const pendingPercent =
    stats.totalReports > 0
      ? Math.round((stats.pendingReports / stats.totalReports) * 100)
      : 0;

  const resolvedPercent =
    stats.totalReports > 0
      ? Math.round((stats.resolvedReports / stats.totalReports) * 100)
      : 0;

  const otherReports =
    stats.totalReports - stats.pendingReports - stats.resolvedReports > 0
      ? stats.totalReports - stats.pendingReports - stats.resolvedReports
      : 0;

  const otherPercent =
    stats.totalReports > 0
      ? Math.round((otherReports / stats.totalReports) * 100)
      : 0;

  const chartBars = [
    {
      label: "Pending",
      value: stats.pendingReports,
      percent: pendingPercent,
      color: "bg-amber-400",
      text: "text-amber-300",
    },
    {
      label: "Resolved",
      value: stats.resolvedReports,
      percent: resolvedPercent,
      color: "bg-emerald-400",
      text: "text-emerald-300",
    },
    {
      label: "Other",
      value: otherReports,
      percent: otherPercent,
      color: "bg-cyan-400",
      text: "text-cyan-300",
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
      className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#243b7a,_#0b1230_45%,_#050a1d_100%)] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="flex min-h-screen">
        <motion.aside
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="hidden w-64 border-r border-white/10 bg-[#0a112d]/80 backdrop-blur lg:flex lg:flex-col"
        >
          <div className="border-b border-white/10 px-6 py-5">
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            <p className="mt-1 text-sm text-slate-400">
              Waste Collection System
            </p>
          </div>

          <nav className="flex-1 px-4 py-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Main
            </p>

            <div className="space-y-2">
              <Link
                to="/admin"
                className="flex items-center rounded-xl bg-cyan-400/10 px-4 py-3 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/15"
              >
                Dashboard
              </Link>

              <Link
                to="/admin/reports"
                className="flex items-center rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Manage Reports
              </Link>

              <Link
                to="/schedule"
                className="flex items-center rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Schedule
              </Link>
            </div>
          </nav>

          <div className="border-t border-white/10 px-4 py-4">
            <LogoutButton />
          </div>
        </motion.aside>

        <motion.main
          className="flex-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <header className="border-b border-white/10 bg-[#0c1435]/50 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  You are here · Admin · Dashboard
                </p>
                <h2 className="mt-2 text-4xl font-semibold text-white">
                  Analytics
                </h2>
              </motion.div>

              <motion.div
                className="flex flex-wrap items-center gap-3"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  Admin: {user?.name || "User"}
                </div>

                <Link
                  to="/"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Back to Home
                </Link>

                <Link
                  to="/admin/reports"
                  className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Manage Reports
                </Link>
              </motion.div>
            </div>
          </header>

          <div className="space-y-6 p-6">
            <motion.section
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {statCards.map((card) => (
                <motion.div
                  key={card.title}
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/10 bg-[#121c47]/80 p-5 shadow-xl shadow-black/20 transition duration-200 hover:border-white/20"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-400">{card.title}</p>
                      <h3 className={`mt-4 text-4xl font-bold ${card.accent}`}>
                        {loading ? "..." : card.value}
                      </h3>
                    </div>

                    <span
                      className={`mt-1 h-3 w-3 rounded-full ${card.dot}`}
                    ></span>
                  </div>

                  <p className="mt-4 text-sm text-slate-500">{card.subtext}</p>
                </motion.div>
              ))}
            </motion.section>

            <section className="grid gap-6 xl:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                whileHover={{ y: -3 }}
                className="rounded-3xl border border-white/10 bg-[#121c47]/80 p-6 shadow-xl shadow-black/20 xl:col-span-8"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      Reports Overview
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Live system summary based on current database values.
                    </p>
                  </div>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-300">
                    Live Data
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <p className="text-sm text-slate-400">Total Reports</p>
                    <h4 className="mt-3 text-3xl font-bold text-cyan-300">
                      {loading ? "..." : stats.totalReports}
                    </h4>
                    <p className="mt-2 text-sm text-slate-500">
                      Overall submitted waste reports in the system.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <p className="text-sm text-slate-400">Total Users</p>
                    <h4 className="mt-3 text-3xl font-bold text-violet-300">
                      {loading ? "..." : stats.totalUsers}
                    </h4>
                    <p className="mt-2 text-sm text-slate-500">
                      Registered users with access to the platform.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <p className="text-sm text-slate-400">Pending Cases</p>
                    <h4 className="mt-3 text-3xl font-bold text-amber-300">
                      {loading ? "..." : stats.pendingReports}
                    </h4>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                      <motion.div
                        className="h-full rounded-full bg-amber-400"
                        initial={{ width: 0 }}
                        animate={{
                          width:
                            stats.totalReports > 0
                              ? `${(stats.pendingReports / stats.totalReports) * 100}%`
                              : "0%",
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      ></motion.div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <p className="text-sm text-slate-400">Resolved Cases</p>
                    <h4 className="mt-3 text-3xl font-bold text-emerald-300">
                      {loading ? "..." : stats.resolvedReports}
                    </h4>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                      <motion.div
                        className="h-full rounded-full bg-emerald-400"
                        initial={{ width: 0 }}
                        animate={{
                          width:
                            stats.totalReports > 0
                              ? `${(stats.resolvedReports / stats.totalReports) * 100}%`
                              : "0%",
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      ></motion.div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <div className="space-y-6 xl:col-span-4">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                  whileHover={{ y: -3 }}
                  className="rounded-3xl border border-white/10 bg-[#121c47]/80 p-6 shadow-xl shadow-black/20"
                >
                  <h3 className="text-xl font-semibold text-white">
                    Quick Actions
                  </h3>

                  <div className="mt-5 grid gap-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/admin/reports"
                        className="block rounded-xl bg-cyan-400 px-4 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-300"
                      >
                        Manage Reports
                      </Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/schedule"
                        className="block rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                      >
                        View Schedule
                      </Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/"
                        className="block rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                      >
                        Main Site
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.28 }}
                  whileHover={{ y: -3 }}
                  className="rounded-3xl border border-white/10 bg-[#121c47]/80 p-6 shadow-xl shadow-black/20"
                >
                  <div className="mb-5">
                    <h3 className="text-xl font-semibold text-white">
                      Status Chart
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Report distribution based on current status.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {chartBars.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.15 + index * 0.08 }}
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <span className={`text-sm font-medium ${item.text}`}>
                            {item.label}
                          </span>
                          <span className="text-sm text-slate-300">
                            {loading ? "..." : `${item.value} (${item.percent}%)`}
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                          <motion.div
                            className={`h-full rounded-full ${item.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: loading ? "0%" : `${item.percent}%` }}
                            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 + index * 0.08 }}
                          ></motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3"
                    >
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Pending
                      </p>
                      <p className="mt-2 text-lg font-bold text-amber-300">
                        {loading ? "..." : stats.pendingReports}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3"
                    >
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Resolved
                      </p>
                      <p className="mt-2 text-lg font-bold text-emerald-300">
                        {loading ? "..." : stats.resolvedReports}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3"
                    >
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Other
                      </p>
                      <p className="mt-2 text-lg font-bold text-cyan-300">
                        {loading ? "..." : otherReports}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </section>
          </div>
        </motion.main>
      </div>
    </motion.div>
  );
}

export default AdminDashboard;