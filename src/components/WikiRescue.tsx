import React, { useState } from 'react';
import { Search, BookOpen, Compass, ShieldAlert } from 'lucide-react';
import { WikiArticle } from '../types';

const articlesData: WikiArticle[] = [
  {
    id: 'chap-1',
    title: 'Chương 1: Cách Cầm & Sử Dụng Chuột Máy Tính',
    category: 'os',
    tags: ['chuột', 'di chuyển', 'click trái', 'click phải', 'con lăn'],
    summary: 'Hướng dẫn chi tiết từ tư thế đặt bàn tay đến cách nhấp chuột trái, chuột phải, nhấp đúp và sử dụng con lăn chuột.',
    content: `### HƯỚNG DẪN CẦM VÀ SỬ DỤNG CHUỘT MÁY TÍNH (MOUSE)

Chuột máy tính là một thiết bị cầm tay nhỏ giúp bạn di chuyển con trỏ (hình mũi tên nhỏ) trên màn hình. Hãy tưởng tượng con trỏ chuột chính là bàn tay kéo dài của bạn để tương tác với các ứng dụng.

---

### I. CÁCH CẦM CHUỘT ĐÚNG TƯ THẾ

- Đặt lòng bàn tay của bạn ôm nhẹ lên lưng chuột.
- Ngón tay trỏ đặt nhẹ lên nút bên trái (Chuột Trái).
- Ngón tay giữa đặt nhẹ lên nút bên phải (Chuột Phải).
- Ngón tay cái ôm sườn bên trái, các ngón còn lại ôm sườn bên phải để di chuyển chuột linh hoạt.
- Luôn giữ cổ tay thẳng hàng và thả lỏng để tránh bị mỏi mệt khi làm việc lâu.

---

### II. CÁC THAO TÁC CƠ BẢN VỚI CHUỘT

#### 1. Nhấp Chuột Trái (Left Click)
- **Cách thực hiện:** Dùng ngón trỏ nhấn nhẹ nút bên trái một lần rồi thả ra ngay (gọi tắt là "Click").
- **Tác dụng:** Dùng để chọn một nút bấm, biểu tượng, hoặc đặt con trỏ tại vị trí viết chữ. Thao tác này chiếm tới 90% hoạt động tương tác.

#### 2. Nhấp Kép Chuột Trái (Double Click)
- **Cách thực hiện:** Dùng ngón trỏ nhấp nhanh liên tiếp hai lần vào nút bên trái.
- **Tác dụng:** Dùng để mở một thư mục, một tệp tin hoặc khởi chạy một phần mềm trên màn hình chính.

#### 3. Nhấp Chuột Phải (Right Click)
- **Cách thực hiện:** Dùng ngón giữa nhấn nhẹ nút bên phải một lần rồi thả ra.
- **Tác dụng:** Mở ra một bảng danh sách (menu) chứa các lệnh phụ hữu ích như sao chép, dán, xóa, đổi tên hoặc xem thuộc tính của tệp.

#### 4. Cuộn Con Lăn Ở Giữa (Scroll wheel)
- **Cách thực hiện:** Dùng ngón trỏ đặt lên bánh xe nhỏ ở giữa hai nút chuột và lăn nhẹ lên hoặc xuống.
- **Tác dụng:** Giúp dịch chuyển trang màn hình lên hoặc xuống để xem phần nội dung bị khuất phía dưới.`
  },
  {
    id: 'chap-2',
    title: 'Chương 2: Cách Sử Dụng Bàn Di Cảm Ứng (Touchpad) Trên Laptop',
    category: 'os',
    tags: ['touchpad', 'laptop', 'cảm ứng', 'bàn di', 'vuốt ngón tay'],
    summary: 'Cách di chuyển con trỏ, nhấp chọn, cuộn trang mượt mà bằng bàn di chuột cảm ứng tích hợp trên laptop.',
    content: `### CẨM NANG SỬ DỤNG BÀN DI CHUỘT CẢM ỨNG (TOUCHPAD)

Touchpad là tấm bảng hình chữ nhật phẳng nằm ở phía dưới bàn phím của Laptop. Nó thay thế hoàn toàn cho chuột cầm tay rời truyền thống khi bạn di chuyển dã chiến.

---

### I. CÁCH DI CHUYỂN CON TRỎ MŨI TÊN

- Đặt nhẹ một đầu ngón tay (thường là ngón trỏ) lên bề mặt tấm bảng.
- Vuốt nhẹ ngón tay theo các hướng: lên, xuống, trái, phải.
- Con trỏ hình mũi tên trên màn hình sẽ di chuyển chính xác theo hướng vuốt tay của bạn.

---

### II. CÁC THAO TÁC THAY THẾ CHUỘT RỜI

#### 1. Thao Tác Nhấp Chọn (Thay cho chuột trái)
- **Cách 1:** Gõ nhẹ đầu ngón tay một lần lên bất kỳ vị trí nào trên bề mặt Touchpad.
- **Cách 2:** Ấn mạnh đầu ngón tay xuống nửa góc dưới bên trái của Touchpad cho đến khi nghe tiếng "tách" nhỏ.

#### 2. Mở Bảng Menu Lệnh Phụ (Thay cho chuột phải)
- **Cách 1:** Gõ nhẹ đồng thời cả hai đầu ngón tay sát nhau lên bề mặt Touchpad cùng lúc.
- **Cách 2:** Ấn mạnh đầu ngón tay xuống nửa góc dưới bên phải của Touchpad cho đến khi nghe tiếng "tách" nhỏ.

#### 3. Thao Tác Cuộn Trang Lên/Xuống (Thay cho con lăn)
- **Cách thực hiện:** Đặt song song hai ngón tay sát nhau lên bề mặt Touchpad, sau đó vuốt đồng thời cả hai ngón tay lên phía trên hoặc xuống phía dưới.
- **Tác dụng:** Giúp cuộn màn hình lên hoặc xuống để đọc bài viết dài rất mượt mà.`
  },
  {
    id: 'chap-3',
    title: 'Chương 3: Bàn Phím - Các Phím Chữ & Số Cơ Bản',
    category: 'os',
    tags: ['bàn phím', 'phím chữ', 'phím số', 'gõ chữ', 'khoảng trắng'],
    summary: 'Làm quen với bàn phím chuẩn QWERTY, cách gõ chữ cái, gõ phím số và phím tạo khoảng cách giữa các từ.',
    content: `### BÀN PHÍM MÁY TÍNH: LÀM QUEN PHÍM CHỮ & SỐ CƠ BẢN

Bàn phím là công cụ chính giúp bạn nhập thông tin, viết văn bản cứu nạn hoặc ra lệnh trực tiếp cho hệ thống máy tính.

---

### I. KHU VỰC PHÍM CHỮ CƠ BẢN (A ĐẾN Z)

- Các phím chữ được sắp xếp theo chuẩn quốc tế QWERTY (bạn có thể nhìn 6 phím chữ đầu tiên ở hàng chữ trên cùng để nhận diện).
- Khi bạn nhấn một phím chữ cái, chữ cái thường đó sẽ hiện ra tại vị trí có vạch đứng thẳng nhấp nháy trên màn hình (gọi là con trỏ soạn thảo).

---

### II. KHU VỰC PHÍM SỐ (0 ĐẾN 9)

- Các phím số thường nằm ở hàng ngang trên cùng, ngay sát phía trên hàng phím chữ.
- Đối với các bàn phím máy tính để bàn lớn, bạn sẽ thấy một khu vực phím số riêng biệt nằm hoàn toàn bên góc phải (gọi là Numpad) sắp xếp giống như một chiếc máy tính bỏ túi tiện lợi.

---

### III. PHÍM KHOẢNG TRẮNG (SPACEBAR)

- **Nhận diện:** Là phím dài nhất nằm ở hàng cuối cùng dưới đáy bàn phím.
- **Cách gõ:** Thường dùng hai ngón tay cái để nhấn nhẹ vào phím này.
- **Tác dụng:** Tạo một khoảng cách trống giữa các chữ để phân cách từng từ khi gõ văn bản.
- **Ví dụ:** Gõ chữ "RUSTY" rồi nhấn Spacebar một lần, sau đó gõ tiếp chữ "OS" để tạo thành cụm từ "RUSTY OS" có khoảng trống ở giữa.`
  },
  {
    id: 'chap-4',
    title: 'Chương 4: Bàn Phím - Các Phím Chức Năng Đặc Biệt',
    category: 'os',
    tags: ['enter', 'backspace', 'shift', 'caps lock', 'phím chức năng'],
    summary: 'Tìm hiểu chức năng của các phím cực kỳ quan trọng: Enter (xuống dòng), Backspace (xóa chữ), Shift và Caps Lock (viết hoa).',
    content: `### CÁC PHÍM CHỨC NĂNG ĐẶC BIỆT TRÊN BÀN PHÍM

Bên cạnh các phím chữ và số thông thường, bàn phím máy tính có một số phím đặc biệt đóng vai trò như các lệnh trực tiếp điều khiển hệ thống.

---

### I. PHÍM ENTER (↵) - PHÍM XÁC NHẬN

- **Nhận diện:** Phím lớn nằm ở mép bên phải của bàn phím chữ, thường có biểu tượng mũi tên bẻ cong chỉ sang trái hoặc chữ "Enter".
- **Tác dụng:**
  - Trong soạn thảo văn bản: Nhấn Enter để kết thúc một đoạn văn và di chuyển con trỏ xuống một dòng mới ở phía dưới.
  - Trong ứng dụng hoặc web: Nhấn Enter để thực thi một lệnh soạn sẵn, gửi tin nhắn hoặc chuyển tiếp, tương đương thao tác bấm chuột vào nút "Đồng ý" hoặc "Gửi đi".

---

### II. PHÍM BACKSPACE (⌫) - PHÍM XÓA CHỮ

- **Nhận diện:** Nằm ở góc trên cùng bên phải của khu vực phím chữ, thường có hình mũi tên dài hướng sang trái.
- **Tác dụng:** Nhấn để xóa đi một chữ cái đứng ngay sát phía trước vạch nhấp nháy. Nếu nhấn giữ lâu phím này, máy tính sẽ xóa liên tục các chữ phía trước cực nhanh.

---

### III. PHÍM VIẾT HOA: SHIFT VÀ CAPS LOCK

#### 1. Phím Shift (Nằm ở hai bên trái và phải hàng phím dưới cùng)
- **Cách dùng:** Nhấn giữ phím Shift bằng một ngón tay, tay kia gõ phím chữ, sau đó thả phím Shift ra.
- **Tác dụng:** Tạo ra chữ viết IN HOA (Ví dụ: Giữ Shift + gõ chữ "s" sẽ hiển thị chữ "S"). Nếu gõ hàng phím số, giữ Shift sẽ giúp gõ các ký tự đặc biệt ở hàng trên của phím đó (như !, @, #, $, %, ...).

#### 2. Phím Caps Lock (Nằm ở chịu bên trái bàn phím)
- **Cách dùng:** Nhấn một lần rồi thả ra ngay.
- **Tác dụng:** Khi Caps Lock được bật, một đèn báo hiệu trên bàn phím sẽ sáng lên. Toàn bộ các chữ bạn gõ từ lúc này sẽ đều là chữ IN HOA mà không cần phải giữ phím Shift. Nhấn phím Caps Lock một lần nữa để tắt và quay lại gõ chữ thường.`
  },
  {
    id: 'chap-5',
    title: 'Chương 5: Các Tổ Hợp Phím Tắt Nhanh Hữu Ích (Ctrl Shortcuts)',
    category: 'os',
    tags: ['phím tắt', 'ctrl c', 'ctrl v', 'ctrl z', 'phím tắt nhanh'],
    summary: 'Sử dụng phím Ctrl kết hợp chữ cái để thực hiện nhanh thao tác Sao chép (Ctrl+C), Dán (Ctrl+V) và Hoàn tác lỗi (Ctrl+Z).',
    content: `### CÁC TỔ HỢP PHÍM TẮT PHỔ BIẾN (CTRL SHORTCUTS)

Phím tắt là sự kết hợp đồng thời giữa phím Ctrl (Control - Nằm ở góc dưới cùng bên trái bàn phím) và các phím chữ khác để thực hiện nhanh một thao tác mà không cần dùng đến chuột.

---

### I. CÁCH GÕ TỔ HỢP PHÍM TẮT ĐÚNG CÁCH

1. Sử dụng một ngón tay (thường là ngón út bàn tay trái) nhấn và giữ chặt phím **Ctrl**.
2. Tay kia nhấn gõ nhẹ một lần vào phím chữ đi kèm (ví dụ phím **C**).
3. Thả đồng thời cả hai phím ra cùng lúc.

---

### II. BA PHÍM TẮT VÀNG CẦN NẰM LÒNG

#### 1. Sao Chép Văn Bản: Ctrl + C
- **Tác dụng:** Sao chép đoạn văn bản hoặc tệp tin đã được bạn bôi đen/chọn vào bộ nhớ tạm của máy tính mà không làm mất bản gốc.

#### 2. Dán Văn Bản: Ctrl + V
- **Tác dụng:** Đưa đoạn văn bản hoặc tệp tin vừa sao chép ở trên ra vị trí con trỏ chuột mới bạn vừa chỉ định.

#### 3. Hoàn Tác / Khôi Phục: Ctrl + Z
- **Tác dụng:** Quay lại bước trước đó. Đây là phím tắt cực kỳ đắt giá khi bạn lỡ tay xóa nhầm một đoạn văn bản hoặc làm sai một thao tác nào đó. Chỉ cần nhấn Ctrl + Z, mọi thứ sẽ quay lại trạng thái ngay trước lúc bạn mắc lỗi.`
  },
  {
    id: 'chap-6',
    title: 'Chương 6: Hướng Dẫn Sử Dụng Thẻ User Manual (Sách Hướng Dẫn)',
    category: 'os',
    tags: ['manual', 'thẻ', 'sách hướng dẫn', 'tài liệu'],
    summary: 'Cách khai thác thông tin tổng quan hệ điều hành và xem tài liệu báo cáo của RustyOS dã chiến.',
    content: `### HƯỚNG DẪN SỬ DỤNG THẺ USER MANUAL (SÁCH HƯỚNG DẪN)

Thẻ đầu tiên trên thanh công cụ bên trái của bạn là **User Manual** (Sách Hướng Dẫn), cung cấp thông tin học thuật và lý thuyết cốt lõi của RustyOS.

---

### I. MỤC ĐÍCH CỦA THẺ

- Giới thiệu chi tiết về đề tài nghiên cứu RustyOS dã chiến.
- Trình bày toàn bộ báo cáo khoa học, mô hình lý thuyết mạng vô tuyến, cơ chế tiết kiệm pin và cấu trúc hệ thống.

---

### II. CÁCH THAO TÁC CỤ THỂ

1. Nhấp chuột trái vào biểu tượng thẻ **User Manual** ở menu bên trái.
2. Đọc tài liệu hiển thị bên phải bằng cách cuộn màn hình bằng con lăn chuột hoặc vuốt 2 ngón tay trên Touchpad.
3. Sử dụng các nút định dạng ở đầu văn bản để tăng giảm kích thước chữ hoặc chuyển đổi nhanh đến các chương lý thuyết lớn.`
  },
  {
    id: 'chap-7',
    title: 'Chương 7: Hướng Dẫn Sử Dụng Thẻ Emergency Radio (Phát Sóng SOS)',
    category: 'os',
    tags: ['radio', 'sos', 'vô tuyến', 'phát sóng', 'băng tần'],
    summary: 'Hướng dẫn từng bước soạn tin cứu nạn khẩn cấp, cấu hình băng tần FM, AM, VHF để phát đi cực xa.',
    content: `### HƯỚNG DẪN SỬ DỤNG THẺ EMERGENCY RADIO (PHÁT SÓNG SOS)

Thẻ **Emergency Radio** (Đài Vô Tuyến & SOS) là một trong những công cụ cứu hộ quan trọng nhất trên RustyOS giúp bạn gửi đi tín hiệu cầu cứu khẩn cấp dải rộng.

---

### I. CÁC BƯỚC PHÁT SÓNG CẦU CỨU KHẨN CẤP

#### Bước 1: Soạn Nội Dung Cứu Hộ
- Nhấp chuột trái vào ô nhập văn bản "NỘI DUNG TIN KHẨN CẤP".
- Dùng bàn phím viết thông tin cứu hộ cụ thể: Địa chỉ của bạn, số người đang gặp nguy hiểm, tình trạng sức khỏe/y tế hiện tại và danh sách vật phẩm đang thiếu hụt.

#### Bước 2: Chọn Băng Tần Phát Sóng Phù Hợp
- **Băng tần FM:** Thích hợp gửi tin tầm gần tới các thiết bị dân dụng như đài cassette cầm tay hoặc điện thoại phổ thông có anten (ví dụ Nokia 1280).
- **Băng tần AM:** Tần số thấp giúp sóng đi rất xa, có thể vượt qua các dãy núi lớn đến trung tâm cứu hộ tỉnh thành lân cận.
- **Băng tần VHF:** Dành riêng để kết nối trực tiếp đến máy bộ đàm cứu hộ của đội cứu nạn chuyên nghiệp.

#### Bước 3: Điều Chỉnh Tần Số & Công Suất
- Kéo thanh trượt **Tần Số** đến kênh sóng trống hoặc kênh khẩn cấp quốc tế (Ví dụ: 101.5 MHz).
- Kéo thanh trượt **Công Suất Phát Anten** lên mức cao nhất nếu bạn muốn sóng đi xa nhất có thể.

#### Bước 4: Chọn Phương Thức Mã Hóa
- **Morse Code Beep:** Chuyển chữ viết của bạn thành tiếng bip-bip mã Morse SOS quốc tế.
- **Siren Sweep:** Phát ra tiếng còi báo động rú vang cực lớn dải rộng để gây chú ý mạnh.
- **Sóng Số Gửi Gói Tin:** Mã hóa văn bản thành tín hiệu âm thanh kỹ thuật số dã chiến để máy thu chuyên dụng giải mã lại thành văn bản chữ.

#### Bước 5: Kích Hoạt Phát Sóng
- Nhấp chuột trái vào nút màu đỏ lớn **PHÁT KHẨN CẤP**. Đèn tín hiệu sẽ nhấp nháy báo hiệu hệ thống đang phát sóng thật. Nhấn lại nút này lần nữa để dừng phát.`
  },
  {
    id: 'chap-8',
    title: 'Chương 8: Hướng Dẫn Tra Cứu Thẻ Rustybook (Cẩm Nang Sử Dụng)',
    category: 'os',
    tags: ['rustybook', 'cẩm nang', 'tìm kiếm', 'tra cứu'],
    summary: 'Cách tìm kiếm nhanh và tra cứu cặn kẽ mọi chương của cẩm nang hướng dẫn sử dụng máy tính.',
    content: `### HƯỚNG DẪN TRA CỨU THẺ RUSTYBOOK (CẨM NANG SỬ DỤNG)

Thẻ **Rustybook** (chính là ứng dụng bạn đang đọc) là thư viện lưu trữ ngoại tuyến giúp bạn học sử dụng máy tính từ con số 0.

---

### I. TÌM KIẾM CỰC KỲ CHI TIẾT ĐẾN TỪNG CÂU

- Tại thanh tìm kiếm ở góc trên cùng bên trái, hãy gõ từ khóa bạn muốn tra cứu (ví dụ: gõ "chuột trái", "sao chép", "FM", hoặc "phím tắt").
- Hệ thống sẽ tìm chính xác từ khóa đó trong tất cả các chương.
- Các chương phù hợp nhất sẽ hiển thị ở danh sách bên dưới thanh tìm kiếm.
- Khi chọn một chương, hệ thống sẽ tự động làm nổi bật (tô màu vàng sáng) tất cả các câu hoặc đoạn văn có chứa từ khóa đó trong bài đọc giúp bạn đọc nhanh mà không tốn công dò tìm từng dòng chữ.

---

### II. TỰ BIÊN SOẠN THÊM CẨM NANG MỚI

1. Nhấp chuột trái vào nút màu cam **+ Viết Hướng Dẫn Mới**.
2. Nhập tiêu đề, tóm tắt và nội dung văn bản.
3. Bấm nút **Chèn Định Vị GPS Thực Tế** để hệ thống lấy tọa độ từ vệ tinh và điền thẳng vào văn bản của bạn.
4. Nhấn **Lưu Tài Liệu** để lưu trữ vĩnh viễn trên máy tính.`
  },
  {
    id: 'chap-9',
    title: 'Chương 9: Hướng Dẫn Sử Dụng Bản Đồ Ngoại Tuyến Sentinel Maps',
    category: 'os',
    tags: ['bản đồ', 'định vị', 'vệ tinh', 'tọa độ', 'sentinel'],
    summary: 'Cách di chuyển bản đồ, phóng to thu nhỏ và tra cứu trạm lọc nước, trạm trú ẩn khẩn cấp khi mất mạng.',
    content: `### HƯỚNG DẪN SỬ DỤNG BẢN ĐỒ NGOẠI TUYẾN SENTINEL MAPS

Sentinel Maps là bản đồ dã chiến lưu sẵn trong bộ nhớ giúp bạn tìm đường di chuyển an toàn đến các vị trí cứu trợ mà không cần Internet hay 4G.

---

### I. CÁCH DI CHUYỂN & ĐIỀU KHIỂN BẢN ĐỒ

- **Di chuyển góc nhìn:** Nhấp giữ chuột trái (hoặc đè một ngón tay lên Touchpad) rồi kéo rê bản đồ qua lại để xem các khu vực lân cận.
- **Phóng to:** Nhấp chuột trái vào biểu tượng dấu cộng **[+]** ở phía trên bản đồ để phóng to nhìn rõ ngõ ngách, tên đường.
- **Thu nhỏ:** Nhấp chuột trái vào biểu tượng dấu trừ **[-]** để nhìn tổng quát toàn cảnh thành phố/vùng miền rộng lớn.

---

### II. CÁCH ĐỌC CÁC BIỂU TƯỢNG CỨU TRỢ TRÊN BẢN ĐỒ

Hệ thống đánh dấu sẵn các địa điểm sinh tồn quan trọng bằng 3 màu sắc trực quan:
1. **Biểu tượng Chữ Thập Đỏ:** Trạm y tế dã chiến, nơi có y bác sĩ cấp cứu và phát thuốc miễn phí.
2. **Biểu tượng Giọt Nước Màu Xanh:** Điểm cấp nước sạch và hệ thống lọc nước công cộng dã chiến.
3. **Biểu tượng Ngôi Nhà Màu Cam:** Trạm trú ẩn an toàn chống bão lũ, sạt lở hoặc các thiên tai lớn.

- Nhấp chọn biểu tượng bất kỳ trên bản đồ để xem khoảng cách địa lý chính xác, mô tả chi tiết lối vào và số điện thoại liên lạc dã chiến.`
  },
  {
    id: 'chap-10',
    title: 'Chương 10: Hướng Dẫn Sử Dụng Trình Khôi Phục Dữ Liệu Phoenix Forensic',
    category: 'os',
    tags: ['quét ổ đĩa', 'khôi phục', 'file hỏng', 'data recovery'],
    summary: 'Cách quét ổ sda1 để tự khôi phục các tài liệu quan trọng bị mất hoặc bị hỏng phân vùng.',
    content: `### HƯỚNG DẪN SỬ DỤNG TRÌNH KHÔI PHỤC DỮ LIỆU PHOENIX FORENSIC

Công cụ này giúp bạn quét và khôi phục các tệp tin quan trọng (như giấy tờ cá nhân, nhật ký sinh tồn, dữ liệu hệ thống) từ các ổ đĩa máy tính cũ bị sập nguồn đột ngột hoặc bị lỗi định dạng vật lý.

---

### I. CÁC BƯỚC KHÔI PHỤC FILE BỊ MẤT

1. Nhấp chọn thẻ **Data Recovery** ở menu bên trái.
2. Nhấp chuột trái vào nút màu xanh lục **QUÉT PHÂN VÙNG /dev/sda1**.
3. Chờ đợi trong giây lát khi thanh tiến trình chạy từ 0% đến 100% để dò tìm các phân vùng dữ liệu cũ.
4. Sau khi danh sách các tệp tin hiện ra, nhấp chọn hộp kiểm nhỏ ở đầu dòng các file bạn cần lấy lại.
5. Nhấn vào nút màu cam **KHÔI PHỤC FILE ĐÃ CHỌN**. Hệ thống sẽ tự động sửa chữa cấu trúc lỗi và đưa file đó về lại File Manager để bạn mở đọc.`
  },
  {
    id: 'chap-11',
    title: 'Chương 11: Cách Tối Ưu Hóa Dung Lượng Pin Dã Chiến',
    category: 'os',
    tags: ['pin', 'tiết kiệm pin', 'amber', 'hiệu năng', 'power'],
    summary: 'Hướng dẫn chuyển đổi chế độ Tiêu chuẩn, Tiết kiệm và chế độ Tiết kiệm cực hạn (Extreme Amber) màu hổ phách.',
    content: `### HƯỚNG DẪN SỬ DỤNG TRÌNH TIẾT KIỆM PIN POWER MONITOR

Trong điều kiện mất điện kéo dài, duy trì năng lượng cho máy tính là nhiệm vụ sống còn. Trình Power Monitor giúp bạn quản lý dòng điện và kéo dài thời gian dùng pin tới mức tối đa.

---

### I. CÁC CHẾ ĐỘ HOẠT ĐỘNG PIN

Nhấp chuột trái chọn một trong ba chế độ sườn điện năng dưới đây tùy vào tình huống cụ thể:

#### 1. STANDARD (Chế độ Tiêu chuẩn)
- **Tác dụng:** Máy chạy hết công suất, màn hình có đầy đủ màu sắc, độ sáng tối đa. Thích hợp gõ tài liệu nhanh khi pin còn dồi dào.

#### 2. SAVING (Chế độ Tiết kiệm năng lượng)
- **Tác dụng:** Giảm 50% độ sáng màn hình, giảm xung nhịp xử lý của CPU. Giúp kéo dài thêm từ 2 đến 3 tiếng sử dụng máy liên tục.

#### 3. EXTREME AMBER (Chế độ Tiết kiệm cực hạn)
- **Tác dụng:** Chế độ sinh tồn đặc chủng. Hệ thống sẽ:
  - Tắt toàn bộ đèn nền RGB hoặc các dải màu, chuyển toàn bộ giao diện máy tính sang màu hổ phách đơn sắc duy nhất để bảo vệ mắt ban đêm và giảm hao pin màn hình OLED/LCD tối đa.
  - Hạ tần số quét màn hình xuống còn 1Hz (cập nhật 1 lần mỗi giây).
  - Khóa xung nhịp chip ở mức tối thiểu để duy trì máy hoạt động bền bỉ nhiều ngày liền trong lúc chờ đội cứu hộ.`
  },
  {
    id: 'chap-12',
    title: 'Chương 12: Cách Sử Dụng Trình Duyệt Sinh Tồn Survival Browser',
    category: 'os',
    tags: ['trình duyệt', 'browser', 'survival browser', 'truy cập mạng'],
    summary: 'Cách nhập địa chỉ trang web nội bộ, dùng trình duyệt dã chiến để đọc tài liệu cứu trợ chia sẻ từ trạm phát sóng.',
    content: `### HƯỚNG DẪN SỬ DỤNG TRÌNH DUYỆT SURVIVAL BROWSER

Survival Browser là trình duyệt web dã chiến được tối ưu để hoạt động siêu nhẹ, chuyên dùng truy cập vào mạng cứu trợ nội bộ do trạm cứu hộ phát sóng.

---

### I. CÁCH TRUY CẬP TRANG WEB NỘI BỘ

1. Nhấp chọn thẻ **Survival Browser** ở menu bên trái.
2. Bạn sẽ thấy một thanh nhập địa chỉ ở trên cùng của trang web. Nhấp chuột trái vào ô đó, xóa dòng địa chỉ cũ đi.
3. Sử dụng bàn phím gõ địa chỉ IP hoặc tên miền nội bộ của trạm phát cứu trợ (Ví dụ gõ: \`localhost:8080\` hoặc \`192.168.1.1\`).
4. Nhấn nút **Đi (Go)** màu xám kế bên hoặc nhấn phím **Enter** trên bàn phím để tải trang web.`
  },
  {
    id: 'chap-13',
    title: 'Chương 13: Cách Sử Dụng Cửa Sổ Dòng Lệnh Terminal',
    category: 'os',
    tags: ['terminal', 'dòng lệnh', 'lệnh tty', 'help'],
    summary: 'Làm quen giao diện gõ lệnh thô đen trắng, cách gõ lệnh help và lệnh scan tìm trạm cứu hộ.',
    content: `### HƯỚNG DẪN SỬ DỤNG CỬA SỔ DÒNG LỆNH TERMINAL CONSOLE

Terminal Console là công cụ giao diện gõ chữ đơn sắc dành cho các kỹ sư hoặc những ai muốn tương tác trực tiếp với lõi hệ thống RustyOS một cách nhanh chóng nhất.

---

### I. CÁCH HOẠT ĐỘNG CỦA DÒNG LỆNH

- Thay vì dùng chuột để bấm nút, bạn sẽ ra lệnh cho máy tính bằng cách **gõ các từ khóa lệnh chuẩn** bằng bàn phím rồi nhấn phím **Enter** để máy thực thi.

---

### II. CÁC LỆNH CƠ BẢN DÀNH CHO NGƯỜI MỚI

#### 1. Lệnh xem trợ giúp: \`help\`
- **Cách dùng:** Gõ chữ \`help\` rồi nhấn phím Enter.
- **Tác dụng:** Hiển thị danh sách các câu lệnh có sẵn trên máy kèm theo mô tả ngắn gọn tác dụng của từng lệnh.

#### 2. Lệnh quét tần số: \`scan\`
- **Cách dùng:** Gõ chữ \`scan\` rồi nhấn phím Enter.
- **Tác dụng:** Quét tìm các trạm phát sóng cứu hộ vô tuyến đang hoạt động gần vị trí của bạn để thiết lập đường truyền tin.

#### 3. Lệnh xóa màn hình: \`clear\`
- **Cách dùng:** Gõ chữ \`clear\` rồi nhấn phím Enter.
- **Tác dụng:** Xóa sạch toàn bộ các dòng chữ cũ trên màn hình đen để bạn dễ gõ các lệnh tiếp theo.`
  },
  {
    id: 'chap-14',
    title: 'Chương 14: Cách Sử Dụng Trình Quản Lý Tập Tin File Manager',
    category: 'os',
    tags: ['file manager', 'quản lý tệp', 'thư mục', 'mở file'],
    summary: 'Cách duyệt thư mục bằng cách nhấp đúp chuột, xem tệp tin văn bản dã sinh lưu trong ổ đĩa.',
    content: `### HƯỚNG DẪN SỬ DỤNG TRÌNH QUẢN LÝ TẬP TIN FILE MANAGER

Trình File Manager hoạt động giống như một chiếc tủ hồ sơ số hóa, giúp bạn lưu trữ, tìm kiếm và phân loại mọi dữ liệu dã sinh đang có trong hệ thống máy tính.

---

### I. CẤU TRÚC THƯ MỤC CƠ BẢN

- **Thư mục (Folder - Biểu tượng màu vàng hình kẹp giấy):** Là các ngăn chứa lớn dùng để gộp nhiều tệp tin cùng loại vào một chỗ.
- **Tệp tin (File - Biểu tượng màu trắng hình tờ giấy):** Là các tài liệu cụ thể chứa chữ, hình ảnh hoặc mã lệnh cấu hình cứu trợ dã chiến.

---

### II. CÁC THAO TÁC DUYỆT THƯ MỤC

1. **Mở một thư mục hoặc tệp tin:** Di chuyển con trỏ chuột đến biểu tượng đó và **nhấp đúp chuột trái** (Double click) nhanh hai lần liên tiếp.
2. **Quay lại thư mục phía trước:** Nhấn vào biểu tượng mũi tên quay trái **[Quay Lại / Back]** nằm ở góc trên thanh công cụ của ứng dụng để trở về cấp thư mục cha.`
  }
];

