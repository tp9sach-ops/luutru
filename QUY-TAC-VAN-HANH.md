# Bộ quy tắc vận hành – Đua quà giáng sinh - rinh quà cực đỉnh (9 Sạch)

Mỗi quy tắc có mã (A1, B1…). Mục **🛡️ Kiểm tra quy tắc** trong trang Admin đối chiếu dữ liệu thật với các mã này. Cột "Ai đảm bảo": **Hệ thống** = máy chủ tự thực thi; **Nhân viên** = phải làm tay; **Kiểm tra** = chỉ cảnh báo, không tự chặn.

## A. Chương trình và điều kiện
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| A1 | Tên chương trình thống nhất mọi nơi: **Đua quà giáng sinh - rinh quà cực đỉnh**. | Kiểm tra (Cài đặt) |
| A2 | Điều kiện đủ: khách có hóa đơn mua sắm tại 9 Sạch **từ trên 159.000đ** (hoặc từ 159k theo quy định vận hành tại quầy). | **Nhân viên** – hệ thống không có ô nhập tiền nên KHÔNG kiểm số tiền |
| A3 | Mỗi số hóa đơn đua 1 lần. Trùng số (không phân biệt hoa/thường, khoảng trắng) bị chặn trên TOÀN hệ thống, kể cả khác cửa hàng. | Hệ thống |

## B. Cơ cấu 6 giải
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| B1 | 6 giải: 1. Ly nhựa · 2. Gấu bông · 3. Móc khóa · 4. Sữa chua · 5. Pana · 6. Bánh ổ size 12. Mỗi cửa hàng có đủ 6 dòng đúng tên, không trùng, không có quà ngoài cơ cấu. Số thứ tự chỉ để liệt kê, không ảnh hưởng xác suất. | Kiểm tra (+ nút "Thêm giải còn thiếu") |
| B2 | Mỗi giải có ảnh (ảnh gắn theo TÊN quà nên tên phải đúng từng chữ). | Kiểm tra |

## C. Tỷ lệ trúng
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| C1 | Máy chủ bốc quà (ngẫu nhiên có trọng số); game chỉ dàn cảnh cho cọp về nhất. Khách không tác động được kết quả. | Hệ thống |
| C2 | Ô "Tỷ lệ" là **trọng số**. Xác suất thật của một giải = trọng số ÷ tổng trọng số các giải **đang mở**. | Hệ thống |
| C3 | Giải **đóng** thì 0%, không bao giờ trúng; các giải còn lại tự chia lại. Giải đóng khi: tắt · tỷ lệ 0 · hết kho · (VIP) ngoài thời gian chạy · (VIP) đủ số trong ngày. | Hệ thống |
| C4 | Không phải sửa tay tỷ lệ khi một giải hết; muốn đổi mức ưu tiên thì đổi trọng số ở mục 🎄 Quà tặng. | Nhân viên/quản lý |

## D. Kho và giữ chỗ
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| D1 | Kho chỉ bị trừ khi bấm **TRAO QUÀ**. | Hệ thống |
| D2 | Lượt trúng chưa trao (trạng thái "Chờ nhập thông tin" hoặc "Chưa trao") **giữ chỗ** 1 suất. Còn quay được = kho − giữ chỗ. | Hệ thống |
| D3 | Không phát lố: không bao giờ ra nhiều hơn số còn quay được. Không trao được khi kho < 1. | Hệ thống |

## E. Số quà ra trong ngày
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| E1 | Giải tích **VIP** có "số ra trong ngày". Tính theo giờ Việt Nam, đếm MỌI lượt trúng kể cả chưa trao. Ra đủ số thì tỷ lệ = 0% đến hết ngày, sang ngày mới mở lại. | Hệ thống |
| E2 | Giải VIP chỉ mở trong khoảng NgayBD–NgayKT (nếu có nhập). | Hệ thống |
| E3 | Giải **không tích VIP** KHÔNG có giới hạn ngày dù có điền số (chỉ bị kho giới hạn). Muốn giới hạn ngày thì phải tích VIP. | Hệ thống (đã kiểm chứng) |

