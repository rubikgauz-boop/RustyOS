import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Play, Square, Save, Disc, HardDrive, FileText, CheckCircle2, ShieldAlert, FolderOpen } from 'lucide-react';
import { RecoveredFile, RecoveryLog } from '../types';

const mockDrives = [
  { id: '/dev/sda1', name: 'Seagate Barracuda HDD (250GB - 2008)', status: 'Có cung từ hỏng (Bad sectors)', size: '232.8 GiB' },
  { id: '/dev/sdb1', name: 'USB Flash Drive 2.0 (8GB - Cứu Trợ)', status: 'Bị Format nhầm FAT32', size: '7.4 GiB' },
];

const recoveredFilesData: Record<string, RecoveredFile[]> = {
  '/dev/sda1': [
    { id: '1', name: 'ke_hoach_so_tan_HN.txt', size: '14.5 KB', type: 'document', recoveryPercentage: 100, content: `=== KẾ HOẠCH SƠ TÁN KHẨN CẤP THỦ ĐÔ ===\n\n1. ĐỊA ĐIỂM TẬP TRUNG:\n   - Khu vực 1: Sân vận động Quốc gia Mỹ Đình (Sức chứa 40,000 người).\n   - Khu vực 2: Công viên Thống Nhất.\n\n2. PHƯƠNG TIỆN:\n   - Huy động toàn bộ xe buýt công cộng và xe vận tải quân sự để di chuyển dân cư khỏi vùng trũng.\n\n3. LƯƠNG THỰC DỰ TRỮ:\n   - Lương thực khô sấy đóng thùng tại kho dự trữ dã chiến.\n   - Nước uống cấp phát tại vòi di động.\n\n4. LIÊN LẠC THAY THẾ:\n   - Nếu mất mạng di động, chuyển hoàn toàn sang đàm thoại vô tuyến sóng ngắn HF tần số 146.50MHz. Tất cả máy tính trạm cứu nạn khởi động ngay vào RustyOS.` },
    { id: '2', name: 'so_do_dien_may_phat.png', size: '1.2 MB', type: 'image', recoveryPercentage: 92, content: '[Hình ảnh sơ đồ mạch điện máy phát điện 5KW đấu nối với ắc quy sạc khẩn cấp]' },
    { id: '3', name: 'danh_sach_bac_si_tinh_nguyen.db', size: '240 KB', type: 'database', recoveryPercentage: 85, content: '[Cơ sở dữ liệu SQLite chứa thông tin 145 bác sĩ, số điện thoại vô tuyến và nhóm máu]' },
  ],
  '/dev/sdb1': [
    { id: '4', name: 'huong_dan_dieu_che_thuoc.txt', size: '4.2 KB', type: 'document', recoveryPercentage: 100, content: `=== HƯỚNG DẪN KHỬ TRÙNG & ĐIỀU CHẾ KHẨN CẤP ===\n\n1. SỬ DỤNG PHÈN CHUA KHỬ ĐỤC:\n   - Liều lượng: 1g phèn chua (khoảng nửa thìa cà phê) cho 20 lít nước.\n   - Khuấy đều trong 2 phút, chờ 30 phút để cặn lắng xuống đáy, gạn lấy nước trong.\n\n2. KHỬ TRÙNG BẰNG CLORAMIN B:\n   - 1 viên Cloramin B 0.25g dùng cho 25 lít nước.\n   - Khuấy đều, đậy kín nắp trong 30 phút. Nước bắt buộc phải còn mùi clo nhẹ mới đạt an toàn sinh học.` },
    { id: '5', name: 'tin_nhan_sos_lu_lut.wav', size: '420 KB', type: 'audio', recoveryPercentage: 100, content: '[Tệp âm thanh đàm thoại khẩn cấp ghi lại lời cầu cứu cứu hộ từ thuyền dã chiến]' }
  ]
};

