# Pi SysInfo Dashboard

This project is an improved version of my previous [Raspberry-Pi-System-Stats](https://github.com/IzaakBrough/Raspberry-Pi-System-Stats) app, designed specifically for the Raspberry Pi 5 with 16GB RAM.

## Features
- Real-time monitoring of CPU, RAM, GPU, and system stats
- Per-core CPU usage breakdown
- Live-updating charts for the last minute of usage
- Modern, responsive dark-mode dashboard
- Built with Node.js (Express) backend and React frontend
- Uses Tailwind CSS and Recharts for a clean, interactive UI

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm
- Raspberry Pi OS (or compatible Linux)

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/pi-sysinfo-dashboard.git
   cd pi-sysinfo-dashboard
   ```
2. **Install server dependencies:**
   ```bash
   cd server
   npm install
   ```
3. **Install client dependencies:**
   ```bash
   cd ../client
   npm install
   ```

### Running the App
1. **Start the backend server:**
   ```bash
   cd server
   npm start
   # or use pm2 for background process
   pm2 start index.js
   ```
2. **Start the frontend:**
   ```bash
   cd ../client
   npm start
   ```
3. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## Project Structure
```
SysInfo/
  client/   # React frontend
  server/   # Express backend
```

## Improvements Over Previous Project
- Built for Raspberry Pi 5 (16GB RAM)
- Modernized UI with Tailwind CSS
- Uses Recharts for better, more flexible charting
- More system stats and per-core breakdown
- Improved error handling and Pi-specific temperature support

## License
MIT
