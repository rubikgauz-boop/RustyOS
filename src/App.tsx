import React, { useState, useEffect } from 'react';
import { 
  Terminal, ShieldAlert, Wifi, Battery, Zap, Clock, BookOpen, 
  Radio, Compass, Disc, RefreshCw, Layers, Award, AlertTriangle, 
  Maximize2, Minimize2, X, Play, Loader2, Cpu, Globe, FolderOpen,
  Power, Settings as SettingsIcon
} from 'lucide-react';
import { AppID, PowerMode, Toast } from './types';
import WikiRescue from './components/WikiRescue';
import RadioCenter from './components/RadioCenter';
import SentinelMaps from './components/SentinelMaps';
import DataRecovery from './components/DataRecovery';
import PowerMonitor from './components/PowerMonitor';
import ScienceFairDocs from './components/ScienceFairDocs';
import Browser from './components/Browser';
import TerminalConsole from './components/TerminalConsole';
import FileManager from './components/FileManager';
import Settings from './components/Settings';
import ToastSystem, { EventSimulator, playNotificationSound } from './components/ToastSystem';

const osTranslations = {
  vi: {
    primaryModules: 'Mô-đun dã chiến',
    userManual: 'Sách Hướng Dẫn',
    emergencyRadio: 'Đài Vô Tuyến SOS',
    rustybook: 'Cẩm Nang Rustybook',
    offlineMaps: 'Bản Đồ Ngoại Tuyến',
    dataRecovery: 'Khôi Phục Ổ Đĩa',
    powerMonitor: 'Trình Tiết Kiệm Pin',
    survivalBrowser: 'Trình Duyệt Sinh Tồn',
    terminalConsole: 'Dòng Lệnh Terminal',
    fileManager: 'Quản Lý Tập Tin',
    settings: 'Cài Đặt Hệ Thống',
    systemHealth: 'Sức Khỏe Hệ Thống',
    idleTitle: 'Hệ điều hành RustyOS Đang Nhàn Rỗi',
    idleDesc: 'Vui lòng click chọn một ứng dụng trên thanh công cụ để khởi chạy cẩm nang y tế, định vị trạm cứu hộ, điều hợp đài radio, khôi phục ổ cứng, hoặc xem cấu hình hệ thống.',
    powerOffConfirm: 'XÁC NHẬN TẮT NGUỒN?',
    powerOffDesc: 'Bạn có chắc chắn muốn tắt nguồn hệ thống dã chiến RustyOS? Mọi tiến trình đang chạy và dữ liệu trên ZRAM tạm thời sẽ bị đóng hoàn toàn.',
    cancel: 'HỦY BỎ',
    powerOffBtn: 'TẮT NGUỒN ➔',
    rebootBtn: 'REBOOT HỆ THỐNG',
    startBtn: 'KHỞI ĐỘNG',
    backToBios: 'Nhấp để quay lại màn hình nạp BIOS cứu hộ',
    signal: 'SÓNG:',
    isolated: 'CÔ LẬP KHẨN CẤP',
    online: 'TRỰC TUYẾN',
    change: 'THAY ĐỔI',
    scanNet: 'DÒ MẠNG',
    backup: 'SAO LƯU:',
    backupLogsTitle: 'NHẬT KÝ SAO LƯU CỤC BỘ 24/7',
    lowPowerMode: 'Chế độ siêu màn hình Amber 1Hz',
    closeWin: 'Đóng cửa sổ hệ điều hành',
    warningBanner: '[CẢNH BÁO THIÊN TAI] SÓNG LIÊN LẠC MẤT KẾT NỐI TOÀN CẦU. KHUYẾN NGHỊ SỬ DỤNG SÓNG RADIO.',
    emergencyWifiTitle: 'ĐỀ XUẤT KẾT NỐI KHẨN CẤP',
    emergencyWifiDesc: 'Phát hiện mạng Wi-Fi cứu trợ: RustyOS_Rescue_Net_2.4G (Tín hiệu cực mạnh: -42dBm).',
    emergencyWifiPrompt: 'Bạn có muốn thực hiện kết nối vào trạm phát mạng cứu hộ dã chiến này không?',
    passwordLabel: 'Mật khẩu mạng cứu nạn',
    passwordNote: 'Lưu ý: Mạng lưới khẩn cấp nên chấp nhận bất kỳ mật khẩu nào!',
    connect: 'KẾT NỐI',
    connecting: 'ĐANG KẾT NỐI...',
    back: 'QUAY LẠI',
    yes: 'CÓ',
    no: 'KHÔNG',
    acpiHalted: 'ACPI: Tắt nguồn thành công... ĐÃ DỪNG HỆ THỐNG.',
    powerOffScreenTitle: 'HỆ THỐNG ĐÃ TẮT NGUỒN AN TOÀN',
    powerOffScreenDesc: 'Mọi dịch vụ và mô-đun dã chiến trên RustyOS đã được dừng an toàn.'
  },
  en: {
    primaryModules: 'Primary Modules',
    userManual: 'User Manual',
    emergencyRadio: 'Emergency Radio',
    rustybook: 'Rustybook',
    offlineMaps: 'Offline Maps',
    dataRecovery: 'Data Recovery',
    powerMonitor: 'Power Monitor',
    survivalBrowser: 'Survival Browser',
    terminalConsole: 'Terminal Console',
    fileManager: 'File Manager',
    settings: 'System Settings',
    systemHealth: 'System Health',
    idleTitle: 'RustyOS is Idle',
    idleDesc: 'Please select an application from the taskbar to launch the medical manual, locate shelter points, tune the radio, recover disks, or adjust system configurations.',
    powerOffConfirm: 'CONFIRM SHUTDOWN?',
    powerOffDesc: 'Are you sure you want to shut down the tactical RustyOS? All running processes and temporary files on ZRAM will be closed.',
    cancel: 'CANCEL',
    powerOffBtn: 'SHUTDOWN ➔',
    rebootBtn: 'REBOOT SYSTEM',
    startBtn: 'START',
    backToBios: 'Click to return to BIOS screen',
    signal: 'SIGNAL:',
    isolated: 'ISOLATED EMER',
    online: 'ONLINE',
    change: 'CHANGE',
    scanNet: 'SCAN NET',
    backup: 'BACKUP:',
    backupLogsTitle: 'LOCAL BACKUP LOGS 24/7',
    lowPowerMode: 'Toggle Extreme Amber 1Hz power saver',
    closeWin: 'Close application window',
    warningBanner: '[DISASTER WARNING] GLOBAL NETWORK SHUTDOWN DETECTED. SOS RADIO USE RECOMMENDED.',
    emergencyWifiTitle: 'EMERGENCY WIFI RECOMMENDATION',
    emergencyWifiDesc: 'Rescue WiFi detected: RustyOS_Rescue_Net_2.4G (Excellent signal: -42dBm).',
    emergencyWifiPrompt: 'Do you want to establish connection with this tactical rescue network?',
    passwordLabel: 'Emergency Network Password',
    passwordNote: 'Note: The emergency network should accept any password!',
    connect: 'CONNECT',
    connecting: 'CONNECTING...',
    back: 'BACK',
    yes: 'YES',
    no: 'NO',
    acpiHalted: 'ACPI: Powering off... OK. SYSTEM HALTED.',
    powerOffScreenTitle: 'SYSTEM SHUTDOWN SUCCESSFULLY',
    powerOffScreenDesc: 'All tactical services and modules on RustyOS have been stopped safely.'
  },
  es: {
    primaryModules: 'Módulos del Sistema',
    userManual: 'Manual de Usuario',
    emergencyRadio: 'Radio de Emergencia',
    rustybook: 'Cẩm nang Rustybook',
    offlineMaps: 'Mapas sin Conexión',
    dataRecovery: 'Recuperar Disco',
    powerMonitor: 'Ahorro de Energía',
    survivalBrowser: 'Navegador de Supervivencia',
    terminalConsole: 'Consola de Comandos',
    fileManager: 'Gestor de Archivos',
    settings: 'Configuraciones',
    systemHealth: 'Salud del Sistema',
    idleTitle: 'RustyOS está Inactivo',
    idleDesc: 'Seleccione una aplicación para iniciar el manual médico, ubicar puntos de refugio, sintonizar la radio o configurar el sistema.',
    powerOffConfirm: '¿CONFIRMAR APAGADO?',
    powerOffDesc: '¿Está seguro de que desea apagar el RustyOS táctico? Se cerrarán todos los procesos activos y archivos temporales en ZRAM.',
    cancel: 'CANCELAR',
    powerOffBtn: 'APAGAR ➔',
    rebootBtn: 'REINICIAR SISTEMA',
    startBtn: 'INICIO',
    backToBios: 'Haga clic para volver a la pantalla de BIOS',
    signal: 'SEÑAL:',
    isolated: 'AISLADO EMER',
    online: 'EN LÍNEA',
    change: 'CAMBIAR',
    scanNet: 'ESCANEAR',
    backup: 'RESPALDO:',
    backupLogsTitle: 'REGISTROS DE RESPALDO LOCAL 24/7',
    lowPowerMode: 'Cambiar a modo extremo de ahorro Ámbar 1Hz',
    closeWin: 'Cerrar ventana de aplicación',
    warningBanner: '[ALERTA DE DESASTRE] SẮT MẠNG TOÀN CẦU. SE RECOMIENDA USO DE RADIO SOS.',
    emergencyWifiTitle: 'RECOMENDACIÓN DE WIFI DE EMERGENCIA',
    emergencyWifiDesc: 'WiFi de rescate detectado: RustyOS_Rescue_Net_2.4G (Excelente señal: -42dBm).',
    emergencyWifiPrompt: '¿Desea establecer una conexión con esta red táctica de rescate?',
    passwordLabel: 'Contraseña de Red de Emergencia',
    passwordNote: 'Nota: ¡La red de emergencia debería aceptar cualquier contraseña!',
    connect: 'CONECTAR',
    connecting: 'CONECTANDO...',
    back: 'ATRÁS',
    yes: 'SÍ',
    no: 'NO',
    acpiHalted: 'ACPI: Apagando... OK. SISTEMA DETENIDO.',
    powerOffScreenTitle: 'SISTEMA APAGADO CON ÉXITO',
    powerOffScreenDesc: 'Todos los servicios tácticos y módulos de RustyOS se han de forma segura.'
  }
};