export default function DataRecovery() {
  const [selectedDrive, setSelectedDrive] = useState<string>('/dev/sda1');
  const [activeTool, setActiveTool] = useState<'ddrescue' | 'testdisk' | 'photorec'>('ddrescue');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [badSectors, setBadSectors] = useState<number>(0);
  const [bytesRecovered, setBytesRecovered] = useState<number>(0);
  const [terminalLogs, setTerminalLogs] = useState<RecoveryLog[]>([]);
  const [recoveredFiles, setRecoveredFiles] = useState<RecoveredFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<RecoveredFile | null>(null);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal logs
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  // Handle Scan effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isScanning) {
      interval = setInterval(() => {
        setScanProgress((prev) => {
          const step = Math.random() * 4 + 1;
          const nextVal = Math.min(100, prev + step);
          
          // Generate realistic terminal logs based on selected tool
          const timestamp = new Date().toLocaleTimeString('vi-VN', { hour12: false });
          let logMsg = '';
          const randomSector = Math.floor(Math.random() * 500000) + 120000;

          if (activeTool === 'ddrescue') {
            const isBad = Math.random() < 0.08;
            if (isBad) {
              setBadSectors(b => b + 1);
              logMsg = `[${timestamp}] CẢNH BÁO: Không thể đọc Sector ${randomSector} (I/O Error). Đang tự động bỏ qua...`;
              addLog(logMsg, 'warning');
            } else {
              const readBytes = Math.floor(Math.random() * 1024) + 512;
              setBytesRecovered(b => b + readBytes);
              if (Math.floor(nextVal) % 8 === 0) {
                logMsg = `[${timestamp}] ddrescue: Đang sao chép phân vùng... Đã đọc: ${(bytesRecovered / 1024 / 1024).toFixed(2)} MB, Tốc độ: ${(Math.random() * 12 + 4).toFixed(1)} MB/s`;
                addLog(logMsg, 'info');
              }
            }
          } else if (activeTool === 'testdisk') {
            if (Math.floor(nextVal) % 15 === 0) {
              logMsg = `[${timestamp}] TestDisk: Đang phân tích cấu trúc Cylinder ${Math.floor(nextVal * 30)}/8000...`;
              addLog(logMsg, 'info');
            }
            if (nextVal >= 50 && prev < 50) {
              logMsg = `[${timestamp}] THÀNH CÔNG: Đã tìm thấy phân vùng bị mất [FAT32 - Rusty_Recovery] bắt đầu tại Sector 2048.`;
              addLog(logMsg, 'success');
            }
          } else if (activeTool === 'photorec') {
            const fileFound = Math.random() < 0.12;
            if (fileFound) {
              const types = ['txt', 'png', 'db', 'wav'];
              const chosenType = types[Math.floor(Math.random() * types.length)];
              logMsg = `[${timestamp}] PhotoRec: Đã phát hiện File Signature [.${chosenType}] tại Sector ${randomSector}. Khôi phục vào bộ lưu trữ RustyOS...`;
              addLog(logMsg, 'success');
            }
          }

          if (nextVal >= 100) {
            setIsScanning(false);
            // Finish scan
            addLog(`[${timestamp}] === TIẾN TRÌNH HOÀN TẤT THÀNH CÔNG ===`, 'success');
            addLog(`[${timestamp}] Tổng cộng đã phát hiện và xử lý xong dữ liệu trên ổ cứng.`, 'success');
            // Populated recovered files
            setRecoveredFiles(recoveredFilesData[selectedDrive] || []);
            clearInterval(interval);
            
            // Dispatch notification
            window.dispatchEvent(new CustomEvent('rustyos-notification', {
              detail: {
                message: `Recovery Complete: Retrieved ${recoveredFilesData[selectedDrive]?.length || 0} secure files from ${selectedDrive}!`,
                type: 'success'
              }
            }));
          }

          return nextVal;
        });
      }, 350);
    }
    return () => clearInterval(interval);
  }, [isScanning, activeTool, selectedDrive, bytesRecovered]);

  const addLog = (message: string, type: RecoveryLog['type']) => {
    const newLog: RecoveryLog = {
      id: Math.random().toString(),
      time: new Date().toLocaleTimeString('vi-VN', { hour12: false }),
      message,
      type
    };
    setTerminalLogs(prev => [...prev, newLog]);
  };

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setBadSectors(0);
    setBytesRecovered(0);
    setRecoveredFiles([]);
    setSelectedFile(null);
    setTerminalLogs([]);

    const timestamp = new Date().toLocaleTimeString('vi-VN', { hour12: false });
    addLog(`[${timestamp}] Khởi động công cụ phục hồi dữ liệu: ${activeTool.toUpperCase()}`, 'info');
    addLog(`[${timestamp}] Đang gắn kết thiết bị mục tiêu: ${selectedDrive}`, 'info');
    if (activeTool === 'ddrescue') {
      addLog(`[${timestamp}] ddrescue: Bỏ qua vùng lỗi phần cứng, ưu tiên sao chép vùng đĩa lành lặn trước...`, 'info');
    } else if (activeTool === 'testdisk') {
      addLog(`[${timestamp}] TestDisk: Đang đọc bảng phân vùng MBR/GPT khẩn cấp dã chiến...`, 'info');
    } else {
      addLog(`[${timestamp}] PhotoRec: Duyệt qua các sector trống không cần bảng phân vùng...`, 'info');
    }
  };

  const stopScan = () => {
    setIsScanning(false);
    const timestamp = new Date().toLocaleTimeString('vi-VN', { hour12: false });
    addLog(`[${timestamp}] QUY TRÌNH BỊ DỪNG BỞI NGƯỜI DÙNG.`, 'error');
  };

  return (
    <div className="flex h-full flex-col bg-[#0a0a0b] text-[#e0e0e0] font-mono select-none" id="recovery-app">
      {/* App Header */}
      <div className="flex items-center justify-between border-b border-[#333] bg-[#1c1c1f] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Disc className="h-5 w-5 text-red-500 animate-pulse" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-red-400">
            HỆ THỐNG PHỤC HỒI DỮ LIỆU CHUYÊN SÂU - PHOENIX SUITE
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-amber-500 bg-amber-950/40 border border-amber-500/20 px-2 py-0.5 rounded">
          <ShieldAlert className="h-3.5 w-3.5 animate-bounce" />
          CHẾ ĐỘ FORENSIC ĐỌC GHI KHÔNG PHÁ HỦY (READ-ONLY SOURCE)
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        {/* Left Side: Setup & Terminal Output */}
        <div className="flex-1 flex flex-col gap-3 overflow-hidden">
          {/* Controls Box */}
          <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-4 grid grid-cols-3 gap-4">
            {/* Drive Selection */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase font-bold flex items-center gap-1">
                <HardDrive className="h-3.5 w-3.5 text-[#f27d26]" /> Chọn ổ đĩa lỗi
              </label>
              <select
                value={selectedDrive}
                onChange={(e) => setSelectedDrive(e.target.value)}
                disabled={isScanning}
                className="rounded bg-[#1a1c20] border border-[#333] py-1 px-2 text-xs text-slate-200 focus:outline-none focus:border-red-500 font-mono"
              >
                {mockDrives.map(drive => (
                  <option key={drive.id} value={drive.id}>
                    {drive.id} - {drive.size} ({drive.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Tool Selection */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase font-bold flex items-center gap-1">
                <Terminal className="h-3.5 w-3.5 text-[#f27d26]" /> Chọn phương pháp
              </label>
              <div className="grid grid-cols-3 rounded bg-[#111215] p-0.5 border border-[#333] text-[10px] font-mono text-center">
                {(['ddrescue', 'testdisk', 'photorec'] as const).map(tool => (
                  <button
                    key={tool}
                    onClick={() => setActiveTool(tool)}
                    disabled={isScanning}
                    className={`py-1 rounded uppercase tracking-wider transition ${
                      activeTool === tool ? 'bg-red-500/20 text-red-400 font-bold border border-red-500/30' : 'text-slate-400 hover:text-slate-200'
                    }`}
                    title={
                      tool === 'ddrescue' ? 'Phục hồi đĩa vật lý bị xước đầu đọc, bỏ qua bad sector' :
                      tool === 'testdisk' ? 'Tìm phân vùng bị mất, sửa Master Boot Record' :
                      'Khôi phục tệp thô bị xóa bằng chữ ký nhãn file'
                    }
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-end gap-2">
              {!isScanning ? (
                <button
                  onClick={startScan}
                  className="w-full bg-red-950/40 border border-red-500/40 hover:bg-red-900/60 text-red-400 py-1.5 rounded text-xs font-mono font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> BẮT ĐẦU QUÉT PHỤC HỒI
                </button>
              ) : (
                <button
                  onClick={stopScan}
                  className="w-full bg-red-500 hover:bg-red-600 text-[#0d0e11] py-1.5 rounded text-xs font-mono font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5 fill-current" /> DỪNG TIẾN TRÌNH
                </button>
              )}
            </div>
          </div>

          {/* Progress Counters bar */}
          <div className="grid grid-cols-4 gap-3 bg-[#0d0e11] border border-[#333] p-3 rounded-lg text-center">
            <div className="font-mono">
              <span className="block text-[10px] text-slate-500 uppercase font-bold">TIẾN ĐỘ QUÉT</span>
              <span className="text-sm font-bold text-slate-100">{scanProgress.toFixed(1)}%</span>
              <div className="w-full bg-[#1c1c1f] h-1.5 rounded overflow-hidden mt-1 max-w-24 mx-auto border border-[#222]">
                <div className="bg-red-500 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }} />
              </div>
            </div>
            <div className="font-mono">
              <span className="block text-[10px] text-slate-500 uppercase font-bold">CUNG TỪ HỎNG (BAD)</span>
              <span className={`text-sm font-bold ${badSectors > 0 ? 'text-red-400 animate-pulse' : 'text-slate-300'}`}>
                {badSectors} sectors
              </span>
            </div>
            <div className="font-mono">
              <span className="block text-[10px] text-slate-500 uppercase font-bold">DỮ LIỆU ĐÃ CỨU SANG CHÉP</span>
              <span className="text-sm font-bold text-emerald-400">
                {activeTool === 'ddrescue' ? `${(bytesRecovered / 1024 / 1024).toFixed(2)} MB` : 'N/A (Quét thô)'}
              </span>
            </div>
            <div className="font-mono">
              <span className="block text-[10px] text-slate-500 uppercase font-bold">THỜI GIAN PHẦN CỨNG 2010</span>
              <span className="text-sm font-bold text-amber-500">
                {isScanning ? 'MƯỢT MÀ (ZRAM ON)' : 'BẢO TRÌ TẬP TRUNG'}
              </span>
            </div>
          </div>

          {/* Terminal Logs Output */}
          <div className="flex-1 rounded-lg border border-[#333] bg-[#0d0e11] p-4 font-mono text-[11px] overflow-y-auto flex flex-col gap-1 custom-scrollbar">
            {terminalLogs.length === 0 ? (
              <div className="text-slate-500 italic text-center py-10">
                Hệ thống nhàn rỗi. Chọn một ổ đĩa cứu hộ và bấm 'Bắt đầu quét' để xem nhật ký cứu trợ sector dã chiến.
              </div>
            ) : (
              terminalLogs.map((log) => (
                <div
                  key={log.id}
                  className={`leading-relaxed select-text ${
                    log.type === 'success' ? 'text-emerald-400' :
                    log.type === 'warning' ? 'text-amber-500' :
                    log.type === 'error' ? 'text-red-400 font-bold' :
                    'text-slate-300'
                  }`}
                >
                  {log.message}
                </div>
              ))
            )}
            <div ref={terminalEndRef} />
          </div>
        </div>

        {/* Right Side: Recovered Files & File Content Preview */}
        <div className="w-80 flex flex-col gap-4">
          {/* Recovered files list */}
          <div className="rounded-lg border border-[#333] bg-[#0d0e11] p-4 flex-1 flex flex-col gap-3 overflow-hidden">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide font-mono flex items-center gap-1.5">
              <FolderOpen className="h-4 w-4 text-red-500" />
              TỆP PHỤC HỒI THÀNH CÔNG
            </h3>

            <div className="flex-1 overflow-y-auto divide-y divide-[#222] pr-1 custom-scrollbar">
              {recoveredFiles.length === 0 ? (
                <div className="text-[11px] text-slate-500 italic text-center py-20 font-mono leading-relaxed">
                  Chưa có tệp nào được khôi phục. Hãy chạy một tiến trình quét ổ đĩa đầy đủ.
                </div>
              ) : (
                recoveredFiles.map((file) => (
                  <button
                    key={file.id}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full text-left py-2.5 px-2 rounded hover:bg-[#1c1c1f] transition flex items-center gap-2.5 ${
                      selectedFile?.id === file.id ? 'bg-[#1c1c1f] border-l-2 border-red-500' : ''
                    }`}
                  >
                    <FileText className={`h-4 w-4 shrink-0 ${file.type === 'document' ? 'text-blue-400' : 'text-amber-400'}`} />
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-mono text-slate-200 truncate leading-tight">{file.name}</span>
                      <span className="block text-[10px] font-mono text-slate-400 mt-0.5">Dung lượng: {file.size} | Khôi phục: {file.recoveryPercentage}%</span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Content Viewer */}
          <div className="h-60 rounded-lg border border-[#333] bg-[#0d0e11] p-4 flex flex-col gap-2.5 overflow-hidden">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide font-mono flex items-center gap-1.5 border-b border-[#222] pb-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              XEM TRƯỚC NỘI DUNG TỆP
            </h3>

            {selectedFile ? (
              <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
                <span className="block text-[10px] font-mono text-amber-500 mb-1.5">FILE: {selectedFile.name}</span>
                <div className="bg-[#050506] border border-[#222] rounded p-2.5 text-[11px] font-mono text-slate-300 leading-relaxed whitespace-pre-wrap select-text h-40 overflow-y-auto custom-scrollbar">
                  {selectedFile.content}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-xs text-slate-500 italic text-center font-mono">
                Chọn một tập tin đã khôi phục ở danh sách phía trên để xem trước tài liệu cứu tế khẩn cấp.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