// Helper to escape special characters for RegExp
function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Helper to count matches of search term in an article
const countMatches = (article: WikiArticle, search: string) => {
  if (!search.trim()) return 0;
  const s = search.toLowerCase();
  const titleCount = (article.title.toLowerCase().match(new RegExp(escapeRegExp(s), 'g')) || []).length;
  const summaryCount = (article.summary.toLowerCase().match(new RegExp(escapeRegExp(s), 'g')) || []).length;
  const contentCount = (article.content.toLowerCase().match(new RegExp(escapeRegExp(s), 'g')) || []).length;
  return titleCount + summaryCount + contentCount;
};

// Helper to highlight matching text in search
const highlightText = (text: string, search: string) => {
  if (!search.trim()) return <>{text}</>;
  const regex = new RegExp(`(${escapeRegExp(search)})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-amber-500/35 text-amber-200 border-b border-amber-500 font-semibold px-0.5 rounded select-text">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
};

// Helper to get first matching sentence in article content
const getMatchingSentence = (content: string, search: string) => {
  if (!search.trim()) return null;
  const lines = content.split(/\r?\n/);
  const matchedLine = lines.find(line => line.toLowerCase().includes(search.toLowerCase()));
  if (!matchedLine) return null;
  
  const trimmed = matchedLine.trim();
  if (!trimmed) return null;
  
  return (
    <div className="mt-1.5 text-[11px] text-amber-400 bg-amber-950/30 border border-amber-900/40 rounded px-2 py-1 leading-normal italic select-text">
      &ldquo;...{highlightText(trimmed.length > 80 ? trimmed.substring(0, 80) + '...' : trimmed, search)}...&rdquo;
    </div>
  );
};

export default function WikiRescue() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [articles, setArticles] = useState<WikiArticle[]>(() => {
    const saved = localStorage.getItem('rustyos_handbook_articles_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved articles', e);
      }
    }
    return articlesData;
  });

  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    articles[0]?.id || articlesData[0].id
  );
  const [isCreating, setIsCreating] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newTags, setNewTags] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);

  const handleAddGpsToForm = () => {
    if (!navigator.geolocation) {
      alert('Định vị GPS không được hỗ trợ trên thiết bị này.');
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const gpsText = `\n\n### 📍 ĐỊNH VỊ GPS THỰC TẾ (Bản Tin Khẩn Cấp)\n- Vĩ độ: ${latitude.toFixed(6)}° N\n- Kinh độ: ${longitude.toFixed(6)}° E\n- Sai số vệ tinh: ~${accuracy.toFixed(1)}m\n- Thời gian đo: ${new Date().toLocaleTimeString()}`;
        setNewContent((prev) => prev + gpsText);
        setGpsLoading(false);
        
        window.dispatchEvent(new CustomEvent('rustyos-notification', {
          detail: {
            message: `📍 Đã nhận diện GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}!`,
            type: 'success'
          }
        }));
      },
      (error) => {
        console.warn('GPS location error:', error);
        alert('Không thể xác định vị trí thực tế. Hãy đảm bảo quyền truy cập GPS của trình duyệt đã được cho phép!');
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newContent.trim()) {
      alert('Vui lòng điền đầy đủ tiêu đề, tóm tắt và nội dung!');
      return;
    }

    const newArticle: WikiArticle = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      category: 'os',
      tags: newTags.split(',').map((tag) => tag.trim()).filter(Boolean),
      summary: newSummary.trim(),
      content: newContent.trim(),
    };

    const updatedArticles = [newArticle, ...articles];
    setArticles(updatedArticles);
    localStorage.setItem('rustyos_handbook_articles_v2', JSON.stringify(updatedArticles));

    // Select the new article
    setSelectedArticleId(newArticle.id);
    setIsCreating(false);

    // Clear form states
    setNewTitle('');
    setNewTags('');
    setNewSummary('');
    setNewContent('');

    // Trigger toast notification
    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: `✍️ Đã thêm hướng dẫn mới thành công: "${newArticle.title}"`,
        type: 'success'
      }
    }));
  };

  const filteredArticles = articles.filter((article) => {
    if (!searchTerm.trim()) return true;
    const s = searchTerm.toLowerCase();
    return (
      article.title.toLowerCase().includes(s) ||
      article.summary.toLowerCase().includes(s) ||
      article.tags.some((t) => t.toLowerCase().includes(s)) ||
      article.content.toLowerCase().includes(s)
    );
  });

  const selectedArticle = articles.find((art) => art.id === selectedArticleId) || articles[0] || articlesData[0];

  return (
    <div className="flex h-full flex-col bg-[#0a0a0b] text-[#e0e0e0] font-mono select-none" id="wiki-app">
      {/* Top Banner */}
      <div className="flex items-center justify-between border-b border-[#333] bg-[#1c1c1f] px-4 py-2.5 shrink-0">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#f27d26] animate-pulse" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f27d26]">
            HỆ THỐNG TRUY XUẤT CẨM NANG - RUSTYBOOK v3.2
          </span>
        </div>
        <div className="flex items-center gap-2 rounded bg-amber-950/40 border border-amber-500/20 px-2 py-0.5 text-[11px] font-mono text-amber-400">
          <ShieldAlert className="h-3.5 w-3.5 animate-bounce" />
          Cơ sở dữ liệu tích hợp sẵn (Local storage)
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Search & Chapters */}
        <div className="flex w-80 flex-col border-r border-[#333] bg-[#0d0e11] shrink-0">
          {/* Search and Action Button */}
          <div className="p-3 border-b border-[#333] flex flex-col gap-2 shrink-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm từ khóa, chương, câu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded bg-[#111215] border border-[#333] py-1.5 pl-8 pr-3 text-xs text-slate-200 placeholder-slate-500 focus:border-[#f27d26] focus:outline-none focus:ring-1 focus:ring-[#f27d26] font-mono"
              />
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
            </div>

            <button
              onClick={() => {
                setIsCreating(true);
                setSearchTerm('');
              }}
              className="w-full py-1.5 rounded bg-[#f27d26] hover:bg-[#d66513] text-black font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>+ Viết Hướng Dẫn Mới</span>
            </button>
          </div>

          {/* List of articles */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#222]/60 custom-scrollbar">
            {filteredArticles.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500 italic">
                Không tìm thấy tài liệu phù hợp.
              </div>
            ) : (
              filteredArticles.map((art) => {
                const matchesCount = countMatches(art, searchTerm);
                const isSelected = selectedArticleId === art.id && !isCreating;
                return (
                  <button
                    key={art.id}
                    onClick={() => {
                      setSelectedArticleId(art.id);
                      setIsCreating(false);
                    }}
                    className={`w-full text-left p-3.5 transition hover:bg-[#1a1c20]/60 flex flex-col gap-1.5 cursor-pointer ${
                      isSelected ? 'bg-[#1a1c20] border-l-2 border-[#f27d26]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between w-full gap-2">
                      <span className="text-[10px] font-mono px-1 rounded uppercase tracking-wide bg-amber-950/50 text-amber-400">
                        {art.id.toUpperCase()}
                      </span>
                      {matchesCount > 0 && (
                        <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded font-bold font-mono shrink-0">
                          {matchesCount} khớp
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-semibold text-slate-200 line-clamp-1 leading-tight">
                      {art.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {art.summary}
                    </p>
                    {getMatchingSentence(art.content, searchTerm)}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Article Viewer */}
        <div className="flex-1 overflow-y-auto bg-[#050506] p-6 custom-scrollbar">
          <div className="max-w-2xl mx-auto">
            {isCreating ? (
              <form onSubmit={handleSaveArticle} className="flex flex-col gap-4 font-mono select-text bg-[#0d0e11] border border-[#333] p-6 rounded-lg shadow-xl">
                <div className="flex items-center justify-between border-b border-[#333] pb-3 mb-2">
                  <h2 className="text-sm font-bold text-[#f27d26] uppercase tracking-wider flex items-center gap-1.5">
                    <span>✍️ BIÊN SOẠN HƯỚNG DẪN MÁY TÍNH MỚI</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="px-2.5 py-1 rounded bg-[#1c1c1f] hover:bg-[#2c2c30] text-[11px] text-slate-400 border border-[#333] cursor-pointer"
                  >
                    HỦY BỎ
                  </button>
                </div>

                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-slate-400 uppercase font-bold">Tiêu đề hướng dẫn:</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Chương 15: Các mẹo bảo dưỡng bàn phím bụi..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full rounded bg-[#111215] border border-[#333] py-2 px-3 text-xs text-slate-200 placeholder-slate-500 focus:border-[#f27d26] focus:outline-none focus:ring-1 focus:ring-[#f27d26] font-mono"
                  />
                </div>

                {/* Tags */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-slate-400 uppercase font-bold">Từ khóa (cách nhau bằng dấu phẩy):</label>
                  <input
                    type="text"
                    placeholder="bàn phím, vệ sinh, bảo trì"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    className="w-full rounded bg-[#111215] border border-[#333] py-2 px-3 text-xs text-slate-200 placeholder-slate-500 focus:border-[#f27d26] focus:outline-none focus:ring-1 focus:ring-[#f27d26] font-mono"
                  />
                </div>

                {/* Summary */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-slate-400 uppercase font-bold">Tóm tắt ngắn gọn:</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Mô tả tóm tắt nội dung hướng dẫn trong 1-2 câu ngắn gọn..."
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    className="w-full rounded bg-[#111215] border border-[#333] py-2 px-3 text-xs text-slate-200 placeholder-slate-500 focus:border-[#f27d26] focus:outline-none focus:ring-1 focus:ring-[#f27d26] font-mono resize-none"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] text-slate-400 uppercase font-bold">Nội dung (hỗ trợ Markdown):</label>
                    <button
                      type="button"
                      onClick={handleAddGpsToForm}
                      disabled={gpsLoading}
                      className="px-2.5 py-1 rounded bg-[#1c1c1f] hover:bg-[#2c2c30] text-[#f27d26] text-[10px] font-mono border border-[#f27d26]/30 flex items-center gap-1 cursor-pointer disabled:opacity-50 transition-colors"
                    >
                      📍 {gpsLoading ? 'Đang định vị...' : 'Chèn Định Vị GPS Thực Tế'}
                    </button>
                  </div>
                  <textarea
                    required
                    rows={8}
                    placeholder={`### PHƯƠNG PHÁP THỰC HIỆN\n\n1. Bước một...\n2. Bước hai...\n\n- Ghi chú khẩn cấp...`}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full rounded bg-[#111215] border border-[#333] py-2 px-3 text-xs text-slate-200 placeholder-slate-500 focus:border-[#f27d26] focus:outline-none focus:ring-1 focus:ring-[#f27d26] font-mono resize-y min-h-[160px]"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 justify-end mt-1">
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="px-4 py-1.5 rounded bg-[#111215] border border-[#333] text-xs font-bold text-slate-400 hover:text-slate-200 transition cursor-pointer"
                  >
                    Đóng
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-1.5 rounded bg-[#f27d26] hover:bg-[#d66513] text-black font-bold text-xs transition cursor-pointer"
                  >
                    Lưu Tài Liệu
                  </button>
                </div>
              </form>
            ) : (
              <>
                {/* Header metadata */}
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-mono">
                  <Compass className="h-3.5 w-3.5 text-[#f27d26]" />
                  <span>Thư mục chính</span>
                  <span>/</span>
                  <span>Cẩm nang máy tính căn bản</span>
                  <span>/</span>
                  <span className="text-[#f27d26] font-bold">{selectedArticle.id}.txt</span>
                </div>

                <h1 className="text-xl font-bold text-slate-100 tracking-tight mb-4 border-b border-[#222] pb-3 font-mono">
                  {highlightText(selectedArticle.title, searchTerm)}
                </h1>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selectedArticle.tags.map((tag, idx) => (
                    <span key={idx} className="bg-[#1c1c1f] hover:bg-[#2c2c30] text-[#f27d26] text-[10px] font-mono px-2 py-0.5 rounded transition border border-[#333]">
                      #{highlightText(tag, searchTerm)}
                    </span>
                  ))}
                </div>

                {/* Markdown rendered layout */}
                <div className="prose prose-invert prose-xs text-xs max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap font-mono">
                  {selectedArticle.content.split('\n\n').map((paragraph, index) => {
                    // Render code blocks with different style
                    if (paragraph.startsWith('```')) {
                      const cleanedText = paragraph.replace(/```[a-z]*/g, '').trim();
                      return (
                        <pre key={index} className="bg-[#0c0c0d] border border-[#333] rounded p-3 text-[11px] font-mono text-amber-300 overflow-x-auto my-3 leading-tight select-text">
                          <code>{highlightText(cleanedText, searchTerm)}</code>
                        </pre>
                      );
                    }
                    
                    // Render subheadings with bold/color
                    if (paragraph.startsWith('###')) {
                      return (
                        <h3 key={index} className="text-sm font-bold text-[#f27d26] mt-5 mb-2 flex items-center gap-1.5 uppercase font-mono tracking-wide border-l-2 border-[#f27d26] pl-2">
                          {highlightText(paragraph.replace('###', '').trim(), searchTerm)}
                        </h3>
                      );
                    }
                    if (paragraph.startsWith('####')) {
                      return (
                        <h4 key={index} className="text-xs font-bold text-slate-200 mt-4 mb-2 underline decoration-[#f27d26]/40">
                          {highlightText(paragraph.replace('####', '').trim(), searchTerm)}
                        </h4>
                      );
                    }

                    // Render lists elegantly
                    if (paragraph.includes('\n- ') || paragraph.includes('\n* ') || paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                      const listItems = paragraph.split(/\n[\-*]\s+/).filter(Boolean);
                      const firstItemIsHeader = !paragraph.startsWith('- ') && !paragraph.startsWith('* ');
                      let headerText = '';
                      let items = [...listItems];
                      
                      if (firstItemIsHeader) {
                        headerText = listItems[0];
                        items = listItems.slice(1);
                      }

                      return (
                        <div key={index} className="my-3">
                          {headerText && <p className="font-semibold text-slate-200 mb-1.5">{highlightText(headerText, searchTerm)}</p>}
                          <ul className="list-disc pl-5 space-y-1">
                            {items.map((item, i) => (
                              <li key={i} className="text-slate-300">{highlightText(item.trim(), searchTerm)}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    }

                    // Normal paragraph
                    return (
                      <p key={index} className="mb-3 text-slate-300 select-text leading-relaxed">
                        {highlightText(paragraph, searchTerm)}
                      </p>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
