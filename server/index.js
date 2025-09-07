const express = require("express");
const si = require("systeminformation");
const cors = require("cors");
const { execSync } = require("child_process");

const app = express();
app.use(cors());

app.get("/api/stats", async (req, res) => {
  const cpu = await si.currentLoad();
  const mem = await si.mem();
  const osInfo = await si.osInfo();
  const gpu = (await si.graphics()).controllers[0] || {};
  const cpuInfo = await si.cpu();

  // Use vcgencmd to get CPU temperature
  let cpuTemp = "N/A";
  try {
    const tempOutput = execSync("vcgencmd measure_temp").toString();
    // temp=42.0'C
    cpuTemp = tempOutput.match(/temp=([\d.]+)/)[1];
  } catch (e) {
    cpuTemp = "N/A";
  }

  res.json({
    cpu: cpu.currentLoad.toFixed(2),
    cpuCores: cpu.cpus.map((core) => core.load.toFixed(2)), // Array of per-core usage
    mem: {
      total: (mem.total / 1024 / 1024).toFixed(0),
      used: ((mem.active / mem.total) * 100).toFixed(2),
    },
    os: osInfo.distro,
    gpu: {
      name: gpu.model || "N/A",
      memoryTotal: gpu.vram || "N/A",
      memoryUsed: gpu.memoryUsed || "N/A",
      temperature: gpu.temperatureGpu || "N/A",
    },
    cpuTemp: cpuTemp,
    cores: cpu.cores || "N/A",
    cpuModel: cpuInfo.brand || "N/A",
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