## F. Khi hết quà
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| F1 | Giải hết kho/đủ số vẫn hiện cọp trên đường đua nhưng không bao giờ trúng. | Hệ thống |
| F2 | Cửa hàng không còn giải nào mở: hiện "(hết quà)", không chọn/đua được; máy chủ trả "Cửa hàng đã hết quà tặng". | Hệ thống |
| F3 | Giải còn quay được ≤ 3 thì cảnh báo để bổ sung kho. | Kiểm tra |

## G. Trao quà
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| G1 | Chỉ trao khi khách đã nhập thông tin (hoặc chia sẻ); trao đúng 1 lần. | Hệ thống |
| G2 | Nhân viên đối chiếu số hóa đơn thật + điều kiện A2 trước khi bấm TRAO QUÀ. | **Nhân viên** |
| G3 | Lịch sử đua giữ vĩnh viễn, ghi người trao + giờ trao. | Hệ thống |

## H. Phân quyền
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| H1 | Quản lý tổng xem/sửa mọi cửa hàng. Admin cửa hàng (link có mã riêng) chỉ thao tác cửa hàng mình. Đổi mã làm link cũ hết hiệu lực. | Hệ thống |

## I. Lượt treo
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| I1 | Lượt đua xong mà khách không nhập thông tin **không tự hết hạn** và vẫn giữ chỗ kho. Nhân viên xem cảnh báo "treo quá 30 phút" / "chưa trao quá 24 giờ" và xử lý. | Kiểm tra |

## Kết quả kiểm chứng (23/23 đạt trên bộ giả lập Code.gs – chưa chạy trên Google Sheet thật)
Chạy lại: `node tests/sim.js` trong repo `vongquay`.
- 20.000 lượt đua với 6 giải: tỷ lệ thực tế lệch ≤0,13 điểm % so với trọng số.
- Hết kho: mỗi giải ra đúng bằng số kho, lượt kế tiếp báo hết quà; giải tắt/tỷ lệ 0 không bao giờ trúng.
- VIP: đúng 3/ngày, sang ngày mở lại, quá NgayKT = 0.
- Hóa đơn trùng (hoa/thường, khoảng trắng, khác cửa hàng) bị chặn; kho chỉ trừ khi trao; trao 2 lần bị chặn.

## Rủi ro đã biết (chưa xử lý – cần chủ chương trình quyết định)
1. **Số tiền hóa đơn không được kiểm** (A2). Ai biết link đều đua được; chỉ khâu trao quà có nhân viên chặn.
2. **Vét sạch quà bằng số hóa đơn bịa**: mô phỏng cho thấy 120 lượt bịa là hết 120 quà của cửa hàng vì mỗi lượt giữ chỗ ngay (I1).
3. **Lượt bỏ dở giữ kho vĩnh viễn**: khách đua xong đóng trang thì suất đó mất, cửa hàng có thể báo hết quà dù kho thật còn.
4. **Số hóa đơn trùng kiểm trên toàn hệ thống**: nếu mỗi cửa hàng đánh số hóa đơn riêng, khách ở cửa hàng khác có thể bị chặn oan (A3).
5. **Quà thường không có giới hạn ngày** (E3): nếu muốn giới hạn "Bánh ổ size 12" hay "Pana" mỗi ngày, phải tích VIP.
6. Đổi tỷ lệ/kho không có nhật ký thay đổi (chỉ có lịch sử phiên bản của Google Sheet).

## Điểm cần chốt
- "Từ trên 159.000đ": hóa đơn đúng 159.000đ có được đua không? (Quy định quầy ghi "từ 159k".)
- Có tự nhả lượt bỏ dở sau 30–60 phút không? (đề xuất: có)
- Giải nào tích VIP và giới hạn mấy suất/ngày? Trọng số 6 giải là bao nhiêu? (chưa có số nào do bạn chốt)
- Số hóa đơn trùng: theo toàn hệ thống hay theo từng cửa hàng?
