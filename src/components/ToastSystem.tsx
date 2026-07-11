import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckCircle2, Info, AlertTriangle, X, Play, Volume2, HardDrive, Wifi, Battery } from 'lucide-react';
import { Toast } from '../types';

// Web Audio API Retro Sound Synthesizer
export function playNotificationSound(type: 'info' | 'success' | 'warning' | 'error') {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    if (type === 'warning') {
      // 1. Classic EAS Attention Signal (Dissonant 853Hz + 960Hz)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(853, now); // 853 Hz (EAS Tone 1)

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(960, now); // 960 Hz (EAS Tone 2)

      // Smooth amplitude envelope for realistic broadcast feel
      gain.gain.setValueAtTime(0.0, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.1); // Smooth ramp up
      gain.gain.setValueAtTime(0.12, now + 1.1); // Sustain for 1 second
      gain.gain.linearRampToValueAtTime(0.0, now + 1.3); // Smooth ramp down

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.3);
      osc2.stop(now + 1.3);

    } else if (type === 'error') {
      // 2. Heavy-duty Dual-Pulse Klaxon Air-Raid Siren (Urgent/Catastrophic)
      const pulseDuration = 0.6;
      const gap = 0.15;
      const totalPulses = 2;

      for (let i = 0; i < totalPulses; i++) {
        const startTime = now + i * (pulseDuration + gap);
        
        const oscSaw = ctx.createOscillator();
        const oscTri = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gainNode = ctx.createGain();

        // Sawtooth for raw industrial buzz, triangle for deep resonance
        oscSaw.type = 'sawtooth';
        oscSaw.frequency.setValueAtTime(320, startTime);
        oscSaw.frequency.exponentialRampToValueAtTime(880, startTime + pulseDuration - 0.15);

        oscTri.type = 'triangle';
        oscTri.frequency.setValueAtTime(325, startTime);
        oscTri.frequency.exponentialRampToValueAtTime(885, startTime + pulseDuration - 0.15);

        // Lowpass filter makes it sound heavy, analog and industrial
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, startTime);
        filter.frequency.exponentialRampToValueAtTime(800, startTime + pulseDuration);

        // Volume envelope for each intense pulse
        gainNode.gain.setValueAtTime(0.0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.08);
        gainNode.gain.setValueAtTime(0.15, startTime + pulseDuration - 0.2);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + pulseDuration);

        oscSaw.connect(filter);
        oscTri.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscSaw.start(startTime);
        oscTri.start(startTime);
        oscSaw.stop(startTime + pulseDuration);
        oscTri.stop(startTime + pulseDuration);
      }

    } else if (type === 'success') {
      // Arpeggio sound (retro high chime chords)
      const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5 -> E5 -> G5 -> C6 (Happy Major Chords)
      freqs.forEach((f, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + index * 0.07);
        
        gain.gain.setValueAtTime(0.0, now + index * 0.07);
        gain.gain.linearRampToValueAtTime(0.12, now + index * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.005, now + index * 0.07 + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + index * 0.07);
        osc.stop(now + index * 0.07 + 0.3);
      });

    } else {
      // Info sound - classic sci-fi double radar-like bleep
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6

      gain.gain.setValueAtTime(0.0, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.02);
      gain.gain.setValueAtTime(0.1, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (err) {
    console.warn('Web Audio synthesis failed or blocked by autoplay policy:', err);
  }
}

interface ToastSystemProps {
  toasts: Toast[];
  removeToast: (id: string) => void;
  addToast: (message: string, type: Toast['type']) => void;
}

export default function ToastSystem({ toasts, removeToast, addToast }: ToastSystemProps) {
  // Setup window event listener so any sub-component can easily trigger a toast
  useEffect(() => {
    const handleCustomNotification = (e: Event) => {
      const customEvent = e as CustomEvent<{ message: string; type: Toast['type'] }>;
      if (customEvent.detail) {
        const { message, type } = customEvent.detail;
        addToast(message, type);
      }
    };

    window.addEventListener('rustyos-notification', handleCustomNotification);
    return () => {
      window.removeEventListener('rustyos-notification', handleCustomNotification);
    };
  }, [addToast]);

  // Toast item renderer with helper icons and vintage colors
  const getToastConfig = (type: Toast['type']) => {
    switch (type) {
      case 'success':
        return {
          icon: <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />,
          borderColor: 'border-emerald-500/45',
          bgColor: 'bg-emerald-950/25',
          titleColor: 'text-emerald-400',
          title: 'HỆ THỐNG: HOÀN TẤT'
        };
      case 'warning':
        return {
          icon: <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" />,
          borderColor: 'border-amber-500/45',
          bgColor: 'bg-amber-950/25',
          titleColor: 'text-amber-400',
          title: 'HỆ THỐNG: CẢNH BÁO'
        };
      case 'error':
        return {
          icon: <ShieldAlert className="h-5 w-5 text-red-500 shrink-0" />,
          borderColor: 'border-red-500/45',
          bgColor: 'bg-red-950/25',
          titleColor: 'text-red-400',
          title: 'HỆ THỐNG: LỖI NGHIÊM TRỌNG'
        };
      default:
        return {
          icon: <Info className="h-5 w-5 text-sky-400 shrink-0" />,
          borderColor: 'border-[#f27d26]/40',
          bgColor: 'bg-[#151619]/90',
          titleColor: 'text-[#f27d26]',
          title: 'HỆ THỐNG: THÔNG TIN'
        };
    }
  };

  return (
    <>
      {/* Toast Notification HUD Container */}
      <div className="fixed bottom-14 right-8 z-50 flex flex-col gap-3.5 max-w-sm w-full select-none pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            const config = getToastConfig(toast.type);
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 30, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: 50, transition: { duration: 0.2 } }}
                layout
                className={`pointer-events-auto w-full p-4 rounded-lg border ${config.borderColor} ${config.bgColor} backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.65)] relative overflow-hidden flex gap-3`}
                id={`toast-${toast.id}`}
              >
                {/* Vintage scanline overlay inside toast */}
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/10 pointer-events-none" />
                
                {/* Colored pulse vertical border line */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-current text-opacity-80" style={{ color: toast.type === 'success' ? '#10b981' : toast.type === 'warning' ? '#f59e0b' : toast.type === 'error' ? '#ef4444' : '#f27d26' }} />

                <div className="pl-1.5 flex-1 flex gap-3">
                  {config.icon}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <span className={`text-[10px] font-mono font-extrabold tracking-widest ${config.titleColor}`}>
                        {config.title}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono font-medium">
                        {toast.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans select-text select-none">
                      {toast.message}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-slate-500 hover:text-slate-300 p-1 rounded hover:bg-slate-800/40 transition shrink-0 self-start"
                  title="Close alert"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Retro Event Simulator Panel inside the app sidebar or bottom widgets */}
    </>
  );
}

