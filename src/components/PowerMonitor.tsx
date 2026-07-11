import React, { useState, useEffect } from 'react';
import { Battery, Cpu, Activity, Lightbulb, ToggleLeft, ToggleRight, Zap, ShieldAlert } from 'lucide-react';
import { PowerMode } from '../types';

interface PowerMonitorProps {
  powerMode: PowerMode;
  setPowerMode: (mode: PowerMode) => void;
  batteryLevel: number;
  setBatteryLevel: (lvl: number | ((l: number) => number)) => void;
}

export default function PowerMonitor({ powerMode, setPowerMode, batteryLevel, setBatteryLevel }: PowerMonitorProps) {
  const [zramEnabled, setZramEnabled] = useState(true);
  const [backlightLevel, setBacklightLevel] = useState(30); // percentage
  const [disableGpu, setDisableGpu] = useState(true);
  const [telemetryOff, setTelemetryOff] = useState(true);
  
  // Simulated hardware stats representing a 2008 Intel Atom netbook
  const [cpuUsage, setCpuUsage] = useState(12);
  const [ramUsage, setRamUsage] = useState(240); // MB out of 1024
  const [cpuTemp, setCpuTemp] = useState(42); // Celsius
  const [powerDraw, setPowerDraw] = useState(4.2); // Watts

  // SVG Chart data: history of power consumption
  const [history, setHistory] = useState<number[]>([5.2, 4.8, 4.5, 4.2, 4.1, 4.2, 4.2, 4.3, 4.2]);

  // Adjust resource usages and battery drain based on state and power mode
  useEffect(() => {
    let interval: NodeJS.Timeout;

    const runSim = () => {
      let baseCpu = 10;
      let baseRam = 380;
      let baseTemp = 45;
      let baseDraw = 6.5; // Watts

      // 1. ZRAM factor
      if (zramEnabled) {
        baseRam -= 120; // compressed
        baseCpu += 2; // slightly more CPU overhead for compression
      }

      // 2. Telemetry and logs
      if (telemetryOff) {
        baseCpu -= 3;
        baseRam -= 30;
      }

      // 3. GPU Hardware Acceleration
      if (disableGpu) {
        baseCpu += 3; // CPU takes more load
        baseRam -= 40; // but saves RAM and GPU power draw
        baseDraw -= 1.2;
      } else {
        baseDraw += 0.8;
      }

      // 4. Backlight slider
      baseDraw += (backlightLevel / 100) * 2.5;

      // 5. Power Modes overrides
      if (powerMode === 'saving') {
        baseCpu = Math.max(5, baseCpu * 0.6);
        baseTemp -= 4;
        baseDraw *= 0.7;
      } else if (powerMode === 'extreme') {
        baseCpu = Math.max(2, baseCpu * 0.25);
        baseTemp -= 8;
        baseDraw *= 0.35;
        // In extreme mode, override background parameters
        baseRam = Math.min(baseRam, 190);
      }

      // Add a tiny bit of random oscillation
      const oscCpu = Math.max(1, Math.min(100, Math.round(baseCpu + (Math.random() * 4 - 2))));
      const oscRam = Math.max(120, Math.min(1024, Math.round(baseRam + (Math.random() * 6 - 3))));
      const oscTemp = Math.round(baseTemp + (Math.random() * 2 - 1));
      const oscDraw = Math.max(1.1, Math.round((baseDraw + (Math.random() * 0.4 - 0.2)) * 10) / 10);

      setCpuUsage(oscCpu);
      setRamUsage(oscRam);
      setCpuTemp(oscTemp);
      setPowerDraw(oscDraw);

      // Record power draw history
      setHistory(prev => {
        const next = [...prev.slice(1), oscDraw];
        return next;
      });

      // Battery drain simulation (much slower in extreme/saving mode)
      setBatteryLevel(prev => {
        if (prev <= 0) return 0;
        const drainRate = (oscDraw / 3600) * 1.5; // conversion factor to make it visual
        return Math.max(0, Math.round((prev - drainRate) * 100) / 100);
      });
    };

    interval = setInterval(runSim, 2000);
    return () => clearInterval(interval);
  }, [powerMode, zramEnabled, backlightLevel, disableGpu, telemetryOff]);

  // Calculate estimated battery runtime in hours
  // Capacity of a small old laptop battery is roughly 35Wh
  const totalCapacityWh = 32;
  const currentCapacityWh = (batteryLevel / 100) * totalCapacityWh;
  const estimatedHoursLeft = powerDraw > 0 ? (currentCapacityWh / powerDraw) : 0;

  // Format hours left to readable string
  const formatTime = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h} giờ ${m} phút`;
  };

  return (
    <div className="flex h-full flex-col bg-[#0a0a0b] text-[#e0e0e0] font-mono select-none" id="power-app">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#333] bg-[#1c1c1f] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Battery className="h-5 w-5 text-[#f27d26] animate-pulse" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f27d26]">
            HỆ THỐNG QUẢN LÝ TIẾT KIỆM NĂNG LƯỢNG - GREENVOLT
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded">
          <Cpu className="h-3.5 w-3.5" />
          CẤU HÌNH THIẾT BỊ NĂM 2010 (INTEL ATOM N270 / 1GB RAM)
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        {/* Left Side: Real-time graphs and hardware statistics */}
        <div className="flex-1 flex flex-col gap-3 overflow-hidden">
          {/* LCD Gauge Displays */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-3.5 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <Cpu className="h-5 w-5 text-[#f27d26] mb-1" />
              <span className="text-[10px] text-slate-500 uppercase font-mono font-bold">Tải CPU Intel Atom</span>
              <span className="text-xl font-bold text-slate-200 mt-1 font-mono">{cpuUsage}%</span>
              <span className="text-[9px] text-slate-500 mt-0.5 font-mono">Xung nhịp: {powerMode === 'extreme' ? '800 MHz' : powerMode === 'saving' ? '1.1 GHz' : '1.6 GHz'}</span>
            </div>

            <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-3.5 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <Activity className="h-5 w-5 text-[#f27d26] mb-1" />
              <span className="text-[10px] text-slate-500 uppercase font-mono font-bold">RAM Đã Sử Dụng</span>
              <span className="text-xl font-bold text-slate-200 mt-1 font-mono">{ramUsage} MB</span>
              <span className="text-[9px] text-slate-500 mt-0.5 font-mono">Tổng dung lượng: 1024 MB</span>
            </div>

            <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-3.5 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <Zap className="h-5 w-5 text-[#f27d26] mb-1" />
              <span className="text-[10px] text-slate-500 uppercase font-mono font-bold">Công suất tiêu thụ</span>
              <span className="text-xl font-bold text-[#f27d26] mt-1 font-mono">{powerDraw.toFixed(1)} W</span>
              <span className="text-[9px] text-slate-500 mt-0.5 font-mono">Nhiệt độ CPU: {cpuTemp}°C</span>
            </div>
          </div>

          {/* Power Consumption history graph */}
          <div className="flex-1 rounded-lg border border-[#333] bg-[#0d0e11] p-4 flex flex-col gap-2">
            <h4 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">
              BIỂU ĐỒ TIÊU THỤ ĐIỆN NĂNG (WATTS) - CẬP NHẬT LIÊN TỤC
            </h4>

            <div className="flex-1 relative flex items-end justify-center min-h-32 mt-2">
              {/* Custom SVG Line Chart */}
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 120" preserveAspectRatio="none">
                {/* Horizontal reference grid lines */}
                <line x1="0" y1="20" x2="400" y2="20" stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="60" x2="400" y2="60" stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
                
                {/* Text labels for grid lines */}
                <text x="3" y="15" fill="#444" fontSize="8" fontFamily="monospace" fontWeight="bold">8.0W</text>
                <text x="3" y="55" fill="#444" fontSize="8" fontFamily="monospace" fontWeight="bold">4.0W</text>
                <text x="3" y="95" fill="#444" fontSize="8" fontFamily="monospace" fontWeight="bold">1.0W</text>

                {/* SVG path based on dynamic history array */}
                <path
                  d={`M ${history.map((val, idx) => {
                    const xPos = (idx / (history.length - 1)) * 400;
                    const yPos = 110 - (val / 10) * 100;
                    return `${xPos},${yPos}`;
                  }).join(' L ')}`}
                  fill="none"
                  stroke="#f27d26"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Fill area below the path */}
                <path
                  d={`M 0,110 L ${history.map((val, idx) => {
                    const xPos = (idx / (history.length - 1)) * 400;
                    const yPos = 110 - (val / 10) * 100;
                    return `${xPos},${yPos}`;
                  }).join(' L ')} L 400,110 Z`}
                  fill="url(#amber-grad)"
                  opacity="0.1"
                />

                <defs>
                  <linearGradient id="amber-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f27d26" />
                    <stop offset="100%" stopColor="#f27d26" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1">
              <span>20 giây trước</span>
              <span>Đang sạc xả trực tiếp từ ắc-quy lưu điện</span>
              <span>Vừa xong</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive optimization controls & parameters */}
        <div className="w-80 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
          {/* Main Power Mode Selectors */}
          <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-4 flex flex-col gap-2.5">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide font-mono flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-[#f27d26]" />
              CHẾ ĐỘ TIÊU THỤ ĐIỆN NĂNG
            </h3>

            <div className="flex flex-col gap-2 text-xs font-mono">
              <button
                onClick={() => setPowerMode('standard')}
                className={`p-2.5 rounded border text-left flex justify-between items-center transition cursor-pointer ${
                  powerMode === 'standard' ? 'bg-[#f27d26] border-[#f27d26] text-black font-bold' : 'bg-[#111215] border-[#333] text-slate-400 hover:text-white'
                }`}
              >
                <div>
                  <span className="block">Standard (Mặc định)</span>
                  <span className={`text-[10px] font-normal ${powerMode === 'standard' ? 'text-black/70' : 'text-slate-500'}`}>Đầy đủ hiệu năng, GUI mượt</span>
                </div>
                <span className="font-mono text-[10px]">~ 4-6W</span>
              </button>

              <button
                onClick={() => setPowerMode('saving')}
                className={`p-2.5 rounded border text-left flex justify-between items-center transition cursor-pointer ${
                  powerMode === 'saving' ? 'bg-[#f27d26] border-[#f27d26] text-black font-bold' : 'bg-[#111215] border-[#333] text-slate-400 hover:text-white'
                }`}
              >
                <div>
                  <span className="block">Saving (Tiết kiệm pin)</span>
                  <span className={`text-[10px] font-normal ${powerMode === 'saving' ? 'text-black/70' : 'text-slate-500'}`}>Giảm xung CPU, khóa hoạt cảnh</span>
                </div>
                <span className="font-mono text-[10px]">~ 2.8W</span>
              </button>

              <button
                onClick={() => setPowerMode('extreme')}
                className={`p-2.5 rounded border text-left flex justify-between items-center transition cursor-pointer ${
                  powerMode === 'extreme' ? 'bg-[#f27d26] border-[#f27d26] text-black font-bold' : 'bg-[#111215] border-[#333] text-slate-400 hover:text-white'
                }`}
              >
                <div>
                  <span className="block font-bold">⚠️ EXTREME LOW POWER</span>
                  <span className={`text-[10px] font-normal ${powerMode === 'extreme' ? 'text-black/70' : 'text-slate-500'}`}>Giao diện Monochrome hổ phách 1Hz</span>
                </div>
                <span className="font-mono text-[10px]">~ 1.1W</span>
              </button>
            </div>
          </div>

          {/* Battery Status Summary */}
          <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-4 flex flex-col gap-1.5 font-mono text-xs">
            <div className="flex justify-between border-b border-[#222] pb-1.5">
              <span className="text-slate-500">Dung lượng pin:</span>
              <span className="text-slate-200 font-bold">{batteryLevel.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1.5">
              <span className="text-slate-500">Ước tính thời lượng:</span>
              <span className="text-[#f27d26] font-bold">{estimatedHoursLeft > 0 ? formatTime(estimatedHoursLeft) : 'Đang tính...'}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-500">Trạng thái pin:</span>
              <span className="text-emerald-400 font-bold">Đang xả nguồn thấp</span>
            </div>
          </div>

          {/* Debian-specific optimization toggles */}
          <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-4 flex flex-col gap-2.5">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide font-mono flex items-center gap-1.5">
              <Lightbulb className="h-4 w-4 text-[#f27d26]" />
              TỐI ƯU HOÁ CHUYÊN SÂU
            </h3>

            <div className="flex flex-col gap-2 text-xs">
              <button
                onClick={() => setZramEnabled(!zramEnabled)}
                className="flex items-center justify-between p-2 rounded border border-[#333] bg-[#111215] text-left transition hover:border-[#444] cursor-pointer"
              >
                <div className="font-mono">
                  <span className="block text-slate-200 text-[11px] font-bold">Nén bộ nhớ ZRAM</span>
                  <span className="text-[10px] text-slate-500">Tạo phân vùng swap nén LZO trong RAM</span>
                </div>
                {zramEnabled ? <ToggleRight className="h-7 w-7 text-emerald-500" /> : <ToggleLeft className="h-7 w-7 text-slate-600" />}
              </button>

              <button
                onClick={() => setDisableGpu(!disableGpu)}
                className="flex items-center justify-between p-2 rounded border border-[#333] bg-[#111215] text-left transition hover:border-[#444] cursor-pointer"
              >
                <div className="font-mono">
                  <span className="block text-slate-200 text-[11px] font-bold">Tắt GPU Hardware Accel</span>
                  <span className="text-[10px] text-slate-500">Chỉ render X11 bằng CPU để tiết kiệm nguồn đồ họa</span>
                </div>
                {disableGpu ? <ToggleRight className="h-7 w-7 text-emerald-500" /> : <ToggleLeft className="h-7 w-7 text-slate-600" />}
              </button>

              <button
                onClick={() => setTelemetryOff(!telemetryOff)}
                className="flex items-center justify-between p-2 rounded border border-[#333] bg-[#111215] text-left transition hover:border-[#444] cursor-pointer"
              >
                <div className="font-mono">
                  <span className="block text-slate-200 text-[11px] font-bold">Chặn Systemd Telemetry</span>
                  <span className="text-[10px] text-slate-500">Tắt toàn bộ nhật ký rác & dịch vụ nền</span>
                </div>
                {telemetryOff ? <ToggleRight className="h-7 w-7 text-emerald-500" /> : <ToggleLeft className="h-7 w-7 text-slate-600" />}
              </button>

              {/* Slider for Backlight percentage */}
              <div className="flex flex-col gap-1 border border-[#333] bg-[#111215] p-2 rounded">
                <div className="flex justify-between text-[11px] font-mono text-slate-300">
                  <span>Độ sáng màn hình</span>
                  <span className="text-[#f27d26] font-bold">{backlightLevel}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={backlightLevel}
                  onChange={(e) => setBacklightLevel(Number(e.target.value))}
                  className="w-full accent-[#f27d26] mt-1 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
