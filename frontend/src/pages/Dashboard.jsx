import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/Navbar";
import EmailScanner from "../components/EmailScanner";
import URLScanner from "../components/URLScanner";
import VirusTotalScanner from "../components/VirusTotalScanner";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  async function fetchHistory() {
    try {
      const res = await API.get("/history/");
      setHistory(res.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchHistory();

    const interval = setInterval(() => {
      setDarkMode(
        localStorage.getItem("theme") === "dark"
      );
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const totalScans = history.length;

  const threatsFound = history.filter(
    (scan) =>
      scan.result === "PHISHING" ||
      scan.result === "HIGH"
  ).length;

  const safeEmails = history.filter(
    (scan) =>
      scan.result === "SAFE" ||
      scan.result === "LOW"
  ).length;

  const chartData = [
    {
      name: "Threats",
      value: threatsFound,
    },
    {
      name: "Safe",
      value: safeEmails,
    },
  ];

  const COLORS = ["#ef4444", "#22c55e"];

  return (
    <div
      className={`min-h-screen p-8 transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Navbar />

      <div className="mb-6">
        <h1 className="text-4xl font-bold">
          CyberShield AI Dashboard
        </h1>

        <p
          className={`mt-2 ${
            darkMode
              ? "text-gray-300"
              : "text-gray-500"
          }`}
        >
          AI Powered Threat Detection Platform
        </p>
      </div>

      {/* Stats Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div
          className={`p-6 rounded-2xl shadow ${
            darkMode
              ? "bg-gray-800"
              : "bg-white"
          }`}
        >
          <h2 className="text-lg font-semibold">
            Total Scans
          </h2>

          <p className="text-3xl font-bold mt-2">
            {totalScans}
          </p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow ${
            darkMode
              ? "bg-gray-800"
              : "bg-white"
          }`}
        >
          <h2 className="text-lg font-semibold">
            Threats Found
          </h2>

          <p className="text-3xl font-bold mt-2 text-red-500">
            {threatsFound}
          </p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow ${
            darkMode
              ? "bg-gray-800"
              : "bg-white"
          }`}
        >
          <h2 className="text-lg font-semibold">
            Safe Scans
          </h2>

          <p className="text-3xl font-bold mt-2 text-green-500">
            {safeEmails}
          </p>
        </div>

      </div>

      {/* Scanners */}

      <EmailScanner />

      <URLScanner />

      <VirusTotalScanner />

      {/* Analytics */}

      <div
        className={`p-6 rounded-2xl shadow mt-8 ${
          darkMode
            ? "bg-gray-800"
            : "bg-white"
        }`}
      >
        <h2 className="text-2xl font-bold mb-4">
          Threat Analytics
        </h2>

        <div className="h-80">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>

              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                outerRadius={120}
                label
              >
                {chartData.map(
                  (entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  )
                )}
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

        </div>
      </div>

      {/* PDF Report */}

      <div
        className={`p-6 rounded-2xl shadow mt-8 ${
          darkMode
            ? "bg-gray-800"
            : "bg-white"
        }`}
      >
        <h2 className="text-2xl font-bold mb-4">
          Security Report
        </h2>

        <p className="mb-4">
          Download a PDF report of your latest scan.
        </p>

        <a
          href="http://127.0.0.1:8000/report/generate"
          target="_blank"
          rel="noreferrer"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Download PDF Report
        </a>
      </div>

      {/* Recent Scans */}

      <div
        className={`p-6 rounded-2xl shadow mt-8 ${
          darkMode
            ? "bg-gray-800"
            : "bg-white"
        }`}
      >
        <h2 className="text-2xl font-bold mb-4">
          Recent Scans
        </h2>

        <table className="w-full">

          <thead>
            <tr className="border-b">

              <th className="text-left p-2">
                Type
              </th>

              <th className="text-left p-2">
                Result
              </th>

              <th className="text-left p-2">
                Confidence
              </th>

            </tr>
          </thead>

          <tbody>

            {history.map((scan) => (

              <tr
                key={scan.id}
                className="border-b"
              >
                <td className="p-2">
                  {scan.scan_type}
                </td>

                <td
                  className={`p-2 font-bold ${
                    scan.result === "PHISHING" ||
                    scan.result === "HIGH"
                      ? "text-red-500"
                      : "text-green-500"
                  }`}
                >
                  {scan.result}
                </td>

                <td className="p-2">
                  {scan.confidence}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}