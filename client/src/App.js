import React, { useEffect, useState, useRef, useState as useReactState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

function App() {
  const [stats, setStats] = useState(null);
  const [imgError, setImgError] = useReactState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get("http://localhost:5000/api/stats");
      setStats(res.data);
      setHistory(prev => {
        const next = [...prev, {
          time: new Date().toLocaleTimeString(),
          cpu: parseFloat(res.data.cpu),
          ram: parseFloat(res.data.mem.used),
        }];
        return next.length > 20 ? next.slice(next.length - 20) : next;
      });
    };
    fetchStats();
    const interval = setInterval(fetchStats, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!stats) return <p className="text-gray-200 bg-gray-900 min-h-screen flex items-center justify-center">Loading...</p>;

  // Defensive checks for GPU info
  const gpu = stats.gpu || {};

  const memData = [
    { name: "Used", value: parseFloat(stats.mem.used) },
    { name: "Free", value: 100 - parseFloat(stats.mem.used) },
  ];

  const cpuData = [
    { name: "Load", value: parseFloat(stats.cpu) },
    { name: "Idle", value: 100 - parseFloat(stats.cpu) },
  ];

  // Scale down chart and container sizes
  const chartSize = 190;

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 shadow-2xl rounded-2xl p-8 w-full max-w-4xl flex flex-col items-center">
        {/* Header */}
        <div className="flex items-center mb-6 bg-gray-700 p-4 rounded-xl w-full justify-center">
          {!imgError ? (
            <img
              src="/raspberry-pi.png"
              alt="Pi"
              className="h-14 mr-4 rounded-lg shadow-lg object-contain"
              style={{ width: "auto" }}
              onError={() => setImgError(true)}
            />
          ) : (
            <span
              className="h-14 mr-4 flex items-center justify-center rounded-lg shadow-lg bg-gray-700 text-gray-200 text-3xl font-bold"
              style={{ minWidth: "3.5rem", minHeight: "3.5rem" }}
            >
              Pi
            </span>
          )}
          <h1 className="text-3xl font-bold text-gray-100 pr-4">
            System Monitor
          </h1>
          <span className="text-gray-400 font-semibold text-lg">OS:</span>
          <span className="ml-3 text-gray-200 text-lg">{stats.os}</span>
        </div>

        {/* Main stats row */}
        <div className="flex flex-row justify-between w-full mb-8 gap-8">
          {/* CPU */}
          <div className="flex-1 flex flex-col items-center">
            <PieChart width={chartSize} height={chartSize}>
              <Pie
                data={cpuData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#6366f1"
                label={({ name, percent }) =>
                  `${(percent * 100).toFixed(0)}%`
                }
                labelStyle={{ fontSize: 14, fill: "#fff" }}
              >
                <Cell fill="#10b981" />
                <Cell fill="#6c6e72ff" />
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#22223b", border: "none", color: "#fff" }}
                itemStyle={{ color: "#fff" }}
              />
            </PieChart>
            <div className="mt-2 text-center">
              <div className="text-gray-400 font-semibold text-base">CPU: {stats.cpuModel}</div>
              <div className="text-green-400 font-bold text-xl">{stats.cpu}%</div>
              <div className="text-gray-400 text-base">
                Temp: <span className="text-red-400 font-bold">{stats.cpuTemp}°C</span>
              </div>
            </div>
          </div>
          {/* RAM */}
          <div className="flex-1 flex flex-col items-center">
            <PieChart width={chartSize} height={chartSize}>
              <Pie
                data={memData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#6366f1"
                label={({ name, percent }) =>
                  `${(percent * 100).toFixed(0)}%`
                }
                labelStyle={{ fontSize: 14, fill: "#fff" }}
              >
                <Cell fill="#f59e42" />
                <Cell fill="#6c6e72ff" />
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#22223b", border: "none", color: "#fff" }}
                itemStyle={{ color: "#fff" }}
              />
            </PieChart>
            <div className="mt-2 text-center">
              <div className="text-gray-400 font-semibold text-base">RAM</div>
              <div className="text-gray-200 text-base">
                {stats.mem.total} MB
              </div>
              <div className="text-yellow-400 font-bold text-xl">
                {stats.mem.used}%
              </div>
            </div>
          </div>
        </div>

        {/* Per-core CPU usage and GPU info row */}
        <div className="flex flex-row w-full gap-8 mb-8">
          {/* Per-core CPU usage */}
          <div className="flex-1 bg-gray-700 rounded-xl p-4 mr-2">
            <div className="grid grid-cols-2 gap-2">
              {stats.cpuCores && stats.cpuCores.map((core, idx) => (
                <div
                  key={idx}
                  className="bg-gray-800 rounded px-3 py-1 flex items-center justify-between"
                >
                  <span className="text-gray-300 text-base">Core {idx}:</span>
                  <span className="text-green-400 font-bold text-base">{core}%</span>
                </div>
              ))}
            </div>
          </div>
          {/* GPU info */}
          <div className="flex-1 bg-gray-700 rounded-xl p-4 ml-2 flex flex-col justify-center">
            <div>
              <span className="text-gray-400 font-semibold text-base">GPU:</span>
              <span className="ml-3 text-gray-200 text-base">{gpu.name || "N/A"}</span>
            </div>
            <div>
              <span className="text-gray-400 font-semibold text-base">VRAM:</span>
              <span className="ml-3 text-gray-200 text-base">{gpu.memoryTotal || "N/A"} MB</span>
            </div>
          </div>
        </div>

        {/* Stats (Last Minute) */}
        <div className="bg-gray-700 rounded-xl p-4 w-full">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={history}>
              <XAxis dataKey="time" tick={{ fill: "#d1d5db", fontSize: 12 }} />
              <YAxis tick={{ fill: "#d1d5db", fontSize: 12 }} domain={[0, 100]} />
              <RechartsTooltip contentStyle={{ backgroundColor: "#22223b", border: "none", color: "#fff" }} />
              <Legend />
              <Line type="monotone" dataKey="cpu" stroke="#10b981" name="CPU" dot={false} strokeWidth={2} />
              <Line type="monotone" dataKey="ram" stroke="#f59e42" name="RAM" dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;
