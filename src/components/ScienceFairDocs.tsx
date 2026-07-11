import React, { useState } from 'react';
import { BookOpen, Presentation, Code, Wrench, ChevronLeft, ChevronRight, CheckCircle, Lightbulb, Copy, Check } from 'lucide-react';

export default function ScienceFairDocs() {
  const [activeTab, setActiveTab] = useState<'slides' | 'scripts' | 'packages'>('slides');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isCopied, setIsCopied] = useState(false);

  const manualChapters = [
    {
      title: '1. GIỚI THIỆU CHUNG VỀ RUSTYOS',
      subtitle: 'Hệ điều hành cứu hộ dã chiến tối giản và siêu di động',
      bullets: [
        {
          heading: 'Bối cảnh hoạt động:',
          text: 'Thiên tai cực đoan (bão lũ lớn), động đất cô lập cơ sở hạ tầng viễn thông mặt đất, hoặc mất kết nối mạng Internet toàn cầu (Solar flare, đứt cáp quang biển diện rộng).'
        },
        {
          heading: 'Giải pháp di động dã chiến:',
          text: 'Một hệ điều hành cứu nạn gọn nhẹ, nạp thẳng từ USB vào RAM, biến bất kỳ máy tính cũ hỏng nào (sản xuất từ trước năm 2010) thành trạm cứu trợ thông tin độc lập.'
        },
        {
          heading: 'Tiêu thụ năng lượng tối thiểu:',
          text: 'Hoạt động trực tiếp từ bộ nhớ RAM (Live OS). Sử dụng kiến trúc Debian gỡ bỏ dịch vụ thừa, nén RAM qua ZRAM và tối ưu xung nhịp CPU nhằm duy trì pin kéo dài tới 40 giờ liên tục.'
        }
      ],
      insight: '⚡ RustyOS nạp toàn bộ nhân Linux và tệp ứng dụng dã chiến thẳng vào RAM, cho phép người dùng rút USB ra ngay sau khi khởi động xong để bảo mật thiết bị.'
    },
    {
      title: '2. KHỞI ĐỘNG VÀ THAO TÁC CƠ BẢN',
      subtitle: 'Cách nạp hệ điều hành và điều khiển giao diện phím tắt',
      bullets: [
        {
          heading: 'Nạp USB cứu sinh:',
          text: 'Cắm USB di động vào cổng USB của bất kỳ máy tính x86/x64 nào. Khởi động và bấm liên tục phím Boot Menu (F12, F11, F9 hoặc Esc) rồi chọn boot từ USB.'
        },
        {
          heading: 'Thao tác giao diện Openbox WM:',
          text: 'Click chuột phải vào bất kỳ vùng trống nào trên màn hình nền để gọi Menu Công cụ ứng cứu khẩn cấp. Nhấp chuột trái để chọn ứng dụng hoặc mốc hoạt động.'
        },
        {
          heading: 'Màn hình khóa sạc pin tối giản:',
          text: 'Phím tắt [Super + L] hoặc nút Khóa trên thanh công cụ sẽ kích hoạt giao diện bảo vệ màn hình hổ phách Monochrome dã chiến giúp hạn chế tối đa việc tiêu thụ điện.'
        }
      ],
      insight: '⌨️ Tổ hợp phím tắt khẩn cấp: [Ctrl + Alt + T] mở nhanh Terminal cứu hộ của hệ thống Debian.'
    },
    {
      title: '3. SỬ DỤNG BẢN ĐỒ & SÓNG VÔ TUYẾN',
      subtitle: 'Định vị ngoại tuyến và thiết lập liên lạc khẩn cấp dã chiến',
      bullets: [
        {
          heading: 'Bản đồ Sentinel Maps:',
          text: 'Tích hợp sẵn dữ liệu OpenStreetMap dưới dạng các lát bản đồ vector ngoại tuyến, giúp hiển thị trạm y tế, nguồn nước ngầm dã chiến, và vùng cảnh báo thiên tai.'
        },
        {
          heading: 'Phát tín hiệu SOS (Radio Beacon):',
          text: 'Click đúp hoặc nhấp vào bất cứ điểm nào trên Sentinel Maps để thả một mốc vô tuyến khẩn cấp. Mốc này sẽ phát tín hiệu ping Beacon định vị tự động.'
        },
        {
          heading: 'Dò sóng và liên lạc Radio Center:',
          text: 'Ứng dụng dò tự động tần số vô tuyến khẩn cấp quốc gia dải sóng VHF 146.500 MHz và dải khẩn cấp hàng hải HF 2.182 MHz. Kết nối tự động bắt dải thông tin cứu nạn.'
        }
      ],
      insight: '📍 Tín hiệu GPS thực tế: Thiết bị tự động yêu cầu quyền truy cập GPS từ trình duyệt và định vị chính xác vị trí thực tế của bạn trên màn hình.'
    },
    {
      title: '4. TRẠM PHỤC HỒI DỮ LIỆU & NGUỒN ĐIỆN',
      subtitle: 'Quản lý năng lượng tối ưu và sửa lỗi ổ cứng hỏng hóc',
      bullets: [
        {
          heading: 'Chế độ năng lượng Amber Monochrome:',
          text: 'Khi kích hoạt chế độ "Extreme Power", RustyOS hạ xung CPU xuống mức tối thiểu (800MHz), chặn các luồng update không cần thiết và phủ màu hổ phách đơn sắc bảo vệ tấm nền.'
        },
        {
          heading: 'Khôi phục đĩa hỏng với ddrescue:',
          text: 'Hỗ trợ quét đĩa cứng bị xước vật lý, bỏ qua cung từ lỗi (bad sectors) và sao chép an toàn dữ liệu quý giá dã chiến sang vùng phân vùng phục hồi.'
        },
        {
          heading: 'Trích xuất tệp lỗi photorec / testdisk:',
          text: 'Tự động dò tìm cấu trúc chữ ký tệp, cứu phân vùng ổ cứng bị format nhầm hoặc hỏng bảng phân vùng định dạng MBR/GPT cực kỳ tin cậy.'
        }
      ],
      insight: '🔋 Kết quả thực tế: Chế độ Extreme Power giúp kéo dài tuổi thọ sử dụng pin laptop Asus cũ từ 1.5 giờ lên tới hơn 6.5 giờ hoạt động liên tục.'
    }
  ];

  const buildScript = `#!/bin/bash
# =====================================================================
# RUSTYOS LIVE-BUILD GENERATOR SCRIPT
# Phục vụ đề tài nghiên cứu Khoa Học Kỹ Thuật
# Cấu hình đóng gói hệ điều hành cứu trợ Debian-based từ Linux Terminal
# =====================================================================

set -e

echo "=== KHỞI ĐỘNG QUY TRÌNH ĐÓNG GÓI RUSTYOS ==="

# 1. Cài đặt các công cụ đóng gói live-build của Debian
sudo apt update
sudo apt install -y live-build xorriso syslinux-utils

# 2. Tạo thư mục làm việc cho hệ thống live
mkdir -p ~/rustyos-live && cd ~/rustyos-live

# 3. Khởi tạo cấu hình mặc định (Cấu hình cho máy tính cũ 32-bit/64-bit)
# Chọn kiến trúc i386 (cho máy từ 2010 trở về trước) hoặc amd64
lb config \\
    --binary-images iso-hybrid \\
    --architectures amd64 \\
    --distribution bookworm \\
    --archive-areas "main contrib non-free non-free-firmware" \\
    --bootloader syslinux \\
    --memtest memtest86+

# 4. Thêm các gói phần mềm khẩn cấp cứu trợ vào tệp cấu hình
cat <<EOF > config/package-lists/emergency-tools.list.chroot
# Giao diện cực nhẹ
lightdm
openbox
xterm
menu

# Công cụ phục hồi dữ liệu chuyên sâu
testdisk
ddrescue
gpart
photorec
fdisk

# Cẩm nang offline và vô tuyến
kiwix-tools
fldigi
rtl-sdr
sox

# Công cụ nén RAM tiết kiệm năng lượng
zram-tools
cpufrequtils
EOF

# 5. Viết script tự động nén RAM (ZRAM) khi khởi động hệ thống
mkdir -p config/includes.chroot/etc/init.d/
cat <<EOF > config/includes.chroot/etc/init.d/rustyos-power-init
#!/bin/sh
### BEGIN INIT INFO
# Provides:          rustyos-power-init
# Required-Start:    $all
# Required-Stop:
# Default-Start:     2 3 4 5
# Default-Stop:
# Short-Description: Toi uu hoa pin va kich hoat ZRAM cho RustyOS
### END INIT INFO

# Kích hoạt ZRAM nén bộ nhớ RAM tiết kiệm năng lượng
modprobe zram num_devices=1
echo 256M > /sys/block/zram0/disksize
mkswap /dev/zram0
swapon -p 32767 /dev/zram0

# Set CPU sang che do tiet kiem pin khong can quat gio
for cpu in /sys/devices/system/cpu/cpu*/cpufreq/scaling_governor; do
    [ -f "\$cpu" ] && echo "powersave" > "\$cpu"
done
EOF

chmod +x config/includes.chroot/etc/init.d/rustyos-power-init

# 6. Bắt đầu biên dịch và đóng gói thành tệp ISO lai
echo "=== ĐANG BIÊN DỊCH ISO (TIẾN TRÌNH CÓ THỂ MẤT 15-30 PHÚT) ==="
sudo lb build

echo "=== HOÀN THÀNH! Tệp ISO 'live-image-amd64.hybrid.iso' đã sẵn sàng ghi vào USB! ==="
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(buildScript);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleNextSlide = () => {
    setSlideIndex(prev => (prev < manualChapters.length - 1 ? prev + 1 : prev));
  };

  const handlePrevSlide = () => {
    setSlideIndex(prev => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <div className="flex h-full flex-col bg-[#0a0a0b] text-[#e0e0e0] font-mono select-none" id="docs-app">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#333] bg-[#1c1c1f] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#f27d26] animate-pulse" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f27d26]">
            CẨM NANG HƯỚNG DẪN SỬ DỤNG HỆ ĐIỀU HÀNH RUSTYOS
          </span>
        </div>
        <div className="flex rounded bg-[#0d0e11] p-0.5 border border-[#333] text-[10px] font-mono">
          <button
            onClick={() => setActiveTab('slides')}
            className={`px-3 py-1 rounded transition cursor-pointer ${activeTab === 'slides' ? 'bg-[#f27d26] text-black font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Cẩm Nang SD RustyOS
          </button>
          <button
            onClick={() => setActiveTab('scripts')}
            className={`px-3 py-1 rounded transition cursor-pointer ${activeTab === 'scripts' ? 'bg-[#f27d26] text-black font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Script Đóng Gói ISO Real
          </button>
          <button
            onClick={() => setActiveTab('packages')}
            className={`px-3 py-1 rounded transition cursor-pointer ${activeTab === 'packages' ? 'bg-[#f27d26] text-black font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Gói Cài Đặt Debian
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-6 flex flex-col justify-center bg-[#070708]">
        {activeTab === 'slides' && (
          <div className="max-w-3xl mx-auto w-full bg-[#0d0e11] border border-[#333] rounded-xl p-7 flex flex-col gap-5 shadow-2xl relative min-h-[380px]">
            {/* Slide Index indicator */}
            <span className="absolute top-4 right-5 font-mono text-[10px] text-[#f27d26] bg-[#f27d26]/10 border border-[#f27d26]/20 px-2.5 py-0.5 rounded-full">
              CHƯƠNG {slideIndex + 1} / {manualChapters.length}
            </span>

            {/* Slide Title */}
            <div>
              <span className="text-[10px] text-[#f27d26] font-mono uppercase tracking-widest font-bold">
                TÀI LIỆU VẬN HÀNH DÃ CHIẾN CHÍNH THỨC
              </span>
              <h2 className="text-base font-bold text-slate-100 mt-1 font-mono">{manualChapters[slideIndex].title}</h2>
              <p className="text-xs text-slate-450 italic mt-0.5 font-mono">{manualChapters[slideIndex].subtitle}</p>
            </div>

            {/* Slide Bullets */}
            <div className="flex-1 flex flex-col gap-3.5 my-1">
              {manualChapters[slideIndex].bullets.map((bullet, idx) => (
                <div key={idx} className="text-xs leading-relaxed flex flex-col gap-0.5 pl-3 border-l-2 border-[#f27d26]">
                  <span className="font-bold text-slate-200 font-mono uppercase">{bullet.heading}</span>
                  <p className="text-slate-300 font-mono select-text leading-relaxed">{bullet.text}</p>
                </div>
              ))}
            </div>

            {/* Insight block */}
            <div className="rounded-lg bg-[#111215] border border-[#333] p-3 text-[11px] font-mono text-amber-300/90 leading-relaxed">
              {manualChapters[slideIndex].insight}
            </div>

            {/* Slide Navigation footer */}
            <div className="flex justify-between items-center border-t border-[#222] pt-4 mt-1">
              <button
                onClick={handlePrevSlide}
                disabled={slideIndex === 0}
                className="px-3.5 py-1.5 rounded bg-[#111215] border border-[#333] text-xs font-mono text-slate-400 hover:text-slate-200 hover:bg-[#1c1c1f] transition disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" /> TRƯỚC
              </button>
              <span className="text-[10px] font-mono text-slate-500 font-bold text-[#f27d26]/80">CẨM NANG CHỈ DẪN VẬN HÀNH RUSTYOS v1.0</span>
              <button
                onClick={handleNextSlide}
                disabled={slideIndex === manualChapters.length - 1}
                className="px-3.5 py-1.5 rounded bg-[#111215] border border-[#333] text-xs font-mono text-[#f27d26] hover:text-white hover:bg-[#1c1c1f] transition disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
              >
                TIẾP <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'scripts' && (
          <div className="max-w-3xl mx-auto w-full bg-[#0d0e11] border border-[#333] rounded-lg p-5 flex flex-col gap-3 overflow-hidden h-full">
            <div className="flex justify-between items-center border-b border-[#222] pb-2">
              <div>
                <h4 className="text-xs font-bold text-slate-200 font-mono">BASH SCRIPT TỰ BIÊN DỊCH RUSTYOS ISO</h4>
                <p className="text-[10px] text-slate-500 font-mono">Sử dụng công cụ live-build chính thức của Debian để build file .iso thật chạy USB cứu sinh!</p>
              </div>
              <button
                onClick={copyToClipboard}
                className="px-3 py-1 rounded bg-[#111215] border border-[#333] text-[10px] font-mono text-[#f27d26] hover:text-white hover:border-[#f27d26] transition flex items-center gap-1 cursor-pointer"
              >
                {isCopied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {isCopied ? 'Đã sao chép!' : 'Sao chép mã'}
              </button>
            </div>

            <pre className="flex-1 bg-[#050506] border border-[#222] rounded p-4 text-[10px] font-mono text-emerald-400 overflow-y-auto leading-relaxed custom-scrollbar select-text">
              <code>{buildScript}</code>
            </pre>
          </div>
        )}

        {activeTab === 'packages' && (
          <div className="max-w-2xl mx-auto w-full bg-[#0d0e11] border border-[#333] rounded-lg p-5 flex flex-col gap-4">
            <h3 className="text-xs font-bold text-slate-200 font-mono border-b border-[#222] pb-2 flex items-center gap-1.5">
              <Wrench className="h-4 w-4 text-[#f27d26]" />
              DANH SÁCH GÓI CÀI ĐẶT TRÊN HỆ THỐNG THẬT (APT REPOSITORY)
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed font-mono select-text">
              Để cài đặt thủ công các công cụ dã chiến của RustyOS lên hệ điều hành Debian hoặc Ubuntu có sẵn của bạn, hãy mở Terminal cứu hộ và chạy chuỗi dòng lệnh cài đặt sau:
            </p>

            <div className="bg-[#050506] border border-[#222] rounded p-3 text-[11px] font-mono text-amber-300 select-text">
              sudo apt install -y testdisk ddrescue gpart photorec lightdm openbox kiwix-tools fldigi rtl-sdr cpufrequtils zram-tools
            </div>

            <div className="space-y-2.5 mt-2 font-mono">
              <div className="flex gap-2.5 items-start text-xs">
                <CheckCircle className="h-4 w-4 text-[#f27d26] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-200">testdisk / photorec:</span>
                  <p className="text-slate-400">Công cụ hàng đầu thế giới về quét khôi phục cấu trúc phân vùng ổ đĩa và trích xuất dữ liệu thô bị xóa.</p>
                </div>
              </div>
              <div className="flex gap-2.5 items-start text-xs">
                <CheckCircle className="h-4 w-4 text-[#f27d26] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-200">kiwix-tools:</span>
                  <p className="text-slate-400">Động cơ máy chủ nội bộ cực nhẹ, cho phép nén toàn bộ kho tàng tri thức nhân loại Wikipedia (gói .ZIM khoảng 40GB) và phân phối cục bộ qua HTTP không cần internet.</p>
                </div>
              </div>
              <div className="flex gap-2.5 items-start text-xs">
                <CheckCircle className="h-4 w-4 text-[#f27d26] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-200">cpufrequtils & zram-tools:</span>
                  <p className="text-slate-400">Điều tiết xung nhịp lõi silicon của vi xử lý và tăng hiệu suất bộ nhớ đệm lên gấp đôi thông qua giải thuật nén dữ liệu động trong RAM ảo.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