export default function App() {
  // Bootloader State
  const [isBooted, setIsBooted] = useState<boolean>(false);
  const [bootStep, setBootStep] = useState<number>(0);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  
  // OS Workspace State
  const [activeApp, setActiveApp] = useState<AppID | null>('docs'); // Start on docs so judges see project info immediately
  const [powerMode, setPowerMode] = useState<PowerMode>('standard');
  const [batteryLevel, setBatteryLevel] = useState<number>(85.4);
  const [networkStatus, setNetworkStatus] = useState<'online' | 'offline'>('offline');
  const [backupStatus, setBackupStatus] = useState<string>('Sẵn sàng');
  const [backupLogs, setBackupLogs] = useState<string[]>([
    'Hệ thống khởi động chế độ offline an sau.',
    'Bộ lưu trữ cục bộ: Đã phân vùng ZRAM 256MB thành công.'
  ]);
  const [showBackupConsole, setShowBackupConsole] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  // Settings State
  const [language, setLanguage] = useState<'vi' | 'en' | 'es'>(() => {
    return (localStorage.getItem('rustyos_language') as 'vi' | 'en' | 'es') || 'vi';
  });
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [layout, setLayout] = useState<'RustyDefault' | 'RustyStart' | 'RustyInner'>(() => {
    return (localStorage.getItem('rustyos_layout') as 'RustyDefault' | 'RustyStart' | 'RustyInner') || 'RustyDefault';
  });
  const [pendingLayout, setPendingLayout] = useState<'RustyDefault' | 'RustyStart' | 'RustyInner' | null>(null);
  const [showStartMenu, setShowStartMenu] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('rustyos_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('rustyos_theme', 'dark');
  }, []);

  useEffect(() => {
    localStorage.setItem('rustyos_layout', layout);
  }, [layout]);

  // Power off & network scan states
  const [isPowerOff, setIsPowerOff] = useState<boolean>(false);
  const [showPowerOffConfirm, setShowPowerOffConfirm] = useState<boolean>(false);
  const [isScanningNetwork, setIsScanningNetwork] = useState<boolean>(false);
  const [showNetworkPopup, setShowNetworkPopup] = useState<boolean>(false);
  const [hasPromptedConnect, setHasPromptedConnect] = useState<boolean>(false);
  const [inputPassword, setInputPassword] = useState<string>('');
  const [isConnectingNetwork, setIsConnectingNetwork] = useState<boolean>(false);

  // Toast System States & Actions
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [hasAlertedLowBattery, setHasAlertedLowBattery] = useState<boolean>(false);

  const addToast = (message: string, type: Toast['type']) => {
    const id = Math.random().toString();
    const timestamp = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newToast: Toast = { id, message, type, timestamp };
    
    setToasts(prev => [...prev, newToast]);
    playNotificationSound(type);

    // Auto dismiss after 6 seconds
    setTimeout(() => {
      removeToast(id);
    }, 6000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleScanNetwork = () => {
    setIsScanningNetwork(true);
    setTimeout(() => {
      setIsScanningNetwork(false);
      setShowNetworkPopup(true);
    }, 2000);
  };

  const triggerReboot = () => {
    setIsBooted(false);
    setBootStep(0);
    setBootLogs([]);
    addToast(language === 'vi' ? 'Đang khởi động lại hệ thống...' : language === 'es' ? 'Reiniciando el sistema...' : 'Rebooting system...', 'info');
    if (pendingLayout) {
      setLayout(pendingLayout);
      setPendingLayout(null);
    }
  };

  useEffect(() => {
    const handleNotification = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        addToast(customEvent.detail.message, customEvent.detail.type || 'info');
      }
    };
    window.addEventListener('rustyos-notification', handleNotification);
    return () => {
      window.removeEventListener('rustyos-notification', handleNotification);
    };
  }, [language]);

  // Monitor Battery Threshold to trigger auto low battery warning toast
  useEffect(() => {
    if (batteryLevel < 20 && !hasAlertedLowBattery) {
      setHasAlertedLowBattery(true);
      addToast('Battery Low: Critical power remaining. Intel Atom CPU underclocked to 600MHz ZRAM active.', 'warning');
    } else if (batteryLevel >= 20 && hasAlertedLowBattery) {
      setHasAlertedLowBattery(false);
    }
  }, [batteryLevel, hasAlertedLowBattery]);

  // Monitor Backup Status to trigger auto backup complete toast
  useEffect(() => {
    if (backupStatus === 'Đồng bộ xong') {
      addToast('Backup Complete: All rescue logs and medical updates are synchronized with regional servers!', 'success');
    }
  }, [backupStatus]);

  // BIOS Boot Messages Sequence
  const biosLogs = [
    'RUSTYOS(R) SYSTEM BOOTLOADER v1.4 - YEAR 2026',
    'RAM TEST: 1048576K OK (Detected vintage 1GB hardware spec)',
    'HARD DRIVE: /dev/sda1 (250GB Seagate Barracuda 2008) [CONNECTED]',
    'BOOT STORAGE: USB Hybrid Live-Drive (Debian GNU/Linux 12 Base) [LOADED]',
    '------------------------------------------------------------',
    'CRITICAL ALARM: GLOBAL NETWORK DISCONNECTED (Sóng viễn thông sập)',
    'WARP PROTOCOL: KÍCH HOẠT HỆ THỐNG CỨU NẠN KHẨN CẤP DÃ CHIẾN...',
    'HẠT NHÂN (KERNEL): Loading Linux v6.1-rusty-minimal-x86_32...',
    'INITRD SETUP: Chuẩn bị phân vùng hệ thống tập tin nén squashfs...',
    'ZRAM COMPRESSION: Kích hoạt nén RAM tỷ lệ 2.5:1 thành công [OK]',
    'CPU GOVERNOR: Khóa xung nhịp Atom ở mức tiết kiệm năng lượng powersave [OK]',
    'WIKIRESCUE DB: Nhúng thành công 12,400 tài liệu sơ cứu & kỹ thuật [OK]',
    'VHF ANTENNA: Đã gắn kết mô-đun SDR thu sóng AM/FM tần số 88-108MHz [OK]',
    'WINDOW MANAGER: Khởi động giao diện siêu nhẹ Openbox WM [OK]',
    `THEME ENGINE: Applying theme palette [${theme.toUpperCase()}] [OK]`,
    `LAYOUT DECK: Rearranging GUI workspace structure [${(pendingLayout || layout).toUpperCase()}] [OK]`,
    'RUSTYOS READY: Đang nạp giao diện dã chiến...'
  ];

  // BIOS Bootloader Timer Simulation
  useEffect(() => {
    if (!isBooted) {
      if (bootStep < biosLogs.length) {
        const timeout = setTimeout(() => {
          setBootLogs(prev => [...prev, biosLogs[bootStep]]);
          setBootStep(prev => prev + 1);
        }, Math.random() * 300 + 100);
        return () => clearTimeout(timeout);
      } else {
        // Auto boot after 1.5 seconds when finished
        const bootTimeout = setTimeout(() => {
          setIsBooted(true);
        }, 1500);
        return () => clearTimeout(bootTimeout);
      }
    }
  }, [bootStep, isBooted, layout, theme, pendingLayout]);

  // Clock Update (Forced to UTC+0 Timezone)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'UTC' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync simulation when online
  useEffect(() => {
    let syncTimeout: NodeJS.Timeout;
    if (networkStatus === 'online') {
      setBackupStatus('Đang đồng bộ...');
      setBackupLogs(prev => [
        `[${new Date().toLocaleTimeString('vi-VN')}] Có mạng! Bắt đầu đồng bộ hóa dữ liệu 24/7...`,
        ...prev
      ]);

      let step = 0;
      const syncSteps = [
        'Tải bản cập nhật cẩm nang sơ cứu dịch bệnh mới.',
        'Đồng bộ hóa 4 tọa độ trạm cứu hộ Bạch Mai, Chương Dương.',
        'Sao lưu tự động nhật ký đàm thoại vô tuyến của bạn lên máy chủ lưu trữ quốc gia.',
        'Hoàn tất sao lưu 24/7. Hệ thống chuyển sang chế độ bảo trì ngầm.'
      ];

      const runSync = () => {
        if (step < syncSteps.length) {
          setBackupLogs(prev => [
            `[${new Date().toLocaleTimeString('vi-VN')}] -> ${syncSteps[step]}`,
            ...prev
          ]);
          step++;
          syncTimeout = setTimeout(runSync, 2000);
        } else {
          setBackupStatus('Đồng bộ xong');
        }
      };

      syncTimeout = setTimeout(runSync, 1500);
    } else {
      setBackupStatus('Ngoại tuyến');
      setBackupLogs(prev => [
        `[${new Date().toLocaleTimeString('vi-VN')}] Mất mạng. Chuyển sang lưu trữ nội bộ dã chiến.`,
        ...prev
      ]);
    }
    return () => clearTimeout(syncTimeout);
  }, [networkStatus]);

  // Render OS Workspace
  const renderAppContent = () => {
    switch (activeApp) {
      case 'wiki':
        return <WikiRescue />;
      case 'radio':
        return <RadioCenter />;
      case 'maps':
        return <SentinelMaps />;
      case 'recovery':
        return <DataRecovery />;
      case 'system':
        return (
          <PowerMonitor 
            powerMode={powerMode} 
            setPowerMode={setPowerMode} 
            batteryLevel={batteryLevel}
            setBatteryLevel={setBatteryLevel}
          />
        );
      case 'docs':
        return <ScienceFairDocs />;
      case 'browser':
        return <Browser />;
      case 'terminal':
        return <TerminalConsole />;
      case 'files':
        return <FileManager />;
      case 'settings':
        return (
          <Settings
            language={language}
            setLanguage={setLanguage}
            theme={theme}
            setTheme={setTheme}
            layout={layout}
            setLayout={setLayout}
            pendingLayout={pendingLayout}
            setPendingLayout={setPendingLayout}
            triggerReboot={triggerReboot}
          />
        );
      default:
        return null;
    }
  };

  const getAppTitle = (id: AppID) => {
    const s = osTranslations[language] || osTranslations.vi;
    switch (id) {
      case 'wiki': return `Rustybook - ${s.rustybook}`;
      case 'radio': return `Radio Center - ${s.emergencyRadio}`;
      case 'maps': return `Sentinel Maps - ${s.offlineMaps}`;
      case 'recovery': return `Phoenix Forensic - ${s.dataRecovery}`;
      case 'system': return `GreenVolt - ${s.powerMonitor}`;
      case 'docs': return `User Manual - ${s.userManual}`;
      case 'browser': return `Survival Browser - ${s.survivalBrowser}`;
      case 'terminal': return `ST Terminal / TTY - ${s.terminalConsole}`;
      case 'files': return `File Manager - ${s.fileManager}`;
      case 'settings': return `Settings - ${s.settings}`;
    }
  };

  // Render Power Off Screen
  if (isPowerOff) {
    const s = osTranslations[language] || osTranslations.vi;
    return (
      <div className="min-h-screen bg-[#070708] text-amber-500 font-mono p-10 flex flex-col justify-between crt-effect relative select-none">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
          <div className="w-full h-14 bg-amber-500/5 absolute left-0 scanline-bar" />
        </div>
        <div className="max-w-xl mx-auto w-full flex-1 flex flex-col justify-center items-center gap-6 text-center">
          <div className="w-16 h-16 rounded-full border border-amber-500/30 flex items-center justify-center animate-pulse text-amber-500 bg-amber-950/20 shadow-[0_0_15px_rgba(242,125,38,0.1)]">
            <Power className="h-8 w-8 text-amber-500" />
          </div>
          <div className="space-y-4">
            <h1 className="text-xl font-bold tracking-widest text-amber-400 uppercase">{s.powerOffScreenTitle}</h1>
            <div className="text-left text-xs bg-[#0b0c0e] border border-amber-950 p-4 rounded text-amber-500/80 space-y-1 max-w-md mx-auto h-48 overflow-y-auto font-mono custom-scrollbar">
              <div>[   0.000000] Powering down ACPI system...</div>
              <div>[   0.124502] sd 0:0:0:0: [sda] Synchronizing SCSI cache</div>
              <div>[   0.312010] systemd[1]: Sending SIGTERM to remaining processes...</div>
              <div>[   0.620192] systemd[1]: Sending SIGKILL to remaining processes...</div>
              <div>[   0.941023] systemd[1]: Unmounting file systems.</div>
              <div>[   1.210459] systemd[1]: Deactivating swap /dev/zram0...</div>
              <div>[   1.503020] systemd[1]: Reached target System Shutdown.</div>
              <div>[   1.810302] systemd[1]: Reached target System Power Off.</div>
              <div className="text-red-500 font-bold mt-2 animate-pulse">{s.acpiHalted}</div>
            </div>
            <p className="text-xs text-amber-600/70">{s.powerOffScreenDesc}</p>
          </div>
          
          <button 
            onClick={() => {
              setIsBooted(false);
              setBootStep(0);
              setBootLogs([]);
              setIsPowerOff(false);
            }}
            className="mt-4 bg-amber-950/80 hover:bg-amber-900 border border-amber-500 text-amber-400 px-5 py-2.5 rounded font-bold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(242,125,38,0.2)] flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4 animate-spin-slow" />
            {s.rebootBtn}
          </button>
        </div>
        <div className="text-center text-[10px] text-amber-600/40">
          RUSTYOS RESCUE SHELL v3.2.4-RESCUE
        </div>
      </div>
    );
  }

  // Render BIOS Boot Screen
  if (!isBooted) {
    return (
      <div className="min-h-screen bg-black text-amber-500 font-mono p-6 flex flex-col justify-between crt-effect relative select-none">
        {/* Animated scrolling lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="w-full h-10 bg-amber-500/5 absolute left-0 scanline-bar" />
        </div>

        <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col justify-start gap-4">
          <div className="border-b border-amber-950/80 pb-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Terminal className="h-6 w-6 text-amber-500 animate-pulse" />
              <span className="font-extrabold text-sm tracking-widest">RUSTYOS BOOT MANAGER</span>
            </div>
            <span className="text-[10px] bg-amber-950 px-2 py-0.5 rounded border border-amber-500/20 text-amber-400">BIOS v1.4</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 text-xs text-amber-400/90 leading-relaxed max-h-[450px] custom-scrollbar select-text">
            {bootLogs.map((log, index) => (
              <div key={index} className="flex gap-2.5 items-start">
                <span className="text-amber-600/60 font-bold shrink-0">[{index + 1}]</span>
                <p>{log}</p>
              </div>
            ))}
            {bootStep < biosLogs.length && (
              <div className="flex items-center gap-2 text-amber-500 font-bold mt-2">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Loading system modules...</span>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-4xl mx-auto w-full flex justify-between items-center text-[10px] border-t border-amber-950/80 pt-4 text-amber-600/70">
          <span>THIẾT KẾ CHO ĐỀ TÀI KHOA HỌC KỸ THUẬT CỦA BẠN - RUSTYOS 2026</span>
          <button 
            onClick={() => setIsBooted(true)} 
            className="bg-amber-950/60 border border-amber-500/30 px-3 py-1 text-xs rounded text-amber-400 hover:bg-amber-900/40 hover:text-amber-300 transition"
          >
            BỎ QUA CHẠY BIOS ➔
          </button>
        </div>
      </div>
    );
  }

  // Render OS Desktop Workspace
  const s = osTranslations[language] || osTranslations.vi;
  const appsList = [
    { id: 'docs' as AppID, label: s.userManual, icon: BookOpen, desc: 'User Manual' },
    { id: 'radio' as AppID, label: s.emergencyRadio, icon: Radio, desc: 'Emergency Radio' },
    { id: 'wiki' as AppID, label: s.rustybook, icon: Compass, desc: 'Rustybook' },
    { id: 'maps' as AppID, label: s.offlineMaps, icon: Compass, desc: 'Offline Maps' },
    { id: 'recovery' as AppID, label: s.dataRecovery, icon: Disc, desc: 'Data Recovery' },
    { id: 'system' as AppID, label: s.powerMonitor, icon: Zap, desc: 'Power Monitor' },
    { id: 'browser' as AppID, label: s.survivalBrowser, icon: Globe, desc: 'Survival Browser' },
    { id: 'terminal' as AppID, label: s.terminalConsole, icon: Terminal, desc: 'Terminal Console' },
    { id: 'files' as AppID, label: s.fileManager, icon: FolderOpen, desc: 'File Manager' },
    { id: 'settings' as AppID, label: s.settings, icon: SettingsIcon, desc: 'Settings' },
  ];

  return (
    <div className={`min-h-screen flex flex-col bg-[#0a0a0b] text-[#e0e0e0] font-mono select-none overflow-hidden crt-effect relative border-[12px] border-[#1c1c1f] shadow-2xl ${theme === 'light' ? 'theme-light' : ''} ${powerMode === 'extreme' ? 'extreme-low-power' : ''}`}>
      {/* Moving scanline for vintage aesthetic */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
        <div className="w-full h-14 bg-[#f27d26]/5 absolute left-0 scanline-bar" />
      </div>

      {/* Top Desktop Status Bar */}
      {layout !== 'RustyStart' && (
        <header className={`${
          layout === 'RustyInner'
            ? 'h-8 py-0.5 px-4 text-[11px] bg-[#1a1c20]/90 backdrop-blur-md border-b border-white/5'
            : 'h-14 bg-[#1c1c1f] border-b border-[#333] px-6'
        } flex justify-between items-center z-40 select-none shrink-0 transition-all`}>
          <div className="flex items-center gap-4">
            {layout === 'RustyInner' ? (
              <div className="flex items-center gap-4 text-xs font-bold">
                <span className="text-[#f27d26] font-extrabold cursor-pointer hover:opacity-80 flex items-center gap-1.5" onClick={() => setActiveApp('settings')}>
                  <Cpu className="h-3.5 w-3.5 animate-pulse" />
                  <span className="font-black"> RustyOS</span>
                </span>
                <span className="text-slate-400 font-bold hover:text-white cursor-pointer transition">File</span>
                <span className="text-slate-400 font-bold hover:text-white cursor-pointer transition">Edit</span>
                <span className="text-slate-400 font-bold hover:text-white cursor-pointer transition">View</span>
                <span className="text-slate-400 font-bold hover:text-white cursor-pointer transition">Go</span>
                <span className="text-slate-400 font-bold hover:text-white cursor-pointer transition">Window</span>
                <span className="text-slate-400 font-bold hover:text-white cursor-pointer transition" onClick={() => setActiveApp('docs')}>Help</span>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-[#f27d26] shadow-[0_0_8px_#f27d26] shrink-0"></div>
                <button 
                  onClick={() => {
                    setIsBooted(false);
                    setBootStep(0);
                    setBootLogs([]);
                  }} 
                  className="flex items-center gap-2 hover:opacity-85 transition"
                  title={s.backToBios}
                >
                  <h1 className="text-sm md:text-lg font-black tracking-widest text-[#f27d26]">
                    RUSTY OS <span className="text-[#666] font-normal text-xs ml-1.5 md:ml-2">v3.2.4-RESCUE</span>
                  </h1>
                </button>
              </div>
            )}

            {layout !== 'RustyInner' && (
              <div className="flex items-center gap-2 border border-[#333] rounded px-3 py-1 bg-[#0d0e11] text-[10px] font-mono shrink-0">
                <span className="text-[#666]">{s.signal}</span>
                {networkStatus === 'offline' ? (
                  <span className="text-red-500 font-bold flex items-center gap-1.5">
                    <AlertTriangle className="h-3 w-3 animate-pulse" />
                    {s.isolated}
                  </span>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-0.5 mt-0.5">
                      <div className="w-1 h-2 bg-[#f27d26]"></div>
                      <div className="w-1 h-3 bg-[#f27d26]"></div>
                      <div className="w-1 h-4 bg-[#f27d26]"></div>
                      <div className="w-1 h-5 bg-[#333]"></div>
                    </div>
                    <span className="text-emerald-400 font-bold">{s.online}</span>
                  </div>
                )}
                <button 
                  onClick={() => setNetworkStatus(prev => prev === 'offline' ? 'online' : 'offline')}
                  className="ml-1.5 bg-[#222] hover:bg-[#333] px-1.5 py-0.5 border border-[#444] rounded text-[9px] text-[#f27d26] transition font-bold"
                >
                  {s.change}
                </button>
                <button 
                  onClick={handleScanNetwork}
                  className="ml-1.5 bg-[#222] hover:bg-[#333] px-1.5 py-0.5 border border-[#f27d26]/30 hover:border-[#f27d26] rounded text-[9px] text-[#f27d26] hover:text-white transition font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Wifi className="h-2.5 w-2.5 animate-pulse" />
                  {s.scanNet}
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            {/* Backup Status Log Trigger */}
            <div className="relative">
              <button 
                onClick={() => setShowBackupConsole(!showBackupConsole)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] border transition ${
                  backupStatus === 'Đang đồng bộ...'
                    ? 'bg-amber-950/40 border-amber-500/20 text-amber-400 font-bold animate-pulse'
                    : 'bg-[#222] border-[#444] text-[#888] hover:text-white'
                }`}
              >
                <RefreshCw className={`h-3 w-3 ${backupStatus === 'Đang đồng bộ...' ? 'animate-spin' : ''}`} />
                <span>{s.backup} {backupStatus.toUpperCase()}</span>
              </button>

              {/* Backup Floating Logs Console */}
              {showBackupConsole && (
                <div className="absolute right-0 top-10 w-80 bg-[#0d0e11] border border-[#333] p-4 rounded-lg shadow-2xl z-50 flex flex-col gap-2">
                  <div className="flex justify-between items-center border-b border-[#222] pb-2">
                    <span className="text-[10px] font-bold text-[#888]">{s.backupLogsTitle}</span>
                    <button onClick={() => setShowBackupConsole(false)} className="text-[#666] hover:text-[#e0e0e0]">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="h-32 overflow-y-auto space-y-1.5 text-[10px] text-[#aaa] custom-scrollbar select-text">
                    {backupLogs.map((log, idx) => (
                      <div key={idx} className="border-l border-[#f27d26]/40 pl-2 leading-relaxed">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Battery level indicator */}
            <div className="flex items-center space-x-2 text-[#00ff00] bg-[#0d0e11] px-3 py-1.5 border border-[#333] rounded">
              <span>{s.batteryLevel || 'BATTERY'}: {batteryLevel.toFixed(1)}%</span>
              <span className="text-[9px] opacity-70 hidden md:inline font-bold">[{powerMode.toUpperCase()}]</span>
            </div>

            {/* Digital Clock */}
            <div className="bg-[#222] px-3 py-1.5 border border-[#444] rounded text-white font-mono text-xs shrink-0">
              {currentTime || '12:00:00'} UTC
            </div>

            {/* Power Off Button */}
            <button
              onClick={() => setShowPowerOffConfirm(true)}
              className="bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 hover:border-red-500 px-3 py-1.5 rounded text-red-400 hover:text-red-300 transition font-mono text-xs flex items-center gap-1.5 cursor-pointer font-bold shrink-0"
            >
              <Power className="h-3.5 w-3.5 text-red-500" />
              <span className="hidden sm:inline">{s.powerOffConfirm.split('?')[0]}</span>
            </button>
          </div>
        </header>
      )}

      {/* Main Desktop Container */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Desktop Launcher / Sidebar Shortcuts - ONLY in default layout */}
        {layout === 'RustyDefault' && (
          <nav className="w-60 bg-[#0d0e11] border-r border-[#333] flex flex-col shrink-0 p-2 z-20">
            <div className="text-[10px] text-[#666] uppercase tracking-wider px-4 py-2.5 border-b border-[#222] mb-3 font-mono font-bold">
              {s.primaryModules}
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
              {appsList.map((app) => {
                const IconComponent = app.icon;
                const isSelected = activeApp === app.id;
                return (
                  <button
                    key={app.id}
                    onClick={() => setActiveApp(app.id)}
                    className={`w-full text-left px-4 py-3 font-mono flex items-center space-x-3 transition-all duration-150 ${
                      isSelected 
                        ? 'bg-[#f27d26] text-black font-bold' 
                        : 'hover:bg-[#1a1c20] text-[#aaa]'
                    }`}
                  >
                    <IconComponent className={`h-4 w-4 shrink-0 ${isSelected ? 'text-black' : 'text-[#888]'}`} />
                    <span className="text-xs font-bold tracking-wider uppercase truncate">{app.label}</span>
                  </button>
                );
              })}
            </div>

            {/* System Health stats sidebar bottom widget */}
            <div className="mt-auto p-4 bg-[#151619] border border-[#222] rounded-lg font-mono">
              <div className="text-[10px] text-[#666] mb-2 uppercase tracking-wide font-bold">{s.systemHealth}</div>
              <div className="h-1.5 w-full bg-[#222] mb-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${
                    powerMode === 'extreme' ? 'bg-[#f27d26] w-1/3' : 'bg-[#00ff00] w-3/4'
                  }`}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] text-[#444] font-bold">
                <span>CPU: {powerMode === 'extreme' ? '12%' : powerMode === 'saving' ? '28%' : '54%'}</span>
                <span>RAM: 342MB</span>
              </div>
            </div>

            {/* Toast Event Simulator Console */}
            <EventSimulator addToast={addToast} setBatteryLevel={setBatteryLevel} setNetworkStatus={setNetworkStatus} />
          </nav>
        )}

        {/* Central Workspace Canvas Area */}
        <main className="flex-1 bg-[#0a0a0b] p-6 flex flex-col justify-center items-center relative overflow-hidden">
          {/* Large Retro Desktop Background Logo behind windows */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-[0.03] select-none">
            <div className="h-44 w-44 rounded-full border-4 border-dashed border-[#f27d26] animate-[spin_100s_linear_infinite] flex items-center justify-center">
              <span className="text-9xl font-mono font-black text-[#f27d26]">R</span>
            </div>
            <h1 className="text-2xl font-mono font-extrabold tracking-widest mt-6 text-[#f27d26] uppercase">RUSTYOS SHELL v3.2</h1>
            <p className="text-xs font-mono text-[#f27d26]/60 mt-1">Lightweight Disaster-Recovery Linux Suite</p>
          </div>

          {/* Elegant Openbox Window Frame Manager */}
          {activeApp ? (
            <div className="w-full h-full bg-[#0a0a0b] rounded-lg border border-[#333] flex flex-col shadow-2xl relative z-10 overflow-hidden animate-[fadeIn_0.2s_ease-out]">
              {/* Custom Openbox Titlebar Header */}
              <div className="h-11 bg-[#1c1c1f] border-b border-[#333] px-4 flex justify-between items-center shrink-0 font-mono">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f27d26] shadow-[0_0_6px_#f27d26]"></div>
                  <span className="text-xs font-bold tracking-wider text-[#e0e0e0] select-none uppercase">
                    {getAppTitle(activeApp)}
                  </span>
                </div>

                {/* Window Operations controls */}
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 border-2 border-dashed border-[#f27d26] text-[#f27d26] text-[10px] font-bold uppercase tracking-wider hidden sm:inline">
                    SECURITY LEVEL: OPEN-BROADCAST
                  </span>
                  <button 
                    onClick={() => setPowerMode(powerMode === 'extreme' ? 'standard' : 'extreme')}
                    className="p-1.5 rounded hover:bg-[#222] text-[#888] hover:text-[#f27d26] transition"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    onClick={() => setActiveApp(null)} 
                    className="p-1.5 rounded hover:bg-red-500/20 text-[#888] hover:text-red-400 transition"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Submodule application content frame */}
              <div className="flex-1 overflow-hidden">
                {renderAppContent()}
              </div>
            </div>
          ) : (
            /* Empty Desktop Screen */
            <div className="flex flex-col items-center text-center gap-4 max-w-sm border border-[#333] p-6 bg-[#0d0e11] rounded-lg relative z-10">
              <div className="h-16 w-16 rounded-full bg-red-950/20 border border-[#f27d26]/40 flex items-center justify-center text-[#f27d26] mb-2 shadow-[0_0_12px_#f27d26]/10">
                <ShieldAlert className="h-8 w-8 animate-bounce" />
              </div>
              <h2 className="text-sm font-mono font-bold text-[#e0e0e0] uppercase tracking-wider">{s.idleTitle}</h2>
              <p className="text-xs text-[#888] leading-relaxed font-mono">
                {s.idleDesc}
              </p>
            </div>
          )}

          {/* macOS Dock - ONLY in RustyInner layout */}
          {layout === 'RustyInner' && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#0f1013]/95 border border-[#333]/50 rounded-2xl px-5 py-2.5 flex items-center gap-4 shadow-[0_12px_40px_rgba(0,0,0,0.8)] z-30 backdrop-blur-md animate-[fadeIn_0.25s_ease-out] max-w-full overflow-x-auto">
              {appsList.map((app) => {
                const IconComponent = app.icon;
                const isSelected = activeApp === app.id;
                return (
                  <button
                    key={app.id}
                    onClick={() => setActiveApp(app.id)}
                    className="rounded-xl p-2.5 bg-[#1a1c20]/80 hover:bg-[#252830] transition-all hover:scale-125 hover:-translate-y-2 cursor-pointer relative shrink-0"
                    title={app.label}
                  >
                    <IconComponent className="h-5 w-5 text-[#f27d26]" />
                    {isSelected && (
                      <span className="w-1.5 h-1.5 bg-[#f27d26] rounded-full absolute bottom-1 left-1/2 -translate-x-1/2 shadow-[0_0_4px_#f27d26]"></span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* 4. Windows-like Bottom Taskbar: Only render in RustyStart layout */}
      {layout === 'RustyStart' && (
        <div className="h-12 bg-[#0d0e11] border-t border-[#333] flex items-center justify-between px-3 z-30 select-none shrink-0 relative font-mono">
          {/* Start Button & Start Menu Container */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowStartMenu(!showStartMenu)}
              className={`px-4 py-2 text-xs font-extrabold flex items-center gap-2 rounded border transition cursor-pointer shadow-md uppercase ${
                showStartMenu
                  ? 'bg-black text-[#f27d26] border-[#f27d26]'
                  : 'bg-[#f27d26] text-black border-[#f27d26] hover:bg-[#e0701f]'
              }`}
            >
              <Cpu className="h-4 w-4 animate-spin-slow" />
              <span>{s.startBtn || 'START'}</span>
            </button>

            {/* Floating Windows-like Start Menu */}
            {showStartMenu && (
              <div className="absolute bottom-14 left-2 w-72 bg-[#0d0e11] border-2 border-[#f27d26] rounded-md p-3 shadow-2xl z-50 font-mono flex flex-col gap-1 text-xs animate-[fadeIn_0.15s_ease-out]">
                {/* Start Menu Header */}
                <div className="flex items-center gap-2.5 border-b border-[#222] pb-2.5 mb-2">
                  <div className="w-8 h-8 rounded bg-[#f27d26]/10 border border-[#f27d26]/30 flex items-center justify-center text-[#f27d26]">
                    <Cpu className="h-4 w-4 animate-pulse" />
                  </div>
                  <div>
                    <div className="font-extrabold text-[#f27d26]">RUSTY DISASTER OPERATOR</div>
                    <div className="text-[9px] text-[#666] uppercase font-bold">Terminal Live Session</div>
                  </div>
                </div>

                {/* Applications List */}
                <div className="flex-1 max-h-80 overflow-y-auto space-y-0.5 custom-scrollbar pr-1">
                  {appsList.map((app) => {
                    const IconComponent = app.icon;
                    const isSelected = activeApp === app.id;
                    return (
                      <button
                        key={app.id}
                        onClick={() => {
                          setActiveApp(app.id);
                          setShowStartMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded flex items-center gap-3 transition-colors ${
                          isSelected
                            ? 'bg-[#f27d26] text-black font-extrabold'
                            : 'hover:bg-[#1a1c20] text-slate-300'
                        }`}
                      >
                        <IconComponent className={`h-4 w-4 shrink-0 ${isSelected ? 'text-black' : 'text-[#f27d26]'}`} />
                        <span className="truncate">{app.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Start Menu Footer with Power off button */}
                <div className="border-t border-[#222] pt-2 mt-2 flex justify-between items-center text-[10px] text-[#666] font-bold">
                  <span>SYSTEM: OK</span>
                  <button
                    onClick={() => {
                      setShowStartMenu(false);
                      setShowPowerOffConfirm(true);
                    }}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-red-950/40 hover:bg-red-900/60 border border-red-500/35 text-red-400 hover:text-red-300 transition cursor-pointer"
                  >
                    <Power className="h-3 w-3 text-red-500" />
                    <span>{s.powerOffConfirm.split('?')[0]}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Active Apps horizontal Taskbar representation */}
            <div className="hidden md:flex items-center gap-1.5 border-l border-[#333] pl-3">
              {appsList.map((app) => {
                const isSelected = activeApp === app.id;
                return (
                  <button
                    key={app.id}
                    onClick={() => { setActiveApp(app.id); }}
                    className={`px-2.5 py-1 text-[10px] font-bold border rounded transition-all max-w-[120px] truncate cursor-pointer ${
                      isSelected
                        ? 'bg-[#f27d26]/15 text-[#f27d26] border-[#f27d26] shadow-[0_0_8px_rgba(242,125,38,0.1)]'
                        : 'bg-[#15161a] text-slate-400 border-[#2a2b30] hover:text-slate-300'
                    }`}
                  >
                    {app.label.split('-')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Windows-like Bottom System Tray */}
          <div className="flex items-center gap-3 text-[10px] font-bold">
            {/* System Tray Network Status Indicator */}
            <div className="flex items-center gap-1.5 border border-[#333] rounded px-2.5 py-1 bg-[#111215]">
              <Wifi className="h-3.5 w-3.5 text-[#f27d26] animate-pulse" />
              <span>{networkStatus === 'online' ? s.online : s.isolated}</span>
              <button 
                onClick={() => setNetworkStatus(prev => prev === 'offline' ? 'online' : 'offline')}
                className="ml-1 bg-[#222] hover:bg-[#333] px-1 py-0.5 rounded text-[8px] text-[#f27d26]"
              >
                {s.change}
              </button>
            </div>

            {/* Battery level indicator */}
            <div className="flex items-center space-x-1 text-[#00ff00] bg-[#111215] px-2 py-1 border border-[#333] rounded">
              <Battery className="h-3.5 w-3.5" />
              <span>{batteryLevel.toFixed(1)}%</span>
            </div>

            {/* Clock */}
            <div className="bg-[#1c1c1f] px-2 py-1 border border-[#333] rounded text-slate-300 flex items-center gap-1">
              <Clock className="h-3 w-3 text-slate-500" />
              <span>{currentTime ? currentTime.substring(0, 5) : '12:00'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer styled as specialist system */}
      <footer className="h-10 bg-[#0d0e11] border-t border-[#333] flex items-center px-6 text-[10px] text-[#666] justify-between shrink-0 z-30 select-none font-mono">
        <div className="flex items-center space-x-6">
          <div className="flex space-x-4 text-[#444] font-bold">
            <span className="hover:text-[#f27d26] cursor-pointer transition-colors" onClick={() => setActiveApp('docs')}>F1: HELP</span>
            <span className="hover:text-[#f27d26] cursor-pointer transition-colors" onClick={() => setActiveApp('wiki')}>F2: TOOLS</span>
            <span className="hover:text-[#f27d26] cursor-pointer transition-colors" onClick={() => setActiveApp('radio')}>F3: RADIO</span>
            <span className="hover:text-[#f27d26] cursor-pointer transition-colors" onClick={() => setNetworkStatus(prev => prev === 'offline' ? 'online' : 'offline')}>F5: NET</span>
            <span className="hover:text-[#f27d26] cursor-pointer transition-colors" onClick={() => setActiveApp('system')}>F10: POWER</span>
          </div>
          <span className="text-red-500/80 font-bold hidden lg:flex items-center gap-1.5 animate-pulse">
            <AlertTriangle className="h-3.5 w-3.5 text-red-500" />
            <span>{s.warningBanner}</span>
          </span>
        </div>
        <div className="italic text-[#444] text-[9px] md:text-[10px] font-bold">
          RustyOS Kernel: 6.1.0-rescue-debian-x86_64
        </div>
      </footer>

      {/* Power Off Confirmation Modal */}
      {showPowerOffConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-xs">
          <div className="bg-[#0d0e11] border-2 border-red-500/50 rounded-lg max-w-sm w-full p-6 space-y-4 shadow-2xl animate-[fadeIn_0.15s_ease-out] font-mono">
            <div className="flex items-center gap-3 border-b border-red-950/50 pb-3">
              <div className="w-10 h-10 rounded-full bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-500">
                <Power className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-red-400 tracking-wider">XÁC NHẬN TẮT NGUỒN?</h3>
                <p className="text-[10px] text-red-600/70 font-bold">SYSTEM SHUTDOWN SEQUENCE</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Bạn có chắc chắn muốn tắt nguồn hệ thống dã chiến **RustyOS**? Mọi tiến trình đang chạy và dữ liệu trên ZRAM tạm thời sẽ bị đóng hoàn toàn.
            </p>
            <div className="flex gap-2.5 pt-2">
              <button
                onClick={() => setShowPowerOffConfirm(false)}
                className="flex-1 py-2 rounded bg-[#222] hover:bg-[#333] border border-[#444] text-xs font-bold text-[#888] hover:text-white transition cursor-pointer"
              >
                HỦY BỎ (ESC)
              </button>
              <button
                onClick={() => {
                  setShowPowerOffConfirm(false);
                  setIsPowerOff(true);
                }}
                className="flex-1 py-2 rounded bg-red-950/80 hover:bg-red-900/90 border border-red-500 text-xs font-bold text-red-200 transition cursor-pointer"
              >
                TẮT NGUỒN ➔
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Network Scanning Progress Overlay */}
      {isScanningNetwork && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4 backdrop-blur-xs">
          <div className="bg-[#0d0e11] border border-[#f27d26]/40 rounded-lg max-w-sm w-full p-6 space-y-4 shadow-2xl animate-[fadeIn_0.15s_ease-out] text-center font-mono">
            <div className="flex flex-col items-center gap-3">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-[#f27d26]/20 animate-ping"></div>
                <div className="absolute inset-2 rounded-full border border-[#f27d26]/40 animate-pulse"></div>
                <Wifi className="h-8 w-8 text-[#f27d26] animate-[pulse_1.5s_infinite]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#f27d26] tracking-wider uppercase animate-pulse">Đang dò tìm mạng dã chiến</h3>
                <p className="text-[10px] text-[#666] font-bold mt-0.5">SCANNING FOR EMERGENCY WIFI...</p>
              </div>
            </div>
            
            <div className="space-y-1 text-left text-[10px] text-[#aaa] bg-[#050506] border border-[#222] p-3 rounded h-24 overflow-y-auto">
              <div className="text-emerald-500">[OK] Bật mô-đun Wi-Fi dã chiến iwlwifi...</div>
              <div className="text-emerald-500">[OK] Quét phổ tần 2.4GHz & 5.8GHz...</div>
              <div className="text-amber-500 animate-pulse">[..] Đang phân tích tín hiệu liên lạc cứu nạn...</div>
            </div>

            <div className="w-full bg-[#151619] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#f27d26] h-full w-4/5 animate-[pulse_1s_infinite]"></div>
            </div>
          </div>
        </div>
      )}

      {/* Network Found / Connection Modal */}
      {showNetworkPopup && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-xs">
          <div className="bg-[#0d0e11] border border-[#f27d26]/50 rounded-lg max-w-sm w-full p-6 space-y-4 shadow-2xl animate-[fadeIn_0.15s_ease-out] font-mono">
            <div className="flex items-center gap-3 border-b border-[#333] pb-3">
              <div className="w-10 h-10 rounded-full bg-[#f27d26]/10 border border-[#f27d26]/30 flex items-center justify-center text-[#f27d26]">
                <Wifi className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#f27d26] tracking-wider">ĐÃ TÌM THẤY TRẠM PHÁT MẠNG!</h3>
                <p className="text-[10px] text-[#666] font-bold">EMERGENCY NETWORK DETECTED</p>
              </div>
            </div>

            {!hasPromptedConnect ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Phát hiện mạng Wi-Fi cứu trợ: <span className="text-[#f27d26] font-bold">RustyOS_Rescue_Net_2.4G</span> (Tín hiệu cực mạnh: -42dBm).
                </p>
                <p className="text-xs text-slate-450">
                  Bạn có muốn thực hiện kết nối vào trạm phát mạng cứu hộ dã chiến này không?
                </p>
                <div className="flex gap-2.5 pt-2">
                  <button
                    onClick={() => {
                      setShowNetworkPopup(false);
                      addToast('Hủy bỏ kết nối mạng.', 'info');
                    }}
                    className="flex-1 py-2 rounded bg-[#222] hover:bg-[#333] border border-[#444] text-xs font-bold text-[#888] hover:text-white transition cursor-pointer"
                  >
                    KHÔNG
                  </button>
                  <button
                    onClick={() => setHasPromptedConnect(true)}
                    className="flex-1 py-2 rounded bg-[#f27d26] hover:bg-[#f27d26]/90 border border-[#f27d26] text-xs font-bold text-black transition cursor-pointer"
                  >
                    CÓ
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-[#888] font-bold uppercase tracking-wider">Mật khẩu mạng cứu nạn</label>
                  <input
                    type="password"
                    value={inputPassword}
                    onChange={(e) => setInputPassword(e.target.value)}
                    placeholder="Nhập mật khẩu (ví dụ: emergency)"
                    className="w-full bg-[#050506] border border-[#333] hover:border-[#444] focus:border-[#f27d26] rounded px-3 py-2 text-xs text-white focus:outline-none transition font-mono"
                  />
                  <p className="text-[9px] text-[#555] italic">Lưu ý: Mạng lưới khẩn cấp nên chấp nhận bất kỳ mật khẩu nào!</p>
                </div>

                {isConnectingNetwork ? (
                  <div className="flex items-center justify-center gap-2 text-xs text-[#f27d26] font-bold py-1">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>ĐANG THỰC HIỆN KẾT NỐI...</span>
                  </div>
                ) : (
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => setHasPromptedConnect(false)}
                      className="flex-1 py-2 rounded bg-[#222] hover:bg-[#333] border border-[#444] text-xs font-bold text-[#888] hover:text-white transition cursor-pointer"
                    >
                      QUAY LẠI
                    </button>
                    <button
                      onClick={() => {
                        setIsConnectingNetwork(true);
                        setTimeout(() => {
                          setIsConnectingNetwork(false);
                          setShowNetworkPopup(false);
                          setHasPromptedConnect(false);
                          setInputPassword('');
                          setNetworkStatus('online');
                          addToast('Đã kết nối thành công với RustyOS_Rescue_Net_2.4G!', 'success');
                        }, 1200);
                      }}
                      className="flex-1 py-2 rounded bg-[#f27d26] hover:bg-[#f27d26]/90 border border-[#f27d26] text-xs font-bold text-black transition cursor-pointer"
                    >
                      KẾT NỐI
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification HUD Overlay */}
      <ToastSystem toasts={toasts} removeToast={removeToast} addToast={addToast} />
    </div>
  );
}
