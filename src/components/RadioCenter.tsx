import React, { useState, useRef, useEffect } from 'react';
import { Radio, RadioReceiver, Volume2, VolumeX, Send, ShieldAlert, Wifi, EyeOff, Play, Square, RefreshCw, Zap, Phone, Compass } from 'lucide-react';
import { RadioLog, RadioPreset } from '../types';

const radioPresets: RadioPreset[] = [
  { frequency: 91.0, label: 'VOV1 - Đài Tiếng Nói VN (Tin Khẩn Cấp)', isGovernment: true },
  { frequency: 100.0, label: 'FM Đô Thị (Thời Tiết & Thiên Tai)', isGovernment: true },
  { frequency: 146.50, label: 'VHF - Kênh Tìm Kiếm Cứu Nạn Quốc Gia', isGovernment: true },
  { frequency: 104.5, label: 'Trạm Cứu Hộ Tư Nhân - Khu Vực 3', isGovernment: false },
];

const mockIncomingLogs: RadioLog[] = [
  { id: '1', time: '12:40', sender: 'Đài Khí Tượng Thủy Văn', message: 'CẢNH BÁO: Bão số 5 cấp độ rủi ro thiên tai cấp 3 đang đổ bộ vào đất liền. Khuyến cáo di tản lên vùng cao.', strength: 95 },
  { id: '2', time: '12:45', sender: 'Bắc Bộ Rescue Node 2', message: 'Đã thiết lập trạm trung chuyển nhu yếu phẩm tại tọa độ X:452, Y:192. Sóng radio VHF 146.50MHz mở rộng.', strength: 75 },
  { id: '3', time: '12:51', sender: 'Trạm Phát Sóng Sông Hồng', message: 'Mất điện lưới chính. Đã chuyển sang sử dụng máy phát điện diesel dự phòng và hệ thống ắc-quy dự trữ RustyOS.', strength: 88 },
];

// Morse Code dictionary
const MORSE_DICT: Record<string, string> = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....',
  'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.',
  'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
  '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----', ' ': '/'
};

