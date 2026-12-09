# HANDOFF v44 – Mã bảo mật 9898 khi sửa tỷ lệ (trang admin luutru)

## Yêu cầu của Gp
"Khi bấm sửa tỷ lệ bắt buộc phải nhập mã bảo mật 9898."

## Đã làm
- Thêm `admin/pin.js` (mới, nạp CUỐI CÙNG trong `admin/index.html`, sau `vipsw.js`: `<script src="pin.js?v=1">`). Không sửa file JS cũ nào.
- pin.js bọc 2 hàm toàn cục (nút bấm gọi qua `window[data-a]` nên bọc được):
  - `sp(i)` – nút **Lưu** ở bảng 🎄 Quà tặng: hỏi mã khi ô tỷ lệ `#t<ID>` khác tỷ lệ đang lưu, hoặc khi THÊM quà mới (dòng `new`).
  - `saveVip(i)` – nút **💾 Lưu quà VIP**: hỏi mã khi ô "% nhập vào" `#vt<ID>` khác tỷ lệ đang lưu.
- Hộp nhập mã: ô ẩn ký tự (password, bàn phím số), Enter = xác nhận, Esc / Hủy / bấm ra ngoài = HỦY (không lưu, nút Lưu không kẹt ⏳). Sai mã → báo "Sai mã bảo mật, nhập lại", xóa ô, cho nhập lại. Hỏi MỖI lần lưu (không nhớ mã). Chống mở 2 hộp khi bấm lặp.
- KHÔNG hỏi mã khi chỉ đổi số lượng / tên / bật-tắt / tích VIP / ngày / số ra trong ngày mà không đổi tỷ lệ.
- Đổi mã: sửa hằng `PIN_TYLE` ở dòng đầu `admin/pin.js`.
- `QUY-TAC-VAN-HANH.md`: thêm quy tắc **C5** và rủi ro **#7**.

## Đã kiểm chứng
Chạy trang admin thật bằng Chromium + máy chủ giả (không phải Google Sheet thật): 22/22 kiểm tra đạt – sửa tỷ lệ hỏi mã; sai mã không lưu; đúng mã lưu đúng `tyle`; chỉ đổi số lượng không hỏi; Hủy/Esc không lưu; thêm quà mới hỏi mã; thẻ VIP đổi % hỏi mã, đổi số ra/ngày không hỏi; bấm lặp chỉ 1 hộp; không lỗi JS.

## Giới hạn quan trọng (đã báo Gp)
Đây chỉ là chốt chặn ở TRÌNH DUYỆT. Mã 9898 nằm trong file JS công khai của repo và máy chủ Apps Script chưa kiểm mã, nên người rành kỹ thuật vẫn gọi thẳng `savePrize` để đổi tỷ lệ được. Muốn chặn cứng: sửa `savePrize` trong Code.gs (repo `vongquay`) nhận thêm trường `pin`, so với mã lưu ở sheet CauHinh, sai thì trả lỗi; rồi cho `call('savePrize', …)` trong `pin.js` gửi kèm `pin`. Chưa làm vì Code.gs ở repo khác và chưa được yêu cầu.

## Việc người dùng phải làm
Mở duacop.vercel.app/admin/ rồi Ctrl+F5 để nạp `pin.js` (không cần dán lại Code.gs).

## Chưa làm / chưa kiểm chứng
- Chưa chạy trên Google Sheet / Apps Script thật.
- Công tắc 👑 Quà VIP toàn hệ thống (vipsw.js) và nút "Thêm giải còn thiếu" (rules.js, tỷ lệ 0) KHÔNG hỏi mã vì không phải sửa ô tỷ lệ; nếu Gp muốn thì bọc thêm tương tự trong pin.js.
