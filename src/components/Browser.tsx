import React, { useState, useMemo } from 'react';
import { 
  Globe, ArrowLeft, ArrowRight, RotateCw, ShieldCheck, 
  BookOpen, Activity, FileText, Search, Layout, Cpu, 
  Download, CheckCircle, Flame, Radio, Wrench, Shield, Compass, ChevronRight
} from 'lucide-react';

type BrowserMode = 'epiphany' | 'links2';

interface WebPage {
  title: string;
  url: string;
  epiphanyContent: React.ReactNode;
  links2Content?: React.ReactNode;
}

interface KiwixArticle {
  id: string;
  title: string;
  category: 'Y tế & Sơ cứu' | 'Kỹ năng sinh tồn' | 'Vô tuyến & Viễn thông' | 'Kỹ thuật & Điện tử' | 'Nông nghiệp tự cung' | 'Thực phẩm & Trữ đông';
  zimFile: string;
  content: string;
  tags: string[];
  iconName: 'Activity' | 'Flame' | 'Radio' | 'Wrench' | 'Compass' | 'FileText';
}

const KIWIX_ARTICLES: KiwixArticle[] = [
  {
    id: 'cpr',
    title: 'Hồi sức tim phổi (CPR) dã chiến khẩn cấp',
    category: 'Y tế & Sơ cứu',
    zimFile: 'wikipedia_vi_medicine.zim',
    iconName: 'Activity',
    tags: ['so cuu', 'y te', 'cpr', 'ngung tim', 'cuu nguoi', 'ep tim', 'thoi ngat'],
    content: `CẨM NANG Y TẾ CẤP CỨU - HỒI SỨC TIM PHỔI (CPR) TRONG ĐIỀU KIỆN DÃ CHIẾN
========================================================================

Hồi sức tim phổi (CPR - Cardiopulmonary Resuscitation) là kỹ thuật cứu sống khẩn cấp khi nạn nhân bị ngừng tim, ngừng tuần hoàn đột ngột do điện giật, đuối nước, đau tim, hoặc chấn thương nặng.

Quy trình chuẩn CAB (C - Compression, A - Airway, B - Breathing):

1. KHẢO SÁT HIỆN TRƯỜNG & PHẢN ỨNG (C - Compression)
 - Đảm bảo hiện trường an toàn cho cả bạn và nạn nhân.
 - Vỗ mạnh vào hai vai nạn nhân và hỏi lớn: "Anh/Chị có nghe thấy tôi không?"
 - Kiểm tra nhịp thở trong tối đa 10 giây. Nếu không thở hoặc chỉ thở ngáp, hãy bắt đầu CPR ngay.

2. ÉP TIM NGOÀI LỒNG NGỰC KHẨN CẤP
 - Đặt nạn nhân nằm ngửa trên bề mặt cứng, phẳng.
 - Đặt gót bàn tay thuận lên chính giữa nửa dưới xương ức nạn nhân. Đặt bàn tay kia lên trên, đan các ngón tay lại.
 - Giữ thẳng cánh tay vuông góc với lồng ngực nạn nhân.
 - Ép sâu từ 5cm đến tối đa 6cm.
 - Tần số ép tim: 100 đến 120 lần/phút (theo nhịp bài hát "Stayin' Alive").
 - Cho phép lồng ngực nở lên hoàn toàn sau mỗi lần ép, tránh đè tay liên tục.

3. KHAI THÔNG ĐƯỜNG THỞ (A - Airway)
 - Ngửa đầu, nâng cằm nạn nhân để khai thông đường thở dốc đứng.
 - Loại bỏ dị vật, đờm dãi trong miệng (nếu có).

4. THỔI NGẠT HÀ CHÚ Ý (B - Breathing)
 - Kẹp chặt mũi nạn nhân, áp miệng bạn hoàn toàn quanh miệng họ.
 - Thổi hơi vào trong vòng 1 giây, quan sát thấy ngực nạn nhân nở lên.
 - Thực hiện 2 hơi thổi ngạt sau mỗi 30 lần ép tim (Tỷ lệ 30:2).

CHÚ Ý QUAN TRỌNG:
 - Tiếp tục thực hiện liên tục cho đến khi nhân viên y tế đến hỗ trợ hoặc nạn nhân có dấu hiệu thở lại bình thường.
 - Không ngắt quãng chu kỳ quá 10 giây để đảm bảo lưu lượng máu nuôi não.`
  },
  {
    id: 'blood',
    title: 'Cầm máu vết thương hở phun thành tia (Tổn thương Động mạch)',
    category: 'Y tế & Sơ cứu',
    zimFile: 'wikipedia_vi_medicine.zim',
    iconName: 'Activity',
    tags: ['so cuu', 'y te', 'cam mau', 'chay mau', 'dong mach', 'bang bo', 'garo'],
    content: `HƯỚNG DẪN KỸ THUẬT CẦM MÁU ĐỘNG MẠCH CHỦ VÀ VẾT THƯƠNG SÂU DÃ CHIẾN
========================================================================

Vết thương động mạch là cực kỳ nguy hiểm, máu có màu đỏ tươi phun ra thành tia theo nhịp đập tim. Nạn nhân có thể tử vong do mất máu cấp tính chỉ trong vòng 3-5 phút nếu không được xử trí cầm máu tại chỗ ngay lập tức.

CÁC BƯỚC THỰC HIỆN KHẨN CẤP:

1. ĐÈ ÉP TRỰC TIẾP LÊN VẾT THƯƠNG
 - Dùng gạc sạch (hoặc quần áo sạch nếu ở điều kiện khẩn cấp) đè chặt trực tiếp lên vết thương hở.
 - Dùng toàn bộ trọng lượng cơ thể ép sâu xuống vết thương để chặn dòng máu thoát ra. Giữ liên tục trong ít nhất 5-10 phút không buông tay để kiểm tra.

2. NÂNG CAO VÙNG TỔN THƯƠNG
 - Nếu vết thương ở tay hoặc chân, hãy nâng cao chi đó cao hơn mức tim của nạn nhân để giảm áp lực dòng chảy máu cục bộ.

3. BĂNG ÉP CHẶT
 - Dùng cuộn băng chun co giãn cuốn chặt quanh vùng vết thương đã được đắp gạc dày.
 - Cuốn vừa đủ chặt để chặn dòng chảy máu nhưng tránh quá chặt đến mức làm tím tái các đầu ngón tay, ngón chân.

4. ĐẶT GARO TRONG TRƯỜNG HỢP NẶNG (CHỈ ÁP DỤNG CHO CHI)
 - Nếu băng ép không hiệu quả hoặc chi bị dập nát, đứt lìa:
 - Sử dụng dây vải bản rộng, dây thừng dẹp hoặc garo chuyên dụng.
 - Buộc chặt cách vết thương khoảng 5cm về phía tim.
 - Thắt nút thật chặt cho đến khi máu ngừng phun.
 - Ghi chú rõ thời gian đặt garo (giờ và phút) dán trực tiếp lên trán nạn nhân.
 - Nới garo mỗi 15-20 phút một lần, mỗi lần nới không quá 1 phút rồi thắt lại để bảo dưỡng chi dã chiến.`
  },
  {
    id: 'triage',
    title: 'Phân loại chấn thương thảm họa dã chiến (Hệ thống START Triage)',
    category: 'Y tế & Sơ cứu',
    zimFile: 'wikipedia_vi_medicine.zim',
    iconName: 'Activity',
    tags: ['so cuu', 'y te', 'phan loai', 'triage', 'start', 'tai nan', 'tham hoa'],
    content: `QUY TRÌNH PHÂN LOẠI THƯƠNG VONG TRONG THẢM HỌA DIỆN RỘNG (START TRIAGE)
========================================================================

Khi số lượng nạn nhân vượt quá năng lực đáp ứng y tế cục bộ, hệ thống START (Simple Triage and Rapid Treatment) được kích hoạt để phân bổ nguồn lực cấp cứu tối ưu nhất.

Hệ thống phân cấp 4 nhóm màu sắc tiêu chuẩn:

1. NHÓM ĐỎ (Khẩn cấp - Immediate): Đe dọa mạng sống trực tiếp nhưng có thể cứu được nếu can thiệp lập tức.
 - Thở: Tần số thở > 30 lần/phút hoặc < 10 lần/phút.
 - Tuần hoàn: Mạch quay không bắt được, hoặc thời gian đầy mao mạch > 2 giây.
 - Ý thức: Không thực hiện được các lệnh đơn giản (mất nhận thức).

2. NHÓM VÀNG (Trì hoãn - Delayed): Tổn thương nghiêm trọng nhưng có thể chờ đợi tối đa 1-2 giờ mà không nguy hiểm tính mạng.
 - Nạn nhân không di chuyển được nhưng nhịp thở ổn định (10-30 lần/phút).
 - Mạch quay rõ ràng, tỉnh táo, thực hiện được các mệnh lệnh đơn giản.

3. NHÓM XANH LÁ (Tổn thương nhẹ - Minor): Những "thương binh đi lại được".
 - Có thể tự di chuyển theo hướng dẫn của đội cứu hộ đến trạm tập trung dã chiến.

4. NHÓM ĐEN (Tử vong / Tiên lượng tử vong - Expectant): Đã chết hoặc bị tổn thương quá nặng không thể cứu sống trong điều kiện hạn chế.
 - Không thở dù đã ngửa đầu, khai thông đường thở.`
  },
  {
    id: 'water',
    title: 'Lọc nước cát sỏi 5 tầng dã chiến cứu sinh',
    category: 'Kỹ năng sinh tồn',
    zimFile: 'wikihow_vi_survival.zim',
    iconName: 'Flame',
    tags: ['sinh ton', 'loc nuoc', 'nuoc sach', 'lam sach', 'cat soi', 'than hoat tinh'],
    content: `HƯỚNG DẪN CHẾ TẠO BỘ LỌC NƯỚC SINH TỒN 5 TẦNG TỪ CHẤT LIỆU TỰ NHIÊN
========================================================================

Trong tình huống khẩn cấp mất nguồn nước máy, tuyệt đối không uống nước sông hồ trực tiếp do chứa ký sinh trùng và vi khuẩn nguy hiểm gây kiết lỵ, tiêu chảy mất nước dẫn đến tử vong.

Quy trình dựng bộ lọc lọc cơ học dã chiến bằng vỏ chai nhựa hoặc ống tre:

CÁC LỚP LỌC TỪ TRÊN XUỐNG DƯỚI (Tổng cộng 5 tầng):

[ NƯỚC BẨN ĐỔ VÀO ]
 ---------------------------------------
 TẦNG 1: SỎI CUỘI LỚN (Độ dày ~5cm)
 - Công dụng: Giữ lại cành cây, lá khô, rác thô lớn.
 ---------------------------------------
 TẦNG 2: SỎI NHỎ HOẶC ĐÁ DĂM (Độ dày ~5cm)
 - Công dụng: Lọc các chất rắn lơ lửng nhỏ hơn như bùn đất lớn.
 ---------------------------------------
 TẦNG 3: CÁT SẠCH (Độ dày ~10cm)
 - Công dụng: Lọc các hạt bụi cát mịn, phù sa lơ lửng nhỏ khó lắng.
 ---------------------------------------
 TẦNG 4: THAN HOẠT TÍNH / THAN CỦI ĐẬP VỤN (Độ dày ~10cm)
 - Công dụng: Tầng quan trọng nhất! Than củi hấp thụ hóa chất độc hại, kim loại nặng, khử mùi hôi tanh và hấp phụ phần lớn độc tố hữu cơ.
 ---------------------------------------
 TẦNG 5: BÔNG Y TẾ HOẶC VẢI SẠCH GẤP NHIỀU LỚP (Độ dày ~3cm)
 - Công dụng: Chặn than củi mịn lọt xuống dưới, cho ra dòng nước trong.
 ---------------------------------------
[ NƯỚC TRONG THU ĐƯỢC ]

CHÚ Ý ĐẶC BIỆT:
 - Nước sau khi lọc cơ học tuy trong suốt nhưng vẫn có khả năng chứa vi khuẩn siêu nhỏ.
 - BẮT BUỘC phải đun sôi nước tối thiểu trong 1 phút trước khi uống, hoặc sử dụng phương pháp SODIS (phơi nắng hấp thụ tia UV) trong 6 giờ.`
  },
  {
    id: 'sodis',
    title: 'Khử trùng nước bằng tia cực tím mặt trời (SODIS)',
    category: 'Kỹ năng sinh tồn',
    zimFile: 'wikihow_vi_survival.zim',
    iconName: 'Flame',
    tags: ['sinh ton', 'khu trung', 'sodis', 'anh nang', 'loc nuoc', 'tia cuat tim', 'uv'],
    content: `PHƯƠNG PHÁP SODIS - KHỬ TRÙNG NƯỚC KHÔNG CẦN NHIÊN LIỆU ĐUN SÔI
========================================================================

SODIS (Solar Water Disinfection) là phương pháp được Tổ chức Y tế Thế giới (WHO) khuyến nghị nhằm tiêu diệt vi khuẩn, virus và ký sinh trùng gây bệnh trong nước bằng cách sử dụng tia cực tím (UVA) từ ánh sáng mặt trời và nhiệt độ.

CÁCH THỰC HIỆN CỰC KỲ ĐƠN GIẢN:

1. CHỌN CHAI ĐỰNG PHÙ HỢP
 - Sử dụng chai nhựa PET trong suốt (loại chai nước suối thông thường).
 - KHÔNG dùng chai thủy tinh (vì thủy tinh cản tia cực tím UVA). KHÔNG dùng chai nhựa đã bị trầy xước nặng hoặc ngả màu đục.

2. ĐỔ NƯỚC VÀO CHAI
 - Lọc nước qua vải sạch trước để loại bỏ cặn bẩn thô (độ đục của nước càng thấp, hiệu quả diệt khuẩn càng cao).
 - Đổ đầy khoảng 3/4 chai, lắc mạnh 20 giây để tăng lượng oxy hòa tan trong nước (giúp gia tăng phản ứng quang hóa tiêu diệt vi khuẩn), sau đó đổ đầy hoàn toàn và vặn chặt nắp.

3. PHƠI CHAI DƯỚI NẮNG
 - Đặt chai nằm ngang trên bề mặt có tính phản xạ nhiệt hoặc hấp thụ nhiệt tốt (ví dụ: tấm tôn, mái tôn, hoặc bề mặt đá tối màu).
 - THỜI GIAN: Phơi ít nhất 6 GIỜ dưới trời nắng to liên tục. Nếu trời nhiều mây, phải phơi liên tục trong 2 NGÀY (48 giờ).
 - Nếu trời mưa liên tục, phương pháp này KHÔNG khả dụng (phải chuyển sang đun sôi).`
  },
  {
    id: 'shelter',
    title: 'Cách dựng lều trú ẩn dã chiến chống bão',
    category: 'Kỹ năng sinh tồn',
    zimFile: 'wikihow_vi_survival.zim',
    iconName: 'Compass',
    tags: ['sinh ton', 'dung leu', 'tru an', 'chong bao', 'nhieu lua', 'che chan'],
    content: `HƯỚNG DẪN DỰNG LỀU CHỮ A DÃ CHIẾN TỪ TẤM BẠT VÀ DÂY THỪNG SINH TỒN
========================================================================

Nơi trú ẩn bảo vệ bạn khỏi các hiện tượng thời tiết nguy hiểm như mất nhiệt do mưa lạnh, bão gió lớn hoặc nắng gắt sa mạc.

CÁC BƯỚC DỰNG LỀU CHỮ A CHỐNG BÃO CHẮC CHẮN:

1. CHỌN ĐỊA ĐIỂM
 - Chọn vùng đất bằng phẳng, cao ráo, thoát nước tốt khi trời mưa lớn.
 - TRÁNH dựng lều dưới gốc cây khô lớn (nguy cơ gãy cành đè), lòng suối cạn (nguy cơ lũ quét đột ngột), hoặc dưới chân vách đá dốc (nguy cơ sạt lở đất).

2. CĂNG DÂY TRỤC LÕI (Ridgeline)
 - Tìm hai thân cây chắc khỏe cách nhau khoảng 3.5 - 4.5 mét.
 - Căng một sợi dây thừng chịu lực lớn cao ngang ngực giữa hai thân cây, thắt nút thòng lọng chắc chắn.

3. ĐẶT BẠT & ĐỊNH VỊ GÓC
 - Phủ tấm bạt bạt che mưa qua sợi dây trục vừa căng sao cho hai nửa bạt cân bằng nhau về hai bên.
 - Kéo căng 4 góc bạt hướng xuống đất tạo thành hình chữ A vững chãi.
 - Đóng 4 cọc gỗ chắc xuống đất theo góc nghiêng 45 độ hướng ra ngoài lều để khóa chặt 4 góc bạt bằng nút dây thắt nút dã ngoại co giãn.

4. CHỐNG GIÓ BÃO BẰNG RÃNH THOÁT NƯỚC
 - Đào một rãnh nhỏ sâu khoảng 10cm bao quanh lều chữ A sát chân bạt để thu nước mưa chảy từ bạt xuống và dẫn nước thoát ra xa khu vực nằm nghỉ.`
  },
  {
    id: 'antenna',
    title: 'Chế tạo ăng-ten AM/FM dã chiến từ dây đồng cứu nạn',
    category: 'Vô tuyến & Viễn thông',
    zimFile: 'wikipedia_vi_radio.zim',
    iconName: 'Radio',
    tags: ['vo tuyen', 'ang ten', 'am', 'fm', 'phat thanh', 'tin hieu', 'song vo tuyen'],
    content: `CHẾ TẠO ĂNG-TEN CHỮ T (T-ANTENNA) THU SÓNG CỨU NẠN AM/FM TẦN SỐ VHF/UHF
========================================================================

Khi sóng điện thoại tê liệt hoàn toàn, máy thu vô tuyến (radio) là cách duy nhất nhận bản tin chỉ huy khẩn cấp từ quân khu. Nếu ăng-ten cần của máy bị gãy hỏng, bạn có thể tự chế tạo ăng-ten có độ nhạy cực cao từ dây đồng thô sơ.

MÔ HÌNH ĂNG-TEN CHỮ T ĐỒNG TRỤC DÃ CHIẾN:

              [ Dây Đồng Ngang ]  L = 1.5 Mét (Dành cho sóng FM 100MHz)
        =======================================
                        |
                        |  [ Dây Dẫn Xuống ] L = 1.2 Mét
                        |
                  [ Máy Thu Vô Tuyến ]

CÁC BƯỚC CHẾ TẠO CHI TIẾT:

1. CHUẨN BỊ VẬT LIỆU
 - 3 mét dây đồng có vỏ bọc cách điện (có thể lấy từ dây cáp điện hỏng hoặc dây mạng LAN cũ).
 - Dao rọc giấy để tuốt vỏ, băng dính điện hoặc dây buộc nhựa.

2. CẮT VÀ TUỐT DÂY ĐỒNG
 - Cắt một đoạn dây dài 1.5 mét làm thanh ngang (T-bar). Tuốt sạch vỏ nhựa ở điểm chính giữa thanh ngang khoảng 2cm.
 - Cắt đoạn dây thứ hai dài 1.2 mét làm dây dẫn xuống (Downlead). Tuốt sạch vỏ nhựa ở cả hai đầu của sợi dây này.

3. KẾT NỐI KHỚP NỐI CHỮ T
 - Buộc chặt đầu tuốt vỏ của dây dẫn xuống vào điểm chính giữa của thanh ngang đồng đã tuốt vỏ trước đó. Quấn chặt tay và quấn kín bằng băng dính điện để bảo vệ mối nối khỏi rỉ sét ngoài trời.

4. CĂNG ĂNG-TEN & KẾT NỐI RADIO
 - Treo thanh ngang lên cao (trên cành cây hoặc ban công) hướng vuông góc với hướng trạm phát sóng dã chiến.
 - Đầu còn lại của dây dẫn xuống nối trực tiếp vào cọc ăng-ten thu trên Radio hoặc quấn 5-7 vòng quanh ăng-ten gãy cũ.`
  },
  {
    id: 'morse',
    title: 'Sử dụng Mã Morse và tín hiệu SOS khẩn cấp bằng ánh sáng/âm thanh',
    category: 'Vô tuyến & Viễn thông',
    zimFile: 'wikihow_vi_survival.zim',
    iconName: 'Radio',
    tags: ['vo tuyen', 'morse', 'sos', 'tin hieu', 'anh sang', 'coi', 'cuu ho'],
    content: `BẢNG MÃ MORSE KHẨN CẤP VÀ PHƯƠNG PHÁP PHÁT TÍN HIỆU SOS ĐỂ TRỰC THĂNG PHÁT HIỆN
========================================================================

Trong tình thế cô lập hoàn toàn trên núi cao hoặc vùng ngập lụt, việc phát tín hiệu cứu nạn đúng quy chuẩn giúp máy bay trực thăng và đội tuần tra dễ dàng định vị vị trí của bạn từ khoảng cách xa hàng km.

TÍN HIỆU SOS QUY CHUẨN QUỐC TẾ:
 - SOS viết bằng mã Morse:  • • •   — — —   • • •   (3 Ngắn - 3 Dài - 3 Ngắn)

CÁCH PHÁT TÍN HIỆU:

1. SỬ DỤNG ÁNH SÁNG (Đèn pin, Gương phản chiếu, Lửa dã ngoại)
 - Nháy đèn pin 3 lần thật nhanh (mỗi lần ~0.5 giây).
 - Nháy tiếp 3 lần thật chậm (mỗi lần giữ sáng ~2 giây).
 - Nháy tiếp 3 lần thật nhanh (mỗi lần ~0.5 giây).
 - Ngưng 5 giây và lặp lại chu kỳ liên tục.

2. SỬ DỤNG ÂM THANH (Còi sinh tồn, gõ thanh sắt, nổ súng hơi)
 - Thổi còi 3 tiếng ngắn - 3 tiếng dài - 3 tiếng ngắn. Giữ nhịp độ rõ ràng để tránh nhầm lẫn với tiếng động rừng rú hoặc tiếng gió rú tự nhiên.

BẢNG CHỮ CÁI MORSE KHẨN CẤP THÔNG DỤNG:
 A:  • —          B:  — • • •       C:  — • — •
 D:  — • •        E:  •             H:  • • • •
 I:  • •          M:  — —           N:  — •
 O:  — — —        S:  • • •         T:  —
 U:  • • —        V:  • • • —       W:  — — •`
  },
  {
    id: 'wind',
    title: 'Chế tạo tua-bin gió mini phát điện từ quạt cũ hỏng',
    category: 'Kỹ thuật & Điện tử',
    zimFile: 'wikipedia_vi_engineering.zim',
    iconName: 'Wrench',
    tags: ['ky thuat', 'dien tu', 'tua bin', 'phat dien', 'gio', 'sac dien thoai', 'zram'],
    content: `HƯỚNG DẪN CHẾ TẠO MÁY PHÁT ĐIỆN GIÓ MINI ĐỂ SẠC BỘ ĐÀM VÀ AC-QUY CỨU NẠN
========================================================================

Khi lưới điện quốc gia sụp đổ, bạn có thể tự chế tạo một tua-bin gió phát điện một chiều từ motor quạt dàn lạnh điều hòa cũ, quạt thông gió công nghiệp hoặc motor máy giặt bỏ hoang.

CƠ CHẾ HOẠT ĐỘNG:
 Sử dụng motor dòng điện một chiều (DC Motor có nam châm vĩnh cửu) hoạt động như một máy phát điện khi cánh quạt quay dưới áp lực gió.

CÁC BƯỚC CHẾ TẠO CHI TIẾT:

1. LỰA CHỌN MOTOR PHÙ HỢP
 - Tìm motor DC có điện áp định mức cao (ví dụ: Motor 12V-24V từ thiết bị điện tử hỏng). Motor máy in cũ cũng hoạt động rất tốt để sạc điện thoại.
 - Tránh dùng các motor quạt AC thông thường vì chúng không có nam châm vĩnh cửu tự kích từ dã chiến.

2. THIẾT KẾ CÁNH QUẠT (Rotor blades)
 - Có thể cắt cánh quạt từ một đoạn ống nhựa PVC đường kính 150mm. Cắt xiên chéo thành 3 cánh có dạng khí động học để đón gió nhẹ tốt nhất.
 - Gắn cánh quạt vào trục của motor bằng keo epoxy hoặc ốc siết thép chắc chắn.

3. MẠCH CHỈNH LƯU CẦU & ĐI-ỐT CHẶN (Rectifier & Blocking Diode)
 - Do hướng gió đổi liên tục, motor có thể đảo chiều quay làm đảo ngược cực tính âm dương khiến hỏng thiết bị hoặc xả ngược ac-quy.
 - Gắn một đi-ốt (Diode) 1N4007 nối tiếp ở cực dương (+) của dây dẫn ra để ngăn dòng điện chạy ngược từ ac-quy về motor quạt khi trời lặng gió.`
  },
  {
    id: 'generator',
    title: 'Sửa chữa và bảo trì máy phát điện chạy xăng dã chiến',
    category: 'Kỹ thuật & Điện tử',
    zimFile: 'wikipedia_vi_engineering.zim',
    iconName: 'Wrench',
    tags: ['ky thuat', 'dien tu', 'may phat dien', 'sua chua', 'bugi', 'xang', 'bao duong'],
    content: `CẨM NANG KHẮC PHỤC SỰ CỐ MÁY PHÁT ĐIỆN MINI KHÔNG NỔ KHI CỨU HỘ
========================================================================

Máy phát điện dự phòng lâu ngày không chạy thường xuất hiện tình trạng khó nổ hoặc không nổ. Dưới đây là 3 nguyên nhân phổ biến nhất và cách sửa chữa trực tiếp tại hiện trường.

1. KIỂM TRA HỆ THỐNG NHIÊN LIỆU (XĂNG/DẦU CŨ)
 - Xăng để trong bình quá 3 tháng bị biến tính, đóng cặn làm nghẹt kim phun bộ chế hòa khí (Carburetor).
 - Cách xử lý: Khóa van xăng, tháo ốc xả đáy bình xăng con để xả bỏ hoàn toàn lượng xăng cũ ứ đọng. Tháo kim phun rửa sạch bằng xăng mới dã chiến.

2. LÀM SẠCH BUGI ĐÁNH LỬA (Spark Plug)
 - Bugi bị bám muội than đen hoặc bị ướt do ngập xăng khiến không thể tạo ra tia lửa điện kích nổ.
 - Cách xử lý: Tháo tẩu bugi, dùng tuýp tháo bugi ra ngoài. Dùng bàn chải sắt hoặc giấy ráp đánh sạch muội than bám ở cực đánh lửa. Lau khô hẳn đầu bugi rồi lắp lại.

3. KIỂM TRA LƯỢNG DẦU NHỚT BẢO VỆ CỦA ĐỘNG CƠ (Low Oil Sensor)
 - Hầu hết máy phát điện hiện đại có cảm biến dầu. Nếu mức dầu bôi trơn quá thấp, máy sẽ ngắt mạch đánh lửa để bảo vệ lốc máy không bị bó kẹt.
 - Cách xử lý: Rút que thăm nhớt, bổ sung dầu nhớt chuyên dụng (loại 10W-30 hoặc 20W-50) đến vạch Max quy định trước khi giật nổ lại.`
  },
  {
    id: 'biofertilizer',
    title: 'Kỹ thuật ủ phân hữu cơ vi sinh tự cấp nông nghiệp cứu trợ',
    category: 'Nông nghiệp tự cung',
    zimFile: 'wikipedia_vi_agriculture.zim',
    iconName: 'Compass',
    tags: ['nong nghiep', 'u phan', 'huu co', 'vi sinh', 'trong trot', 'dat dai', 'phan bon'],
    content: `QUY TRÌNH Ủ PHÂN COMPOST TRONG ĐIỀU KIỆN THIẾU THUỐC TRỪ SÂU HÓA HỌC
========================================================================

Để phát triển nông nghiệp lâu dài tại các vùng di cư lánh nạn, phân bón hữu cơ tự chế giúp tái tạo dinh dưỡng đất đai cằn cỗi và giảm sự phụ thuộc vào hóa chất công nghiệp.

CÔNG THỨC Ủ PHÂN THEO TỶ LỆ C/N VÀNG (Carbon / Nitrogen):
 Tỷ lệ tối ưu nhất là 3 phần rác hữu cơ màu NÂU (giàu Carbon) kết hợp 1 phần rác hữu cơ màu XANH (giàu Nitrogen).

1. CHUẨN BỊ NGUYÊN LIỆU
 - Nhóm Nâu (Carbon): Lá khô, mùn cưa, dăm gỗ, rơm rạ, giấy carton băm nhỏ.
 - Nhóm Xanh (Nitrogen): Thức ăn thừa, rau củ quả thải, cỏ tươi xén, phân chuồng thô.

2. QUY TRÌNH XẾP LỚP DÃ CHIẾN
 - Bước 1: Rải một lớp cành cây khô dày khoảng 15cm ở đáy bể hoặc hố đất để tạo khoảng trống lưu thông không khí thông thoáng.
 - Bước 2: Rải một lớp rác hữu cơ khô màu Nâu dày 10cm.
 - Bước 3: Đổ một lớp rác hữu cơ ướt màu Xanh dày 5cm.
 - Bước 4: Tưới nước vừa đủ ẩm (độ ẩm đạt 50-60%, bóp thử nắm phân thấy rơm ẩm nhưng nước không chảy thành dòng qua kẽ ngón tay).
 - Bước 5: Phủ một lớp đất mỏng lên trên cùng để bẫy các vi sinh vật bản địa tự nhiên thúc đẩy quá trình lên men phân hủy.

3. ĐẢO TRỘN & THU HOẠCH
 - Đảo trộn đống ủ định kỳ 1-2 tuần một lần để bổ sung oxy.
 - Đống ủ sẽ tự động nóng lên đến 55-65 độ C do vi khuẩn hoạt động mạnh mẽ tiêu diệt mầm bệnh nguy hiểm và hạt cỏ dại. Phân hoai hoàn toàn sau 2-3 tháng.`
  },
  {
    id: 'driedmeat',
    title: 'Cách sấy khô thịt khói dã ngoại bảo quản lâu không cần tủ lạnh',
    category: 'Thực phẩm & Trữ đông',
    zimFile: 'wikihow_vi_survival.zim',
    iconName: 'FileText',
    tags: ['luong thuc', 'bao quan', 'thit kho', 'hun kho', 'thuc pham', 'muoi', 'tu lanh'],
    content: `KỸ THUẬT HUN KHÓI VÀ BẢO QUẢN THỊT BẰNG MUỐI VÀ LỬA DÃ NGOẠI
========================================================================

Hun khói (Smoking) và muối khô là phương pháp bảo quản thịt lâu đời nhất của loài người, cho phép lưu trữ nguồn protein động vật lên tới nhiều tháng ở nhiệt độ phòng mà không lo bị thối rữa hay ôi thiu do vi khuẩn.

HƯỚNG DẪN CHI TIẾT TỪNG BƯỚC:

1. CHUẨN BỊ VÀ THÁI THỊT
 - Lọc bỏ hoàn toàn mỡ ra khỏi thịt (mỡ rất nhanh bị ôi dầu và thối hóa khiến thịt hỏng).
 - Thái thịt thành các dải mỏng dài dọc thớ thịt, độ dày không quá 0.5cm để muối ngấm nhanh vào tận bên trong lõi.

2. ƯỚP MUỐI KHÔ KHỬ NƯỚC (Salting)
 - Chà xát muối hạt dứt khoát và phủ kín toàn bộ bề mặt các miếng thịt. Muối hút nước từ tế bào vi khuẩn, làm mất nước ngăn chặn hoạt động sinh sôi của nấm mốc.
 - Có thể trộn thêm ớt bột hoặc hạt tiêu để tăng khả năng chống côn trùng như ruồi nhặng bám vào đẻ trứng. Ướp trong 12-24 giờ.

3. HUN KHÓI SẤY KHÔ DÃ CHIẾN (Cold/Hot Smoking)
 - Dựng giàn treo thịt cao cách mặt bếp củi khoảng 1-1.5 mét.
 - Sử dụng củi gỗ cứng không chứa nhựa dầu (ví dụ: củi nhãn, bưởi, sồi; TRÁNH dùng gỗ thông, bạch đàn vì nhựa dầu của chúng gây ngộ độc).
 - Giữ ngọn lửa âm ỉ tạo nhiều khói mát liên tục trong 2-3 ngày cho đến khi bề mặt thịt khô hẳn, chuyển sang màu nâu đỏ thẫm và dẻo dai.
 - Thịt sấy khô bảo quản trong túi vải treo ở nơi khô ráo, thoáng gió.`
  }
];