// Interactive Simulated Hardware Events Console for judges or users to experience the sound alerts immediately!
interface EventSimulatorProps {
  addToast: (message: string, type: Toast['type']) => void;
  setBatteryLevel?: (lvl: number | ((l: number) => number)) => void;
  setNetworkStatus?: (status: 'online' | 'offline') => void;
}

export function EventSimulator({ addToast, setBatteryLevel, setNetworkStatus }: EventSimulatorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const simulate = (eventName: string, type: Toast['type']) => {
    let message = '';
    
    if (eventName === 'battery') {
      message = 'Battery Low: Critical power remaining. Intel Atom CPU underclocked to 600MHz ZRAM active.';
      if (setBatteryLevel) setBatteryLevel(14.8); // Drop battery under 15% to trigger actual state warnings too!
    } else if (eventName === 'backup') {
      message = 'Backup Complete: Local partition /dev/sda1 encrypted and fully synchronized to backup nodes.';
    } else if (eventName === 'frequency') {
      message = 'Radio Frequency Found: FM 100.0MHz - Urban Emergency Broadcast Network found. Signal clear.';
    } else if (eventName === 'solar') {
      message = 'Solar Flare Alert: Severe geomagnetic storm detected. Emergency backup system isolation initiated!';
    } else if (eventName === 'antenna') {
      message = 'Antenna Failure: Signal dropout on VHF 146.50MHz. Initiating automatic backup diagnostic routine...';
      if (setNetworkStatus) setNetworkStatus('offline');
    }

    addToast(message, type);
  };

  return (
    <div className="mt-3 border-t border-[#222] pt-3 font-mono" id="toast-simulator-panel">
      <div className="flex justify-between items-center px-2 py-1 mb-1">
        <span className="text-[10px] text-[#666] font-bold uppercase tracking-wider">Sound Alerts HUD</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-[9px] px-2 py-0.5 border border-[#333] hover:border-[#f27d26] text-[#f27d26] bg-[#111215] rounded transition uppercase font-bold"
        >
          {isOpen ? 'Close' : 'Simulate'}
        </button>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-[#111215] p-2 rounded border border-[#222] flex flex-col gap-1.5"
        >
          <p className="text-[9px] text-[#555] leading-relaxed mb-1">
            Click to trigger hardware disaster alerts with Web Audio synthesis:
          </p>
          <div className="grid grid-cols-2 gap-1.5 text-[10px]">
            <button
              onClick={() => simulate('battery', 'warning')}
              className="px-2 py-1 bg-amber-950/20 hover:bg-amber-950/40 border border-amber-500/20 text-amber-400 rounded transition text-left flex items-center gap-1 font-bold"
            >
              <Battery className="h-3 w-3 shrink-0" /> Low Battery
            </button>
            <button
              onClick={() => simulate('backup', 'success')}
              className="px-2 py-1 bg-emerald-950/20 hover:bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 rounded transition text-left flex items-center gap-1 font-bold"
            >
              <HardDrive className="h-3 w-3 shrink-0" /> Sync Complete
            </button>
            <button
              onClick={() => simulate('frequency', 'success')}
              className="px-2 py-1 bg-[#1a1c20] hover:bg-[#25282e] border border-[#f27d26]/20 text-[#f27d26] rounded transition text-left flex items-center gap-1 font-bold"
            >
              <Volume2 className="h-3 w-3 shrink-0" /> Freq Found
            </button>
            <button
              onClick={() => simulate('solar', 'error')}
              className="px-2 py-1 bg-red-950/20 hover:bg-red-950/40 border border-red-500/20 text-red-400 rounded transition text-left flex items-center gap-1 font-bold"
            >
              <ShieldAlert className="h-3 w-3 shrink-0" /> Solar Flare
            </button>
            <button
              onClick={() => simulate('antenna', 'warning')}
              className="col-span-2 px-2 py-1 bg-[#1a1c20] hover:bg-[#25282e] border border-[#333] text-slate-300 rounded transition text-left flex items-center justify-center gap-1 font-bold"
            >
              <Wifi className="h-3 w-3 shrink-0" /> Antenna Dropout (Simulate Network Off)
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
