# Đua quà giáng sinh - rinh quà cực đỉnh (Đua Cọp) – 9 Sạch

Game thay cho Vòng Quay: khách bấm **ĐUA CỌP**, mỗi món quà là một chú cọp vàng đội hộp quà trên đầu chạy trên đường đua. Cọp đội quà nào về đích trước thì khách nhận quà đó.

## Thể lệ
- **Điều kiện đủ:** khách hàng có hóa đơn mua sắm tại 9 Sạch từ trên 159.000đ (hoặc từ 159k theo quy định vận hành tại quầy). Mỗi hóa đơn đua 1 lần.
- **6 giải thưởng:** 1. Ly nhựa · 2. Gấu bông · 3. Móc khóa · 4. Sữa chua · 5. Pana · 6. Bánh ổ size 12.
- **Bộ quy tắc vận hành đầy đủ** (tỷ lệ trúng, số quà ra trong ngày, khi hết quà, trao quà…): xem [QUY-TAC-VAN-HANH.md](QUY-TAC-VAN-HANH.md). Trong trang Admin có mục **🛡️ Kiểm tra quy tắc** để đối chiếu dữ liệu thật với bộ quy tắc này.
- Dùng chung backend Google Apps Script của repo `vongquay` (cùng link `/exec`, cùng Google Sheet).
- Máy chủ quyết định quà trúng (`race`), game chỉ dàn cảnh để cọp kéo đúng quà đó về nhất.
- Số cọp = số quà đang bật của cửa hàng (tối đa 12 cọp). Cửa hàng không còn quà quay được sẽ hiện "(hết quà)" và không chọn được.

## Tệp (đều nằm ở thư mục gốc)
- `index.html` – giao diện; `style.css`, `flow.css`, `premium.css`, `skin2.css` – kiểu dáng
- `app.js` – kết nối máy chủ (CFG.API); `game.js` – cảnh 3D (Three.js r128 qua CDN)
- `loader.js` + `patches*.js` – vá `game.js` lúc chạy bằng tìm-và-thay (thêm mục mới vào `patches-fix.js`)
- `share-fix.js`, `zalo-open.js` – chia sẻ Facebook/Zalo; `gate.js` – màn hình vào + nhập thông tin
- `admin/` – trang quản lý (trao thưởng, thống kê, QR + poster, quà tặng, quà VIP, kiểm tra quy tắc)
- `nhac-nen.mp3` – nhạc nền; `alex-morgan-car-car-music-545487.mp3` – nhạc lúc đua

## Mở game
Bật GitHub Pages (nhánh main, thư mục gốc), mở https://tp9sach-ops.github.io/luutru/