export default function Browser() {
  const [mode, setMode] = useState<BrowserMode>('epiphany');
  const [url, setUrl] = useState<string>('http://kiwix.local/');
  const [currentUrl, setCurrentUrl] = useState<string>('http://kiwix.local/');
  const [history, setHistory] = useState<string[]>(['http://kiwix.local/']);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Simulated search queries for Kiwix offline database
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<KiwixArticle | null>(null);

  // Strip accents / diacritics utility for Vietnamese search 0 dau
  const removeVietnameseTones = (str: string) => {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  };

  // Live filter suggestions based on query (diacritic-insensitive)
  const filteredSuggestions = useMemo(() => {
    if (!searchQuery.trim()) {
      return KIWIX_ARTICLES.slice(0, 5); // Default recommendations if empty
    }
    const cleanQuery = removeVietnameseTones(searchQuery);
    return KIWIX_ARTICLES.filter(art => {
      const cleanTitle = removeVietnameseTones(art.title);
      const cleanCategory = removeVietnameseTones(art.category);
      const matchesTags = art.tags.some(tag => removeVietnameseTones(tag).includes(cleanQuery));
      return cleanTitle.includes(cleanQuery) || cleanCategory.includes(cleanQuery) || matchesTags;
    });
  }, [searchQuery]);

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let target = url.trim();
    if (!target.startsWith('http://') && !target.startsWith('https://')) {
      target = 'http://' + target;
    }
    
    if (pages[target]) {
      setCurrentUrl(target);
      setUrl(target);
      updateHistory(target);
      setSelectedArticle(null);
    } else {
      setCurrentUrl(target);
      updateHistory(target);
      setSelectedArticle(null);
    }
  };

  const updateHistory = (newUrl: string) => {
    const newHist = history.slice(0, historyIndex + 1);
    newHist.push(newUrl);
    setHistory(newHist);
    setHistoryIndex(newHist.length - 1);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      const target = history[historyIndex - 1];
      setHistoryIndex(historyIndex - 1);
      setCurrentUrl(target);
      setUrl(target);
      setSelectedArticle(null);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const target = history[historyIndex + 1];
      setHistoryIndex(historyIndex + 1);
      setCurrentUrl(target);
      setUrl(target);
      setSelectedArticle(null);
    }
  };

  const selectArticleDirectly = (article: KiwixArticle) => {
    setSelectedArticle(article);
    setSearchQuery(article.title);
    // Auto sync with kiwix.local
    setCurrentUrl('http://kiwix.local/');
    setUrl('http://kiwix.local/');
  };

  const pages: Record<string, WebPage> = {
    'http://kiwix.local/': {
      title: 'Kiwix Offline Portal - Toàn Thư Cứu Trợ',
      url: 'http://kiwix.local/',
      epiphanyContent: (
        <div className="space-y-4">
          <div className="bg-[#f27d26]/10 border border-[#f27d26]/30 rounded p-4 text-center">
            <div className="w-12 h-12 bg-[#f27d26] rounded-full flex items-center justify-center mx-auto text-black font-extrabold text-xl mb-2">K</div>
            <h2 className="text-sm font-bold text-[#f27d26] uppercase">Kiwix Serve: Thư Viện Không Dây Cục Bộ</h2>
            <p className="text-xs text-slate-400 mt-1">Dữ liệu hoàn toàn offline nén dưới dạng .ZIM. Đã tải sẵn tất cả tài nguyên cứu hộ cần thiết.</p>
          </div>
          
          {/* Kiwix Search Engine Box with Suggestions */}
          <div className="border border-[#333] rounded p-4 bg-[#0d0e11] space-y-3">
            <h3 className="text-xs font-bold text-slate-200 uppercase flex items-center gap-1.5 border-b border-[#222] pb-1.5">
              <Search className="h-3.5 w-3.5 text-[#f27d26]" />
              Tìm kiếm KHÔNG DẤU trong cơ sở dữ liệu .ZIM cục bộ
            </h3>
            
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Ví dụ: so cuu, loc nuoc, vo tuyen, tua bin, thit kho..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (selectedArticle) setSelectedArticle(null);
                  }}
                  className="w-full rounded bg-[#07080a] border border-[#333] px-3 py-2 text-xs text-slate-200 font-mono focus:border-[#f27d26] focus:outline-none"
                />
                {searchQuery && (
                  <button 
                    onClick={() => { setSearchQuery(''); setSelectedArticle(null); }}
                    className="absolute right-2.5 top-2 text-[10px] text-slate-500 hover:text-white"
                  >
                    XÓA
                  </button>
                )}
              </div>
            </div>

            {/* Suggestions & Recommendations list - Instant click to view */}
            <div className="space-y-1.5 mt-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">
                {searchQuery.trim() ? `KẾT QUẢ GỢI Ý (${filteredSuggestions.length}):` : 'ĐỀ XUẤT CỨU NẠN KHẨN CẤP (CLICK ĐỂ XEM ĐẦY ĐỦ):'}
              </span>

              {filteredSuggestions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {filteredSuggestions.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => selectArticleDirectly(art)}
                      className={`text-left p-2.5 rounded border border-[#222] hover:border-[#f27d26]/60 transition-all text-xs flex items-center justify-between group ${
                        selectedArticle?.id === art.id ? 'bg-[#f27d26]/10 border-[#f27d26]' : 'bg-[#111215]/60 hover:bg-[#15161a]'
                      }`}
                    >
                      <div className="space-y-0.5 max-w-[85%]">
                        <div className="font-bold text-slate-200 group-hover:text-[#f27d26] transition truncate">
                          {art.title}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1.5">
                          <span className="bg-[#222] px-1 rounded text-slate-400 text-[9px] uppercase">{art.zimFile}</span>
                          <span>•</span>
                          <span className="text-amber-500/80">{art.category}</span>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-[#f27d26] transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 border border-dashed border-[#222] text-xs text-slate-500">
                  Không tìm thấy bài viết phù hợp nào. Vui lòng nhập từ khóa không dấu khác (ví dụ: 'cpr', 'nuoc', 'dien').
                </div>
              )}
            </div>
          </div>

          {/* Active selected article details container */}
          {selectedArticle && (
            <div className="border border-[#f27d26]/40 rounded bg-black p-4 space-y-3 animate-fade-in">
              <div className="flex justify-between items-center border-b border-[#222] pb-2">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-[#f27d26]" />
                  <span className="text-[10px] text-amber-500 font-mono font-bold uppercase">{selectedArticle.category}</span>
                </div>
                <button
                  onClick={() => { setSelectedArticle(null); setSearchQuery(''); }}
                  className="text-xs text-slate-400 hover:text-white font-mono bg-[#222] px-2 py-0.5 rounded"
                >
                  ĐÓNG ĐỌC BÀI
                </button>
              </div>
              <h2 className="text-sm font-extrabold text-white uppercase">{selectedArticle.title}</h2>
              <pre className="p-3 bg-[#0d0e11] rounded border border-[#222] text-xs text-emerald-400 font-mono whitespace-pre-wrap leading-relaxed select-text overflow-x-auto max-h-[350px] custom-scrollbar">
                {selectedArticle.content}
              </pre>
              <div className="text-[10px] text-slate-500 font-mono">
                Trích xuất cục bộ từ: <span className="text-amber-500">{selectedArticle.zimFile}</span> | Mã định danh: <span className="text-slate-400">{selectedArticle.id}</span>
              </div>
            </div>
          )}

          {/* Offline ZIM Download & Storage Manager */}
          <div className="border border-[#222] rounded p-4 bg-[#0a0b0d] space-y-3">
            <div className="flex justify-between items-center border-b border-[#111] pb-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
                <Download className="h-4 w-4 text-[#f27d26]" />
                Quản lý kho lưu trữ Offline .ZIM (TẢI VỀ 100% SẴN SÀNG)
              </h3>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded font-bold uppercase font-mono">
                Dung lượng offline khả dụng
              </span>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              Tất cả các tài liệu sống còn phục vụ cứu trợ thiên tai diện rộng đã được tải về bộ nhớ cục bộ ZRAM và đĩa cứng SSD dã chiến. Hoàn toàn không phụ thuộc mạng viễn thông bên ngoài.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="border border-[#222] rounded p-3 bg-[#111215]/60 flex justify-between items-start">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-200">wikipedia_vi_medicine.zim</div>
                  <div className="text-[10px] text-slate-500">245 MB - Cẩm nang y khoa khẩn cấp lâm sàng 2026.</div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold shrink-0">
                  <CheckCircle className="h-3.5 w-3.5" /> SẴN SÀNG
                </div>
              </div>

              <div className="border border-[#222] rounded p-3 bg-[#111215]/60 flex justify-between items-start">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-200">wikihow_vi_survival.zim</div>
                  <div className="text-[10px] text-slate-500">1.2 GB - Kỹ năng sinh tồn tự nhiên, dựng trại, sấy thịt.</div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold shrink-0">
                  <CheckCircle className="h-3.5 w-3.5" /> SẴN SÀNG
                </div>
              </div>

              <div className="border border-[#222] rounded p-3 bg-[#111215]/60 flex justify-between items-start">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-200">wikipedia_vi_agriculture.zim</div>
                  <div className="text-[10px] text-slate-500">320 MB - Trồng trọt tự cung, ủ phân bón hữu cơ sinh học.</div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold shrink-0">
                  <CheckCircle className="h-3.5 w-3.5" /> SẴN SÀNG
                </div>
              </div>

              <div className="border border-[#222] rounded p-3 bg-[#111215]/60 flex justify-between items-start">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-200">wikipedia_vi_engineering.zim</div>
                  <div className="text-[10px] text-slate-500">410 MB - Chế tạo tua-bin gió, hàn thiếc, sửa chữa bugi xăng.</div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold shrink-0">
                  <CheckCircle className="h-3.5 w-3.5" /> SẴN SÀNG
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      links2Content: `[Kiwix Offline Portal - Toàn Thư Cứu Trợ]

==================================================
              K I W I X   S E R V E              
==================================================

Kiwix phục vụ dữ liệu hoàn toàn ngoại tuyến dạng tệp nén .ZIM.
Tất cả cơ sở dữ liệu đã được nạp sẵn cục bộ 100%.

Các tài liệu tải sẵn quan trọng nhất:
 * [1] Sơ cứu CPR & Chấn thương (wikipedia_vi_medicine.zim)
 * [2] Lọc nước 5 tầng & SODIS (wikihow_vi_survival.zim)
 * [3] Dựng lều trú ẩn dã chiến (wikihow_vi_survival.zim)
 * [4] Chế tạo ăng-ten AM/FM cứu nạn (wikipedia_vi_radio.zim)
 * [5] Sửa bugi máy phát điện xăng (wikipedia_vi_engineering.zim)
 * [6] Cách sấy khô thịt bằng muối khói (wikihow_vi_survival.zim)

Liên kết khẩn cấp khác:
 * [7] Cổng thông tin cứu hộ RustyOS (rescue.portal)
 * [8] Hướng dẫn sơ cứu khẩn cấp (firstaid.local)`
    },
    'http://rescue.portal/': {
      title: 'Disaster Recovery Hub - Cổng Cứu Hộ RustyOS',
      url: 'http://rescue.portal/',
      epiphanyContent: (
        <div className="space-y-4">
          <div className="border-l-4 border-red-500 bg-red-950/10 p-3.5 rounded flex items-start gap-3">
            <Activity className="h-5 w-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <h2 className="text-xs font-bold text-red-400 uppercase">THÔNG TIN KHẨN CẤP - THIÊN TAI DIỆN RỘNG</h2>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Hệ thống mạng di động chính thức bị tê liệt hoàn toàn. Khuyến nghị các trạm cứu hộ chuyển đổi máy tính điều hành sang chế độ tiết kiệm điện năng lõi của RustyOS và giữ liên lạc 24/7 qua sóng vô tuyến AM/FM tần số cứu hộ.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="border border-[#333] bg-[#0d0e11] rounded p-3 text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase">TỌA ĐỘ TRẠM Y TẾ</span>
              <div className="text-sm font-black text-white mt-1">Bạch Mai - Zone 1</div>
              <p className="text-[9px] text-slate-400 mt-1">Sóng Vô Tuyến: 146.50MHz</p>
            </div>
            <div className="border border-[#333] bg-[#0d0e11] rounded p-3 text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase">NGUỒN NƯỚC SẠCH</span>
              <div className="text-sm font-black text-emerald-400 mt-1">Hồ Tây (Lọc 5 cấp)</div>
              <p className="text-[9px] text-slate-400 mt-1">Công suất: 2,000L/Ngày</p>
            </div>
            <div className="border border-[#333] bg-[#0d0e11] rounded p-3 text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase">DỰ TRỮ LƯƠNG THỰC</span>
              <div className="text-sm font-black text-amber-500 mt-1">SVD Mỹ Đình</div>
              <p className="text-[9px] text-slate-400 mt-1">Khả dụng: 15 ngày khẩn cấp</p>
            </div>
          </div>

          <div className="border border-[#222] bg-[#111215]/40 rounded p-3 space-y-1">
            <span className="text-[10px] font-bold text-[#f27d26] uppercase">BẢN TIN QUÂN SỰ KHẨN CẤP:</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Quân khu đã thiết lập 4 điểm tiếp tế thả dù tự động bằng GPS. Hãy sử dụng mô-đun <strong className="text-white">Sentinel Maps</strong> trên hệ điều hành để tra cứu tọa độ và vẽ đường tiếp cận an toàn nhất.
            </p>
          </div>
        </div>
      ),
      links2Content: `[Disaster Recovery Hub - Cổng Cứu Hộ RustyOS]

==================================================
       C Ả N H   B Á O   K H Ẩ N   C Ấ P          
==================================================
* Sóng mạng viễn thông: SẬP 100%
* Sóng bộ đàm khẩn cấp: 146.500 MHz (VHF) hoạt động ổn định

CÁC ĐỊA ĐIỂM SỐNG CÒN LÂN CẬN:
 1. Trạm Y Tế Bạch Mai (Zone 1) - Phát sóng VHF 24/7
 2. Bể nước sạch dã chiến Hồ Tây - Lọc cát sỏi
 3. Điểm thả dù Mỹ Đình - Lương thực khô quân nhu

BẢN TIN CHỈ HUY:
 Thả dù GPS đã được thả. Mở ứng dụng Sentinel Maps offline để nhập tọa độ cứu nạn.

Liên kết:
 * [1] Quay lại Kiwix Offline Portal (kiwix.local)
 * [2] Xem hướng dẫn sơ cứu khẩn cấp (firstaid.local)`
    },
    'http://firstaid.local/': {
      title: 'FirstAid Offline Guide - Cẩm Nang Sơ Cứu Dã Chiến',
      url: 'http://firstaid.local/',
      epiphanyContent: (
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[#222] pb-2">
            <BookOpen className="h-5 w-5 text-red-400" />
            <h2 className="text-xs font-bold text-slate-200 uppercase">Cẩm Nang Sơ Cứu Sống Còn</h2>
          </div>

          <div className="space-y-3.5">
            <div className="bg-[#111215] border border-[#333] p-3 rounded">
              <h3 className="text-xs font-bold text-[#f27d26]">1. Đột Quỵ Và Ngừng Tim (Hồi sức tim phổi - CPR):</h3>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Thực hiện ép tim ngoài lồng ngực liên tục 30 lần với tần số 100-120 lần/phút, sau đó thổi ngạt 2 hơi. Đè sâu từ 5 đến 6 cm vuông góc. Tránh gián đoạn quá 10 giây.
              </p>
            </div>

            <div className="bg-[#111215] border border-[#333] p-3 rounded">
              <h3 className="text-xs font-bold text-[#f27d26]">2. Đuối Nước Sơ Cứu:</h3>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Đặt nạn nhân nằm nghiêng an toàn để giải phóng nước trong thực quản, nhanh chóng thực hiện ép tim nếu có dấu hiệu ngừng tuần hoàn. Không cố vác nạn nhân chạy vòng quanh.
              </p>
            </div>

            <div className="bg-[#111215] border border-[#333] p-3 rounded">
              <h3 className="text-xs font-bold text-[#f27d26]">3. Cầm Máu Khẩn Cấp Giao Thông:</h3>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Sử dụng gạc sạch đè chặt trực tiếp lên vết thương hở trong ít nhất 5 phút. Buộc garo phía trên vết thương nếu máu phun thành tia (động mạch chủ tổn thương), ghi chú thời gian tháo garo định kỳ 15 phút.
              </p>
            </div>
          </div>
        </div>
      ),
      links2Content: `[FirstAid Offline Guide - Cẩm Nang Sơ Cứu Dã Chiến]

==================================================
        C Ẩ M   N A N G   Y   H Ọ C   O F F L I N E 
==================================================

1. ĐỘT QUỴ & NGỪNG TIM (CPR)
 Ép tim 30 lần sâu 5-6cm vuông góc xương ức, tiếp theo thổi ngạt 2 hơi. Tần số: 100-120 lần/phút.

2. ĐUỐI NƯỚC SƠ CỨU
 Đặt nằm nghiêng giải thoát nước phế quản, thực hiện hồi sức cấp cứu hô hấp nhân tạo ngay lập tức.

3. CẦM MÁU THƯƠNG TÍCH
 Ép trực tiếp lên vết rách sâu. Sử dụng dây garo thắt chặt phía trên vùng tổn hại động mạch nếu máu chảy ồ ạt.

Liên kết:
 * [1] Quay lại Kiwix Offline Portal (kiwix.local)
 * [2] Cổng thông tin cứu trợ RustyOS (rescue.portal)`
    }
  };

  const renderActivePage = () => {
    const activePage = pages[currentUrl];
    if (activePage) {
      if (mode === 'epiphany') {
        return activePage.epiphanyContent;
      } else {
        return (
          <div className="bg-black text-[#00ff00] font-mono p-4 min-h-[300px] select-text whitespace-pre-wrap leading-relaxed rounded border border-[#1b3d1b] relative">
            <div className="absolute top-2 right-2 text-[9px] bg-[#112a11] border border-[#225522] px-1 text-[#00ff00] font-bold">LINKS 2.3-TEXT</div>
            {activePage.links2Content}
            
            {/* Clickable links simulation for Links 2 text mode */}
            <div className="border-t border-[#1b3d1b] mt-6 pt-3 text-[10px] text-slate-500">
              <span className="text-[#00ff00]">HƯỚNG DẪN:</span> Nhấp chọn các liên kết nhanh để chuyển đổi trang bằng phím mô phỏng hoặc nhấp trực tiếp:
              <div className="flex flex-wrap gap-2.5 mt-1.5">
                <button 
                  onClick={() => { setCurrentUrl('http://kiwix.local/'); setUrl('http://kiwix.local/'); setSelectedArticle(null); }}
                  className="bg-[#112a11] hover:bg-[#1a3f1a] px-2 py-0.5 border border-[#225522] rounded text-[#00ff00] transition text-[10px]"
                >
                  [1] kiwix.local (Kiwix Portal)
                </button>
                <button 
                  onClick={() => { setCurrentUrl('http://rescue.portal/'); setUrl('http://rescue.portal/'); setSelectedArticle(null); }}
                  className="bg-[#112a11] hover:bg-[#1a3f1a] px-2 py-0.5 border border-[#225522] rounded text-[#00ff00] transition text-[10px]"
                >
                  [2] rescue.portal
                </button>
                <button 
                  onClick={() => { setCurrentUrl('http://firstaid.local/'); setUrl('http://firstaid.local/'); setSelectedArticle(null); }}
                  className="bg-[#112a11] hover:bg-[#1a3f1a] px-2 py-0.5 border border-[#225522] rounded text-[#00ff00] transition text-[10px]"
                >
                  [3] firstaid.local
                </button>
              </div>
            </div>
          </div>
        );
      }
    } else {
      // 404
      if (mode === 'epiphany') {
        return (
          <div className="text-center p-8 border border-dashed border-red-950/40 bg-red-950/5 rounded-lg space-y-3">
            <div className="w-10 h-10 rounded-full bg-red-950/20 border border-red-500/30 text-red-500 flex items-center justify-center mx-auto">404</div>
            <h3 className="text-xs font-bold text-red-400 uppercase">KHÔNG TÌM THẤY TẤM BẢN GHI WEB TRỰC TUYẾN</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Bạn đang ở chế độ cứu trợ cô lập hoàn toàn. Vui lòng sử dụng các cổng thông tin nội bộ khả dụng: <br />
              <strong className="text-slate-300">kiwix.local</strong>, <strong className="text-slate-300">rescue.portal</strong>, hoặc <strong className="text-slate-300">firstaid.local</strong>.
            </p>
          </div>
        );
      } else {
        return (
          <div className="bg-black text-[#00ff00] font-mono p-4 min-h-[300px] select-text whitespace-pre-wrap leading-relaxed rounded border border-[#1b3d1b]">
            404 - WEB PAGE NOT FOUND IN OFFLINE RESOLVER
            
            RustyOS Offline network proxy: Unable to reach outside servers.
            Only internal DNS aliases are currently cached:
             * [1] kiwix.local
             * [2] rescue.portal
             * [3] firstaid.local
          </div>
        );
      }
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#0a0a0b] text-[#e0e0e0] font-mono select-none" id="browser-app">
      {/* Browser Main Window Header Nav Controls */}
      <div className="p-3 border-b border-[#333] bg-[#0d0e11] flex flex-wrap gap-2 items-center justify-between shrink-0">
        <div className="flex items-center gap-1.5">
          {/* Hardware-styled toggle switch for Epiphany vs Links 2 */}
          <div className="bg-[#111215] border border-[#333] rounded px-2.5 py-1.5 flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase">TRÌNH DUYỆT:</span>
            <div className="flex bg-[#222] p-0.5 rounded border border-[#444]">
              <button
                onClick={() => setMode('epiphany')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  mode === 'epiphany' 
                    ? 'bg-[#f27d26] text-black shadow-sm' 
                    : 'text-[#888] hover:text-white'
                }`}
                title="Giao diện đồ họa đầy đủ (GNOME Web)"
              >
                EPIPHANY (GUI)
              </button>
              <button
                onClick={() => setMode('links2')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  mode === 'links2' 
                    ? 'bg-emerald-500 text-black shadow-sm' 
                    : 'text-[#888] hover:text-white'
                }`}
                title="Giao diện dòng lệnh text-mode siêu tốc"
              >
                LINKS 2 (TEXT)
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows & Address input */}
        <form onSubmit={handleNavigate} className="flex-1 flex items-center gap-1.5 min-w-[280px]">
          <div className="flex gap-0.5">
            <button
              type="button"
              onClick={handleBack}
              disabled={historyIndex === 0}
              className={`p-1.5 rounded bg-[#111215] border border-[#333] transition cursor-pointer ${
                historyIndex === 0 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-[#222]'
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5 text-slate-400" />
            </button>
            <button
              type="button"
              onClick={handleForward}
              disabled={historyIndex === history.length - 1}
              className={`p-1.5 rounded bg-[#111215] border border-[#333] transition cursor-pointer ${
                historyIndex === history.length - 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-[#222]'
              }`}
            >
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
          </div>

          <div className="flex-1 relative flex items-center">
            <span className="absolute left-2.5 text-[10px] text-emerald-500 font-bold bg-[#1a2d1a] border border-[#2d4d2d] px-1 rounded scale-90">OFFLINE</span>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded bg-[#111215] border border-[#333] pl-16 pr-8 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-[#f27d26] font-mono"
            />
            <button 
              type="submit" 
              className="absolute right-2 p-1 text-[#f27d26] hover:text-white transition"
              title="Đi tới địa chỉ"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>

        {/* Status Secure Indicator */}
        <div className="hidden lg:flex items-center gap-1 bg-[#102418] border border-[#1b442b] text-emerald-400 px-2.5 py-1.5 rounded text-[10px] font-mono font-bold shrink-0">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>DNS CỤC BỘ KHÁ NẠP</span>
        </div>
      </div>

      {/* Browser Sub-window content canvas display area */}
      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar bg-[#070708]">
        <div className="max-w-4xl mx-auto">
          {/* Render Active Site */}
          {renderActivePage()}
        </div>
      </div>
    </div>
  );
}