export default function RadioCenter() {
  const [band, setBand] = useState<'FM' | 'AM' | 'VHF'>('FM');
  const [frequency, setFrequency] = useState<number>(91.0);
  const [volume, setVolume] = useState<number>(30);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [sosMessage, setSosMessage] = useState<string>('SOS TOA DO X12 Y45 CAN TRO GIUP Y TE KHAN CAP');
  const [isBroadcasting, setIsBroadcasting] = useState<boolean>(false);
  const [broadcastProgress, setBroadcastProgress] = useState<string>('');
  const [logs, setLogs] = useState<RadioLog[]>(mockIncomingLogs);
  const [securityOpenMode, setSecurityOpenMode] = useState<boolean>(true); // Open-Broadcast to all sources
  const [isScanning, setIsScanning] = useState<boolean>(false);

  // States for frequency broadcast transmitter (FM, AM, VHF)
  const [txBand, setTxBand] = useState<'FM' | 'AM' | 'VHF'>('FM');
  const [txFrequency, setTxFrequency] = useState<number>(101.5);
  const [txPower, setTxPower] = useState<number>(25); // Watts (5W to 100W)
  const [txModulation, setTxModulation] = useState<'morse' | 'siren' | 'voice'>('morse');

  // Web Audio refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioWorkletNode | ScriptProcessorNode | null>(null);
  const noiseGainRef = useRef<GainNode | null>(null);

  // Interval/Timeout refs for transmission loops
  const isBroadcastingRef = useRef(isBroadcasting);
  const sirenIntervalRef = useRef<any>(null);
  const voiceIntervalRef = useRef<any>(null);

  // Keep ref in sync
  useEffect(() => {
    isBroadcastingRef.current = isBroadcasting;
  }, [isBroadcasting]);

  // Initialize Web Audio
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Create Beep (Morse) components
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime); // Pitch for morse
      gain.gain.setValueAtTime(0, ctx.currentTime); // start silent
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      oscRef.current = osc;
      gainRef.current = gain;

      // Create Static Noise components
      try {
        // ScriptProcessor fallback for simplicity and compatibility in cross-origin iframes
        const bufferSize = 4096;
        const scriptNode = ctx.createScriptProcessor(bufferSize, 1, 1);
        scriptNode.onaudioprocess = (e) => {
          const output = e.outputBuffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
          }
        };
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.01, ctx.currentTime); // default low volume static
        scriptNode.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        
        noiseNodeRef.current = scriptNode;
        noiseGainRef.current = noiseGain;
      } catch (err) {
        console.warn('Audio node failed to initialize', err);
      }
    }
  };

  // Adjust volume/frequencies audio changes
  useEffect(() => {
    if (!audioCtxRef.current || isMuted) {
      if (noiseGainRef.current) noiseGainRef.current.gain.setValueAtTime(0, audioCtxRef.current?.currentTime || 0);
      return;
    }

    const ctx = audioCtxRef.current;
    
    // Calculate how close we are to a real preset frequency
    let minDiff = 999;
    radioPresets.forEach(preset => {
      const diff = Math.abs(preset.frequency - frequency);
      if (diff < minDiff) minDiff = diff;
    });

    // Tuning effect: noise gets Louder when NOT tuned to a frequency
    // Closer to a station = clear static (low noise)
    // Away from station = heavy static (high noise)
    const normalizedVol = volume / 100;
    const staticIntensity = Math.min(0.2, minDiff * 0.4) * normalizedVol;

    if (noiseGainRef.current) {
      noiseGainRef.current.gain.setValueAtTime(staticIntensity, ctx.currentTime);
    }
  }, [frequency, volume, isMuted]);

  // Play Morse Sound Sequence
  const playMorseSound = async (text: string) => {
    initAudio();
    if (!audioCtxRef.current || !gainRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const charDelay = 180; // duration unit (ms)
    const cleanText = text.toUpperCase();

    for (let i = 0; i < cleanText.length && isBroadcastingRef.current; i++) {
      const char = cleanText[i];
      const morse = MORSE_DICT[char] || '';
      setBroadcastProgress(prev => prev + (morse ? morse + ' ' : '/ '));

      for (let j = 0; j < morse.length; j++) {
        if (!isBroadcastingRef.current) break;
        const symbol = morse[j];
        const duration = symbol === '.' ? charDelay : charDelay * 3;

        // Turn oscillator volume UP
        gainRef.current.gain.setValueAtTime((volume / 100) * 0.8, ctx.currentTime);
        await new Promise(resolve => setTimeout(resolve, duration));

        // Turn oscillator volume DOWN
        gainRef.current.gain.setValueAtTime(0, ctx.currentTime);
        await new Promise(resolve => setTimeout(resolve, charDelay));
      }

      // Word space delay
      await new Promise(resolve => setTimeout(resolve, charDelay * 2));
    }
  };

  const playSirenSound = () => {
    initAudio();
    if (!audioCtxRef.current || !gainRef.current || !oscRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = oscRef.current;
    const gain = gainRef.current;

    osc.type = 'triangle';
    gain.gain.setValueAtTime((volume / 100) * 0.7, ctx.currentTime);

    let goingUp = true;
    let freq = 500;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    sirenIntervalRef.current = setInterval(() => {
      if (!isBroadcastingRef.current || !audioCtxRef.current) {
        clearInterval(sirenIntervalRef.current);
        return;
      }
      const now = audioCtxRef.current.currentTime;
      if (goingUp) {
        freq += 60;
        if (freq >= 1200) goingUp = false;
      } else {
        freq -= 60;
        if (freq <= 400) goingUp = true;
      }
      osc.frequency.setValueAtTime(freq, now);
      setBroadcastProgress(`[SIREN EMULATOR] Tần số phát: ${txFrequency.toFixed(txBand === 'AM' ? 0 : 2)} ${txBand === 'AM' ? 'kHz' : 'MHz'} | Biên độ quét âm: ${freq} Hz`);
    }, 80);
  };

  const playVoiceDistress = () => {
    initAudio();
    if (!audioCtxRef.current || !gainRef.current || !oscRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = oscRef.current;
    const gain = gainRef.current;

    osc.type = 'sawtooth';
    let count = 0;

    const frequencies = [1200, 2200, 1500, 1800, 900, 2400];
    const phrases = ["MẬT MÃ MAYDAY", "KHẨN CẤP", "RUSTY_NODE", "TỌA ĐỘ SOS", "ẮC QUY ĐẦY", "TRẠM CHỜ"];

    voiceIntervalRef.current = setInterval(() => {
      if (!isBroadcastingRef.current || !audioCtxRef.current) {
        clearInterval(voiceIntervalRef.current);
        return;
      }
      const now = audioCtxRef.current.currentTime;
      const currentFreq = frequencies[count % frequencies.length];

      gain.gain.setValueAtTime((volume / 100) * 0.4, now);
      osc.frequency.setValueAtTime(currentFreq, now);

      setBroadcastProgress(`[AFSK PACKET DIGITAL] ${phrases[count % phrases.length]} - SÓNG: ${currentFreq} Hz`);
      count++;
    }, 250);
  };

  const stopDistressSignals = () => {
    if (sirenIntervalRef.current) {
      clearInterval(sirenIntervalRef.current);
      sirenIntervalRef.current = null;
    }
    if (voiceIntervalRef.current) {
      clearInterval(voiceIntervalRef.current);
      voiceIntervalRef.current = null;
    }
    if (gainRef.current) {
      gainRef.current.gain.setValueAtTime(0, audioCtxRef.current?.currentTime || 0);
    }
    if (oscRef.current) {
      oscRef.current.type = 'sine';
    }
  };

  const startBroadcast = async () => {
    if (isBroadcasting) {
      setIsBroadcasting(false);
      setBroadcastProgress('');
      stopDistressSignals();
      return;
    }

    initAudio();
    setIsBroadcasting(true);
    setBroadcastProgress('');
    
    // Add broadcast message to logs
    const newLog: RadioLog = {
      id: Date.now().toString(),
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      sender: `Đài Phát Dã Chiến (${txBand})`,
      message: `[PHÁT SÓNG ĐIỀU CHẾ KHẨN CẤP] Tần số: ${txFrequency.toFixed(txBand === 'AM' ? 0 : 2)} ${txBand === 'AM' ? 'kHz' : 'MHz'} | Công suất: ${txPower}W | Điều chế: ${txModulation === 'morse' ? 'Mã Morse SOS' : txModulation === 'siren' ? 'Còi Quét Siren' : 'Gói Sóng Số AFSK'} | Nội dung: ${sosMessage}`,
      strength: 100
    };
    
    setLogs(prev => [newLog, ...prev]);

    // Dispatch notification
    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: `Đang phát sóng vô tuyến khẩn cấp dải ${txBand} tần số ${txFrequency.toFixed(txBand === 'AM' ? 0 : 2)} ${txBand === 'AM' ? 'kHz' : 'MHz'}!`,
        type: 'info'
      }
    }));
  };

  // Keep broadcast loop running based on selected modulation
  useEffect(() => {
    if (isBroadcasting) {
      if (txModulation === 'morse') {
        playMorseSound(sosMessage).then(() => {
          setIsBroadcasting(false);
          setBroadcastProgress('');
        });
      } else if (txModulation === 'siren') {
        playSirenSound();
      } else if (txModulation === 'voice') {
        playVoiceDistress();
      }
    } else {
      stopDistressSignals();
    }
    
    return () => {
      stopDistressSignals();
    };
  }, [isBroadcasting, txModulation]);

  // Cleanup audio nodes on unmount
  useEffect(() => {
    return () => {
      try {
        stopDistressSignals();
        oscRef.current?.stop();
        audioCtxRef.current?.close();
      } catch (e) {}
    };
  }, []);

  const handleScan = () => {
    if (isScanning) {
      setIsScanning(false);
      return;
    }
    setIsScanning(true);
    let currentFreq = frequency;
    const interval = setInterval(() => {
      currentFreq += band === 'FM' ? 0.2 : band === 'AM' ? 10 : 0.50;
      if (band === 'FM' && currentFreq > 108) currentFreq = 88;
      if (band === 'AM' && currentFreq > 1700) currentFreq = 530;
      if (band === 'VHF' && currentFreq > 160) currentFreq = 130;
      
      setFrequency(Math.round(currentFreq * 10) / 10);
      
      // Stop scan if it matches preset
      const preset = radioPresets.find(p => Math.abs(p.frequency - currentFreq) < 0.1);
      if (preset) {
        setIsScanning(false);
        clearInterval(interval);
        window.dispatchEvent(new CustomEvent('rustyos-notification', {
          detail: {
            message: `Radio Frequency Found: ${preset.frequency.toFixed(band === 'AM' ? 0 : 2)}${band === 'AM' ? 'kHz' : 'MHz'} - ${preset.label}`,
            type: 'success'
          }
        }));
      }
    }, 150);
  };

  // Detect preset content to render in radio tuner screen
  const matchedPreset = radioPresets.find(preset => Math.abs(preset.frequency - frequency) < 0.1);

  return (
    <div className="flex h-full flex-col bg-slate-900 text-slate-100 font-sans select-none" id="radio-app">
      {/* Header status bar */}
      <div className="flex items-center justify-between border-b border-orange-500/30 bg-slate-950/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Radio className="h-5 w-5 text-orange-500 animate-pulse" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-400">
            TRUNG TÂM PHÁT SÓNG KHẨN CẤP & RADIO AM/FM
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-orange-400 font-mono">
            <Wifi className="h-4 w-4" />
            <span>Sóng Vô Tuyến: SẴN SÀNG</span>
          </div>
          <button
            onClick={() => setSecurityOpenMode(!securityOpenMode)}
            className={`flex items-center gap-1 rounded px-2.5 py-0.5 text-[10px] font-mono font-medium border uppercase transition ${
              securityOpenMode
                ? 'bg-red-950/40 text-red-400 border-red-500/30'
                : 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30'
            }`}
            title="Độ bảo mật yếu tạo điều kiện cho các thiết bị cũ và phát tán tín hiệu cứu trợ nhanh chóng, liên thông dải sóng tự do không mã hóa phức tạp."
          >
            {securityOpenMode ? <ShieldAlert className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            {securityOpenMode ? 'AN TOÀN MỞ (KHUYẾN NGHỊ CỨU HỘ)' : 'MÃ HÓA RIÊNG'}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        {/* Left column: AM/FM Tuner and signal visualization */}
        <div className="flex flex-1 flex-col gap-4">
          {/* LCD Radio Display */}
          <div className="rounded-lg border border-orange-500/20 bg-slate-950/90 p-5 font-mono shadow-inner shadow-orange-950/20 flex flex-col gap-4 relative overflow-hidden">
            {/* Ambient retro grill lines background */}
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-orange-500/5 pointer-events-none opacity-30" />

            <div className="flex justify-between items-start z-10">
              <span className="text-[10px] text-orange-500/60 uppercase tracking-widest font-bold">
                SIGNAL RECEIVER MODE
              </span>
              <div className="flex gap-1">
                <span className={`h-2 w-2 rounded-full ${isBroadcasting ? 'bg-red-500 animate-ping' : 'bg-orange-500/20'}`} />
                <span className={`h-2 w-2 rounded-full ${matchedPreset ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
              </div>
            </div>

            {/* Simulated Frequency LCD digits */}
            <div className="flex justify-between items-baseline py-4 z-10">
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold text-orange-500 tracking-wider font-mono select-text">
                  {frequency.toFixed(band === 'AM' ? 0 : 2)}
                </span>
                <span className="text-sm font-semibold text-orange-400/80">
                  {band === 'AM' ? 'kHz' : 'MHz'}
                </span>
              </div>
              
              <div className="text-right">
                <div className="text-xs text-orange-400 font-bold">{band} BAND</div>
                <div className="text-[10px] text-orange-500/50 mt-1">S-METER: {matchedPreset ? '9/9 (TỐT)' : '2/9 (NHIỄU)'}</div>
              </div>
            </div>

            {/* Active Broadcast audio display */}
            <div className="rounded bg-orange-950/30 border border-orange-500/10 p-3 h-18 flex flex-col justify-center z-10">
              {matchedPreset ? (
                <>
                  <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <RadioReceiver className="h-3.5 w-3.5" />
                    {matchedPreset.label}
                  </div>
                  <marquee className="text-[11px] text-amber-300/90 mt-1 behavior-scroll scrollamount-3">
                    {frequency === 91.0
                      ? '--- THÔNG BÁO KHẨN CẤP: Bão số 5 suy yếu thành áp thấp nhiệt đới, tuy nhiên gây lũ lớn diện rộng dải miền Trung. RustyOS khuyên dùng nguồn năng lượng pin dự trữ, chuyển màn hình sang chế độ Extreme Low Power để tiết kiệm pin tối đa... ---'
                      : '--- Bản tin dự báo: Mưa lớn tiếp tục cô lập một số huyện trung du phía Bắc, các trạm phát sóng FM khẩn cấp đang tăng cường phát sóng bản tin hướng dẫn xử lý nước lũ tự nhiên. Sử dụng Wikipedia của RustyOS cứu hộ... ---'}
                  </marquee>
                </>
              ) : (
                <div className="text-xs text-orange-500/40 italic flex flex-col items-center justify-center gap-1 h-full font-mono">
                  <span>[ Tiếng nhiễu trắng radio vô tuyến ]</span>
                  <span className="text-[10px]">Tuning to presets for live government bulletins</span>
                </div>
              )}
            </div>
          </div>

          {/* Signal Spectrogram from Specialist Tool theme */}
          <div className="bg-[#111215] border border-[#222] p-4 rounded-lg flex flex-col min-h-[140px]">
            <div className="flex justify-between mb-2">
              <span className="text-[10px] text-[#555] font-mono">SIGNAL SPECTROGRAM</span>
              <span className="text-[10px] text-[#00ff00] font-mono uppercase tracking-widest animate-pulse">
                {matchedPreset ? `${band} ACTIVE / DECRYPTED` : `${band} / NOISE OVERLAY`}
              </span>
            </div>
            <div className="flex-1 flex items-end space-x-1.5 py-2">
              {[0.2, 0.45, 0.7, 0.95, 0.82, 0.53, 0.31, 0.64, 0.42, 0.88, 0.61, 0.24, 0.49, 0.76, 0.92, 0.65, 0.38, 0.15].map((val, idx) => {
                const heightMult = matchedPreset ? (idx % 2 === 0 ? 0.95 : 0.45) : (isScanning ? Math.random() : 0.15);
                const pct = Math.floor(val * heightMult * 100);
                return (
                  <div 
                    key={idx} 
                    className="flex-1 bg-[#00ff00] transition-all duration-150"
                    style={{ 
                      height: `${Math.max(8, pct)}%`,
                      opacity: val > 0.7 ? 1 : val > 0.4 ? 0.7 : 0.3 
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Audio & Band Tuning controls */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4 flex flex-col gap-4">
            <div className="flex justify-between items-center gap-3">
              <div className="flex rounded-md border border-slate-700 p-0.5 bg-slate-900 overflow-hidden text-xs">
                {(['FM', 'AM', 'VHF'] as const).map(b => (
                  <button
                    key={b}
                    onClick={() => {
                      setBand(b);
                      setFrequency(b === 'FM' ? 91.0 : b === 'AM' ? 1000 : 146.50);
                    }}
                    className={`px-3 py-1 font-mono uppercase tracking-wider rounded transition ${
                      band === b ? 'bg-orange-500/20 text-orange-400 font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>

              {/* Volume Slider */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-1.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-orange-400 transition"
                >
                  {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-orange-400" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-24 accent-orange-500"
                />
                <span className="text-[10px] font-mono text-slate-400 w-6">{volume}%</span>
              </div>
            </div>

            {/* Slider frequency tuning */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>{band === 'FM' ? '88.0 MHz' : band === 'AM' ? '530 kHz' : '130.0 MHz'}</span>
                <span>TẦN SỐ ĐANG CHỈNH</span>
                <span>{band === 'FM' ? '108.0 MHz' : band === 'AM' ? '1700 kHz' : '160.0 MHz'}</span>
              </div>
              <input
                type="range"
                min={band === 'FM' ? 88.0 : band === 'AM' ? 530 : 130.0}
                max={band === 'FM' ? 108.0 : band === 'AM' ? 1700 : 160.0}
                step={band === 'FM' ? 0.1 : band === 'AM' ? 10 : 0.25}
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                onClick={initAudio}
                className="w-full accent-orange-500"
              />
            </div>

            {/* Presets and scanner */}
            <div className="flex justify-between items-center gap-2 flex-wrap pt-2">
              <div className="flex gap-2">
                {radioPresets.map(preset => (
                  <button
                    key={preset.frequency}
                    onClick={() => {
                      initAudio();
                      setFrequency(preset.frequency);
                    }}
                    className={`px-2.5 py-1 text-[10px] rounded font-mono border transition ${
                      Math.abs(frequency - preset.frequency) < 0.1
                        ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {preset.frequency} {band === 'AM' ? 'k' : 'M'}Hz
                  </button>
                ))}
              </div>

              <button
                onClick={handleScan}
                className={`px-3 py-1 text-xs font-mono rounded flex items-center gap-1 transition ${
                  isScanning
                    ? 'bg-orange-500 text-slate-950 font-bold animate-pulse'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <RefreshCw className={`h-3 w-3 ${isScanning ? 'animate-spin' : ''}`} />
                {isScanning ? 'ĐANG QUÉT...' : 'TỰ ĐỘNG QUÉT'}
              </button>
            </div>
          </div>
        </div>

        {/* Right column: SOS distress Broadcaster & Logs */}
        <div className="w-96 flex flex-col gap-4 overflow-y-auto custom-scrollbar" id="radio-transmitters-panel">
          {/* SOS Morse & Frequency Broadcaster */}
          <div className="rounded-lg border border-red-500/20 bg-slate-950/40 p-4 flex flex-col gap-3">
            <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5 font-mono" id="tx-title">
              <ShieldAlert className="h-4 w-4 text-red-500 animate-bounce" />
              MÁY PHÁT TẦN SỐ KHẨN CẤP DÃ CHIẾN
            </h3>
            <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
              Điều chế dải sóng dã chiến và chuyển phát dữ liệu khẩn cấp. Các máy đài radio cassette, máy Nokia cổ điển, bộ đàm đều có thể bắt được sóng cứu trợ.
            </p>

            {/* TRANSMISSION BAND CONFIG */}
            <div className="flex flex-col gap-1.5 border-t border-slate-800/60 pt-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase">1. Băng tần phát sóng</span>
                <span className="text-[10px] font-mono text-red-400 bg-red-950/40 border border-red-500/10 px-1 rounded">
                  {txBand} BAND
                </span>
              </div>
              <div className="flex rounded border border-slate-800 p-0.5 bg-slate-900 text-[10px] font-mono" id="tx-band-selector">
                {(['FM', 'AM', 'VHF'] as const).map(b => (
                  <button
                    key={b}
                    disabled={isBroadcasting}
                    onClick={() => {
                      setTxBand(b);
                      setTxFrequency(b === 'FM' ? 101.5 : b === 'AM' ? 1200 : 144.5);
                    }}
                    className={`flex-1 py-1 text-center uppercase tracking-wider rounded transition ${
                      txBand === b
                        ? 'bg-red-500/20 text-red-400 font-bold border border-red-500/20'
                        : 'text-slate-400 hover:text-slate-200 disabled:opacity-50'
                    }`}
                  >
                    {b === 'FM' ? 'FM (Nokia/Đài)' : b === 'AM' ? 'AM (Sóng xa)' : 'VHF (Bộ đàm)'}
                  </button>
                ))}
              </div>
            </div>

            {/* FREQUENCY DIAL CONFIG */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>
                  {txBand === 'FM' ? '88.0 MHz' : txBand === 'AM' ? '530 kHz' : '130.0 MHz'}
                </span>
                <span className="text-red-400 font-bold">
                  TẦN SỐ PHÁT: {txFrequency.toFixed(txBand === 'AM' ? 0 : 2)} {txBand === 'AM' ? 'kHz' : 'MHz'}
                </span>
                <span>
                  {txBand === 'FM' ? '108.0 MHz' : txBand === 'AM' ? '1700 kHz' : '160.0 MHz'}
                </span>
              </div>
              <input
                type="range"
                disabled={isBroadcasting}
                min={txBand === 'FM' ? 88.0 : txBand === 'AM' ? 530 : 130.0}
                max={txBand === 'FM' ? 108.0 : txBand === 'AM' ? 1700 : 160.0}
                step={txBand === 'FM' ? 0.1 : txBand === 'AM' ? 10 : 0.25}
                value={txFrequency}
                onChange={(e) => setTxFrequency(Number(e.target.value))}
                className="w-full accent-red-500 cursor-pointer disabled:opacity-50"
                id="tx-frequency-slider"
              />
            </div>

            {/* OUTPUT POWER CONFIG */}
            <div className="flex flex-col gap-1.5 border-t border-slate-800/40 pt-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                <span>2. Công suất anten</span>
                <span className="text-red-400 font-bold flex items-center gap-1">
                  <Zap className="h-3 w-3 text-red-500 animate-pulse" />
                  {txPower} Watts
                </span>
              </div>
              <input
                type="range"
                disabled={isBroadcasting}
                min="5"
                max="100"
                step="5"
                value={txPower}
                onChange={(e) => setTxPower(Number(e.target.value))}
                className="w-full accent-red-500 cursor-pointer disabled:opacity-50"
                id="tx-power-slider"
              />
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>Tầm phủ: ~{(txPower * (txBand === 'AM' ? 0.15 : txBand === 'FM' ? 0.05 : 0.08)).toFixed(1)} km</span>
                <span>SWR Anten: 1.15 (Tốt)</span>
              </div>
            </div>

            {/* MODULATION SELECTOR */}
            <div className="flex flex-col gap-1.5 border-t border-slate-800/40 pt-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase">3. Dạng thức điều chế tín hiệu</span>
              <div className="grid grid-cols-3 gap-1" id="tx-modulation-selector">
                {[
                  { id: 'morse', label: 'Mã Morse SOS', desc: '0.8 kHz Beep' },
                  { id: 'siren', label: 'Còi Báo Động', desc: 'Siren Sweep' },
                  { id: 'voice', label: 'Sóng Số AFSK', desc: 'Digital Packet' }
                ].map(mod => (
                  <button
                    key={mod.id}
                    disabled={isBroadcasting}
                    onClick={() => setTxModulation(mod.id as any)}
                    className={`p-1.5 rounded border text-center transition flex flex-col items-center justify-center ${
                      txModulation === mod.id
                        ? 'bg-red-500/20 text-red-400 border-red-500/30'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-300 disabled:opacity-50'
                    }`}
                  >
                    <span className="text-[9px] font-bold font-mono block">{mod.label}</span>
                    <span className="text-[8px] text-slate-500 font-mono block mt-0.5">{mod.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SOS MESSAGE TEXTAREA */}
            <div className="flex flex-col gap-1 border-t border-slate-800/40 pt-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase">4. Nội dung tin khẩn cấp</span>
              <textarea
                value={sosMessage}
                onChange={(e) => setSosMessage(e.target.value)}
                disabled={isBroadcasting}
                className="w-full h-14 rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 font-mono resize-none custom-scrollbar uppercase"
                placeholder="Nhập thông tin cứu trợ khẩn cấp tại đây..."
                id="tx-message-input"
              />
            </div>

            {/* BROADCAST PROGRESS INDICATOR */}
            {isBroadcasting && (
              <div className="rounded bg-red-950/30 border border-red-500/20 p-2.5 font-mono text-[10px] text-red-400" id="tx-progress-panel">
                <span className="font-bold block animate-pulse uppercase mb-1">=== ĐANG PHÁT SÓNG TRỰC TIẾP ===</span>
                <span className="block h-10 overflow-y-auto break-all custom-scrollbar">{broadcastProgress}</span>
              </div>
            )}

            {/* TRANSMIT TRIGGER BUTTON */}
            <button
              onClick={startBroadcast}
              className={`w-full py-2.5 rounded font-mono text-xs font-bold transition flex justify-center items-center gap-1.5 ${
                isBroadcasting
                  ? 'bg-red-500 hover:bg-red-600 text-slate-950 shadow-lg shadow-red-500/20'
                  : 'bg-red-950/40 border border-red-500/40 text-red-400 hover:bg-red-900/60'
              }`}
              id="tx-broadcast-button"
            >
              {isBroadcasting ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  DỪNG PHÁT SÓNG KHẨN CẤP
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  PHÁT KHẨN CẤP {txFrequency.toFixed(txBand === 'AM' ? 0 : 2)} {txBand === 'AM' ? 'kHz' : 'MHz'}
                </>
              )}
            </button>
          </div>

          {/* COMPATIBILITY DIRECTIVES TABLE */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3.5 flex flex-col gap-2" id="tx-compat-panel">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
              <Phone className="h-3 w-3 text-emerald-400" />
              THIẾT BỊ TƯƠNG THÍCH BẮT SÓNG
            </h4>
            
            <div className="space-y-1.5 text-[10px] font-sans text-slate-300">
              {txBand === 'FM' ? (
                <>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Đài Radio FM / Cassette cầm tay</strong> (Tần số FM dân dụng tiêu chuẩn từ 88 - 108 MHz).
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Điện thoại Nokia cổ điển / Nokia 1280 / Nokia 105</strong> có jack cắm tai nghe dây (dây tai nghe đóng vai trò làm Anten thu sóng cực nhạy).
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Hệ thống loa phường/xã</strong> có lắp đặt máy thu tín hiệu không dây FM cục bộ.
                    </p>
                  </div>
                </>
              ) : txBand === 'AM' ? (
                <>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Đài radio bán dẫn dải Sóng Trung (MW/AM)</strong> từ 530 kHz đến 1700 kHz.
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Đài thạch anh không dùng pin (Crystal Radio)</strong> tự chế bằng cuộn cảm và dây anten treo cao ngoài trời.
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Hệ thống thông tin liên lạc tàu thuyền biển</strong> sử dải sóng AM truyền xa dội tầng điện ly.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Máy bộ đàm cầm tay dã chiến (Bộ đàm Motorola, Baofeng, Kenwood)</strong> cài đặt tần số thu dải VHF từ 130 đến 160 MHz.
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Lực lượng Cứu hộ Quốc gia / Quân sự</strong> sử dụng máy đàm đài dã chiến liên lạc liên vùng.
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-mono">•</span>
                    <p>
                      <strong className="text-slate-100">Hàng không cứu hộ dân dụng</strong> trang bị bộ thu đàm khẩn cấp VHF dải 130-160 MHz.
                    </p>
                  </div>
                </>
              )}
            </div>
            <div className="mt-1 border-t border-slate-800/40 pt-1.5 text-[9px] text-slate-500 font-mono flex items-center gap-1">
              <Compass className="h-3 w-3" />
              Sóng điều chế liên tục, tự do không mã hóa.
            </div>
          </div>

          {/* Broadcast Logs (Sóng Radio đàm thoại bắt được) */}
          <div className="flex-1 rounded-lg border border-slate-800 bg-slate-950/40 p-4 flex flex-col gap-2 overflow-hidden min-h-[200px]">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide font-mono">
              NHẬT KÝ VÔ TUYẾN MÔ PHỎNG
            </h3>
            
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/40 space-y-2.5 pr-1 custom-scrollbar">
              {logs.map((log) => (
                <div key={log.id} className="pt-2 flex flex-col gap-1 text-[11px]">
                  <div className="flex justify-between items-center text-slate-400 font-mono text-[10px]">
                    <span className="text-orange-400/80 font-bold">{log.sender}</span>
                    <span className="flex items-center gap-1.5">
                      <span>{log.time}</span>
                      <span className="text-slate-600">|</span>
                      <span className={log.strength > 85 ? 'text-emerald-400' : 'text-amber-400'}>
                        SIG: {log.strength}%
                      </span>
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-sans bg-slate-900/30 p-2 rounded border border-slate-800/20 select-text">
                    {log.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
