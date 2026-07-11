import React, { useState, useEffect, useRef } from 'react';
import { Terminal, RefreshCw, Cpu, Monitor, Play, ShieldAlert, Sparkles, AlertTriangle } from 'lucide-react';

interface LogLine {
  id: string;
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

export default function TerminalConsole() {
  const [terminalType, setTerminalType] = useState<'st' | 'tty'>('st');
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  
  // Login states for TTY mode (simulates raw Linux tty1 rescue screen)
  const [ttyStep, setTtyStep] = useState<'login' | 'password' | 'shell'>('login');
  const [ttyLoginUser, setTtyLoginUser] = useState('');
  const [ttyPassword, setTtyPassword] = useState('');

  const [logs, setLogs] = useState<LogLine[]>([]);
  const consoleEndRef = useRef<HTMLDivElement>(null);

  // Load filesystem nodes to support interactive `ls` & `cat` in terminal
  const getFSTree = () => {
    const saved = localStorage.getItem('rustyos_file_system');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [];
  };

  // Reset console log buffers based on active terminal type
  useEffect(() => {
    setLogs([]);
    setInputVal('');
    
    if (terminalType === 'st') {
      setLogs([
        { id: 'st-1', text: 'st (simple terminal) v0.9.1 - year 2026 suckless configuration', type: 'system' },
        { id: 'st-2', text: 'System terminal loaded. Type "help" to see available rescue shell commands.', type: 'output' },
        { id: 'st-3', text: 'ZRAM compression is running actively in the background.', type: 'output' }
      ]);
    } else {
      setTtyStep('login');
      setTtyLoginUser('');
      setTtyPassword('');
      setLogs([
        { id: 'tty-1', text: 'RustyOS (v3.2.4-RESCUE-X86_64) /dev/tty1', type: 'system' },
        { id: 'tty-2', text: 'Warning: Main telecommunication signal offline. Safe-mode activated.', type: 'error' },
        { id: 'tty-3', text: 'To enter emergency rescue shell, please authenticate.', type: 'output' }
      ]);
    }
  }, [terminalType]);

  // Auto scroll logs
  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLogLine = (text: string, type: LogLine['type']) => {
    setLogs(prev => [...prev, { id: Math.random().toString(), text, type }]);
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    // Add to input history
    setHistory(prev => [trimmed, ...prev]);
    setHistoryIdx(-1);

    addLogLine(`${terminalType === 'st' ? 'rescue@rustyos:~$' : 'root@rustyos-rescue-tty1:~#'} ${trimmed}`, 'input');

    const args = trimmed.split(' ');
    const primaryCmd = args[0].toLowerCase();

    switch (primaryCmd) {
      case 'help':
        addLogLine('DANH SÁCH LỆNH CỨU NẠN KHẨN CẤP KHẢ DỤNG:', 'success');
        addLogLine('  help                 - Hiển thị danh sách lệnh này', 'output');
        addLogLine('  ls                   - Liệt kê toàn bộ tệp cứu trợ dã chiến trong bộ nhớ', 'output');
        addLogLine('  cat <tên_tệp>        - Xem nội dung chi tiết của một tệp cứu nạn', 'output');
        addLogLine('  kiwix                - Kiểm tra tình trạng cổng tìm kiếm Kiwix Offline .ZIM', 'output');
        addLogLine('  uname -a             - Xem chi tiết thông số Nhân Kernel và phiên bản OS', 'output');
        addLogLine('  ifconfig             - Xem địa chỉ mạng IP dã chiến', 'output');
        addLogLine('  df -h                - Kiểm tra dung lượng lưu trữ ổ đĩa sda1 và ZRAM', 'output');
        addLogLine('  clear                - Xóa sạch màn hình dòng lệnh', 'output');
        addLogLine('  reboot               - Khởi động lại BIOS dã chiến', 'output');
        break;

      case 'ls':
        const files = getFSTree();
        if (files.length === 0) {
          addLogLine('Không có tệp tin hoặc thư mục nào được ghi nhận.', 'output');
        } else {
          addLogLine('DANH SÁCH FILE VÀ THƯ MỤC CẤP CAO:', 'success');
          // Group files and print
          const dirs = files.filter((n: any) => n.type === 'dir');
          const fls = files.filter((n: any) => n.type === 'file');
          
          if (dirs.length > 0) {
            addLogLine(`  Thư mục:  ${dirs.map((d: any) => `/${d.name}`).join('   ')}`, 'output');
          }
          if (fls.length > 0) {
            addLogLine(`  Tập tin:  ${fls.map((f: any) => `${f.name}${f.extension || ''} (${f.size || '0KB'})`).join('  |  ')}`, 'output');
          }
        }
        break;

      case 'cat':
        if (args.length < 2) {
          addLogLine('Lỗi cú pháp: Sử dụng "cat <tên_file>" để xem nội dung.', 'error');
          break;
        }
        const targetFileName = args.slice(1).join(' ').toLowerCase();
        const allFiles = getFSTree();
        const matched = allFiles.find((n: any) => 
          n.type === 'file' && 
          (n.name.toLowerCase() === targetFileName || `${n.name}${n.extension}`.toLowerCase() === targetFileName)
        );

        if (matched) {
          addLogLine(`--- Nội dung tệp: ${matched.name}${matched.extension} ---`, 'success');
          const lines = (matched.content || '').split('\n');
          lines.forEach((ln: string) => addLogLine(ln, 'output'));
        } else {
          addLogLine(`Lỗi: Không tìm thấy tập tin nào có tên "${targetFileName}" trong bộ nhớ.`, 'error');
        }
        break;

      case 'kiwix':
        addLogLine('[KIWIX ENGINE SERVICES STATUS]', 'success');
        addLogLine('  ● kiwix-serve.service - Active: running offline', 'success');
        addLogLine('  ● Port Binding        - http://0.0.0.0:8080 (Local Hotspot Shared)', 'output');
        addLogLine('  ● Loaded Archives     - wikipedia_vi_medicine.zim (245 MB)', 'output');
        addLogLine('  ●                     - wikihow_vi_survival.zim (1.2 GB)', 'output');
        addLogLine('  ● Gợi ý: Hãy mở ứng dụng "Browser" và nhập URL "http://kiwix.local/" để tra cứu Wikipedia offline.', 'success');
        break;

      case 'uname':
        if (args[1] === '-a') {
          addLogLine('Linux rustyos 6.1.0-rescue-debian-x86_64 #1 SMP PREEMPT_RT Wed Jul 11 00:00:00 UTC 2026 GNU/Linux', 'output');
        } else {
          addLogLine('Linux', 'output');
        }
        break;

      case 'ifconfig':
        addLogLine('eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500', 'output');
        addLogLine('        inet 192.168.1.15  netmask 255.255.255.0  broadcast 192.168.1.255', 'output');
        addLogLine('        inet6 fe80::a00:27ff:fe8a:972a  prefixlen 64  scopeid 0x20<link>', 'output');
        addLogLine('        ether 08:00:27:8a:97:2a  txqueuelen 1000  (Ethernet)', 'output');
        addLogLine('', 'output');
        addLogLine('wlan0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500', 'output');
        addLogLine('        inet 192.168.1.1  netmask 255.255.255.0  broadcast 192.168.1.255', 'output');
        addLogLine('        ether b4:b0:24:cf:3a:11  txqueuelen 1000  (Wireless Hotspot AP)', 'output');
        addLogLine('', 'output');
        addLogLine('lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536', 'output');
        addLogLine('        inet 127.0.0.1  netmask 255.0.0.0', 'output');
        break;

      case 'df':
        addLogLine('Filesystem     Size  Used Avail Use% Mounted on', 'success');
        addLogLine('/dev/sda1      232G   42G  178G  20% /', 'output');
        addLogLine('/dev/zram0     256M   12M  244M   5% /var/log', 'output');
        addLogLine('/dev/sdb1      7.4G  1.2G  6.2G  17% /mnt/usb_rescue', 'output');
        break;

      case 'clear':
        setLogs([]);
        break;

      case 'reboot':
        addLogLine('Đang phát tín hiệu ngắt CPU... Khởi động lại hệ điều hành dã chiến...', 'error');
        setTimeout(() => {
          window.location.reload();
        }, 1500);
        break;

      default:
        addLogLine(`st: Lệnh không tìm thấy: "${primaryCmd}". Sử dụng lệnh "help" để xem danh sách lệnh khẩn cấp.`, 'error');
        break;
    }
  };

  const handleTTYLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputVal.trim();
    if (!clean) return;

    if (ttyStep === 'login') {
      setTtyLoginUser(clean);
      addLogLine(`rustyos tty1 login: ${clean}`, 'input');
      setTtyStep('password');
      setInputVal('');
    } else if (ttyStep === 'password') {
      setTtyPassword(clean);
      addLogLine('Password: *********', 'input');
      
      // Allow standard users "rescue" or "emergency" with standard passwd
      if ((ttyLoginUser === 'rescue' && clean === 'emergency') || (ttyLoginUser === 'root')) {
        setTtyStep('shell');
        addLogLine('AUTHENTICATION SUCCESSFUL. Welcome to emergency command console.', 'success');
        addLogLine('Standard superuser permissions granted.', 'success');
        addLogLine('Type "help" to list active recovery tools.', 'output');
      } else {
        addLogLine('Login incorrect. Fallback recovery authentication failed.', 'error');
        addLogLine('Hint: use user "rescue" and password "emergency".', 'output');
        setTtyStep('login');
        setTtyLoginUser('');
        setTtyPassword('');
      }
      setInputVal('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (terminalType === 'tty' && ttyStep !== 'shell') {
      return; // Handled by login form submit
    }

    if (e.key === 'Enter') {
      const val = inputVal;
      setInputVal('');
      handleCommand(val);
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#080809] text-[#e0e0e0] font-mono select-none" id="terminal-app">
      {/* Terminal App bar controls */}
      <div className="p-3 border-b border-[#333] bg-[#0d0e11] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          {/* Mode Switch for st terminal vs TTY rescue backup */}
          <div className="bg-[#111215] border border-[#333] rounded px-2.5 py-1.5 flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase">TIÊU CHUẨN TERMINAL:</span>
            <div className="flex bg-[#222] p-0.5 rounded border border-[#444]">
              <button
                onClick={() => setTerminalType('st')}
                className={`px-2.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  terminalType === 'st' 
                    ? 'bg-[#f27d26] text-black shadow-sm' 
                    : 'text-[#888] hover:text-white'
                }`}
                title="Suckless st terminal dã chiến"
              >
                ST (SIMPLE TERMINAL)
              </button>
              <button
                onClick={() => setTerminalType('tty')}
                className={`px-2.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  terminalType === 'tty' 
                    ? 'bg-amber-600 text-black shadow-sm' 
                    : 'text-[#888] hover:text-white'
                }`}
                title="Phương án dự phòng TTY1 console thô sơ"
              >
                TTY1 (BAK FALLBACK)
              </button>
            </div>
          </div>
        </div>

        {/* Status widget */}
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <Monitor className="h-4 w-4 text-[#f27d26]" />
          <span>PORT: /dev/pts/0</span>
          <span className="text-slate-600">•</span>
          <span className="text-[#00ff00] font-bold uppercase">{terminalType === 'st' ? 'ST active' : 'TTY rescue'}</span>
        </div>
      </div>

      {/* Console log display canvas */}
      <div 
        className={`flex-1 overflow-y-auto p-4 select-text custom-scrollbar transition-colors duration-200 ${
          terminalType === 'st' 
            ? 'bg-[#0f1013] text-slate-200' 
            : 'bg-black text-[#00ff00] border-2 border-[#1c3d1c] m-2 rounded-lg'
        }`}
      >
        <div className="space-y-1.5 text-xs">
          {logs.map((log) => {
            let color = 'text-slate-300';
            if (log.type === 'input') {
              color = terminalType === 'st' ? 'text-white font-bold' : 'text-[#00ff00] font-bold';
            } else if (log.type === 'error') {
              color = 'text-red-400 font-bold';
            } else if (log.type === 'success') {
              color = terminalType === 'st' ? 'text-amber-400 font-bold' : 'text-[#00ff00] underline font-bold';
            } else if (log.type === 'system') {
              color = terminalType === 'st' ? 'text-[#f27d26] font-extrabold' : 'text-[#00ff00] font-bold opacity-80';
            } else {
              color = terminalType === 'st' ? 'text-slate-400' : 'text-[#00ff00]/90';
            }

            return (
              <div key={log.id} className={`${color} whitespace-pre-wrap leading-relaxed font-mono`}>
                {log.text}
              </div>
            );
          })}
          <div ref={consoleEndRef} />
        </div>
      </div>

      {/* Input panel prompt */}
      <div className="p-2 border-t border-[#333] bg-[#0d0e11] flex items-center shrink-0">
        {terminalType === 'tty' && ttyStep !== 'shell' ? (
          <form onSubmit={handleTTYLogin} className="flex-1 flex items-center gap-2 text-xs">
            <span className="text-[#00ff00] font-bold">
              {ttyStep === 'login' ? 'rustyos tty1 login:' : 'Password:'}
            </span>
            <input
              type={ttyStep === 'password' ? 'password' : 'text'}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-transparent border-none text-[#00ff00] focus:outline-none font-mono focus:ring-0 p-0 text-xs"
              autoFocus
            />
            <button type="submit" className="hidden">Gửi</button>
          </form>
        ) : (
          <div className="flex-1 flex items-center gap-2 text-xs">
            <span className={`font-bold ${terminalType === 'st' ? 'text-[#f27d26]' : 'text-[#00ff00]'}`}>
              {terminalType === 'st' ? 'rescue@rustyos:~$' : 'root@rustyos-rescue-tty1:~#'}
            </span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none text-white focus:outline-none font-mono focus:ring-0 p-0 text-xs"
              placeholder='Gõ "help" để bắt đầu...'
              autoFocus
            />
          </div>
        )}
      </div>
    </div>
  );
}
