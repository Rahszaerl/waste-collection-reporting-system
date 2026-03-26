import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setReports(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const filteredReports = useMemo(() => {
    if (statusFilter === "All") return reports;
    return reports.filter((r) => r.status === statusFilter);
  }, [reports, statusFilter]);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/reports/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });

    fetchReports();
  };

  const deleteReport = async (id) => {
    if (!confirm("Delete report?")) return;

    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/reports/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setReports((prev) => prev.filter((r) => r._id !== id));
  };

  const statusColor = (status) => {
    if (status === "Resolved") return "text-emerald-300 bg-emerald-500/10";
    if (status === "In Progress") return "text-sky-300 bg-sky-500/10";
    return "text-amber-300 bg-amber-500/10";
  };

  return (
    <motion.div
      className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#243b7a,_#0b1230_45%,_#050a1d_100%)] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <motion.div
        className="mx-auto max-w-7xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <motion.div
          className="mb-8 flex items-center justify-between"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h1 className="text-4xl font-bold">Manage Reports</h1>
            <p className="text-sm text-slate-400">
              Review and update report statuses
            </p>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/admin"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 hover:bg-white/10"
            >
              Back to Dashboard
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-slate-900 px-4 py-2 text-white outline-none"
          >
            <option className="bg-slate-900 text-white">All</option>
            <option className="bg-slate-900 text-white">Pending</option>
            <option className="bg-slate-900 text-white">In Progress</option>
            <option className="bg-slate-900 text-white">Resolved</option>
          </select>
        </motion.div>

        {loading ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            Loading...
          </motion.p>
        ) : filteredReports.length === 0 ? (
          <motion.div
            className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-slate-400"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            No reports found.
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredReports.map((report, index) => (
              <motion.div
                key={report._id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#121c47]/80 p-5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                whileHover={{ y: -3 }}
              >
                <div>
                  <h2 className="text-lg font-semibold text-cyan-300">
                    {report.title}
                  </h2>

                  <p className="mt-1 text-slate-300">{report.description}</p>

                  <span
                    className={`inline-block mt-2 rounded px-3 py-1 text-xs ${statusColor(
                      report.status
                    )}`}
                  >
                    {report.status}
                  </span>
                </div>

                <div className="flex gap-2">
                  <select
                    value={report.status}
                    onChange={(e) => updateStatus(report._id, e.target.value)}
                    className="rounded bg-slate-900 px-3 py-2"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>

                  <motion.button
                    onClick={() => deleteReport(report._id)}
                    className="rounded bg-red-600 px-3 py-2"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Delete
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default AdminReports;