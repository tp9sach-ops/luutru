# Bộ quy tắc vận hành – Đua quà giáng sinh - rinh quà cực đỉnh (9 Sạch)

Mỗi quy tắc có mã (A1, B1…). Mục **🛡️ Kiểm tra quy tắc** trong trang Admin đối chiếu dữ liệu thật với các mã này. Cột "Ai đảm bảo": **Hệ thống** = máy chủ tự thực thi; **Nhân viên** = phải làm tay; **Kiểm tra** = chỉ cảnh báo, không tự chặn.

## A. Chương trình và điều kiện
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| A1 | Tên chương trình thống nhất mọi nơi: **Đua quà giáng sinh - rinh quà cực đỉnh**. | Kiểm tra (Cài đặt) |
| A2 | Điều kiện đủ: khách có hóa đơn mua sắm tại 9 Sạch **từ 159.000đ trở lên** (đúng 159.000đ vẫn được đua). | **Nhân viên** – hệ thống không có ô nhập tiền nên KHÔNG kiểm số tiền |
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
| C3 | Giải **đóng** thì 0%, không bao giờ trúng; các giải còn lại tự chia lại. Giải đóng khi: tắt · tỷ lệ 0 · **tồn = 0 (quà thường lẫn VIP, dù tỷ lệ cài bao nhiêu)** · (VIP) ngoài thời gian chạy · (VIP) đủ số trong ngày. | Hệ thống |
| C4 | Không phải sửa tay tỷ lệ khi một giải hết; muốn đổi mức ưu tiên thì đổi trọng số ở mục 🎄 Quà tặng. | Nhân viên/quản lý |
| C5 | **Sửa tỷ lệ bắt buộc nhập mã bảo mật** (hỏi mỗi lần lưu): bấm Lưu ở dòng quà khi tỷ lệ đã đổi hoặc khi thêm quà mới; bấm 💾 Lưu quà VIP khi "% nhập vào" đã đổi. Sai mã / Hủy = không lưu. Chỉ đổi số lượng, tên, bật-tắt, VIP, ngày thì không hỏi mã. Mã nằm ở đầu file `admin/pin.js` (`PIN_TYLE`). | Trình duyệt admin (chốt chặn bấm nhầm, chưa phải chặn cứng ở máy chủ) |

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

## I. Lượt treo (đua xong, khách chưa chia sẻ / chưa nhập SĐT)
| Mã | Quy tắc | Ai đảm bảo |
|---|---|---|
| I1 | Đua xong mà chưa chia sẻ Facebook / chưa nhập SĐT: kết quả được **LƯU trên máy khách** (localStorage `dc_pend`, tối đa 30 ngày). Tải lại / mở lại trang vẫn hiện màn nhận quà. Lượt này vẫn giữ chỗ kho, KHÔNG tự hết hạn. | Máy khách + Kiểm tra |
| I2 | Nút **TRAO QUÀ** chỉ xuất hiện khi khách đã chia sẻ Facebook, hoặc nhập SĐT hợp lệ, hoặc nhập 999. | Hệ thống |
| I3 | Không có SĐT/Facebook: nhập **999** vào ô SĐT, **để trống Họ tên** → ghi nhận (tên "Khách không SĐT") và hiện nút TRAO QUÀ. Cần dán lại Code.gs. | Hệ thống |
| I4 | Nhân viên đối chiếu hóa đơn thật trước khi bấm TRAO QUÀ (chốt chặn chống số hóa đơn bịp). | **Nhân viên** |

## Kết quả kiểm chứng (31/31 đạt trên bộ giả lập Code.gs – chưa chạy trên Google Sheet thật)
Chạy lại: `node tests/sim.js` trong repo `vongquay`.
- 20.000 lượt đua với 6 giải: tỷ lệ thực tế lệch ≤0,13 điểm % so với trọng số.
- Hết kho: mỗi giải ra đúng bằng số kho, lượt kế tiếp báo hết quà; giải tắt/tỷ lệ 0 không bao giờ trúng.
- VIP: đúng 3/ngày, sang ngày mở lại, quá NgayKT = 0.
- Hóa đơn trùng (hoa/thường, khoảng trắng, khác cửa hàng) bị chặn; kho chỉ trừ khi trao; trao 2 lần bị chặn.

## Đã chốt (Giang)
- Đúng 159.000đ vẫn được đua.
- Lượt đua bỏ dở lưu trên máy khách; chia sẻ hoặc nhập SĐT (hoặc 999 + tên trống) mới hiện nút TRAO QUÀ.
- Số hóa đơn bịp: nhân viên kiểm hóa đơn thật rồi mới bấm TRAO QUÀ.
- Quà thường hay VIP, tồn = 0 → tỷ lệ 0%.

## Rủi ro còn lại
1. Số tiền hóa đơn không được kiểm (A2): nhân viên kiểm tay.
2. Lượt treo mà khách không bao giờ mở lại vẫn giữ 1 suất kho (không tự nhả).
3. Số hóa đơn trùng kiểm trên TOÀN hệ thống (A3): có thể chặn oan nếu mỗi cửa hàng đánh số riêng.
4. Quà thường không có giới hạn ngày (E3): muốn giới hạn phải tích VIP.
5. Đổi tỷ lệ/kho không có nhật ký thay đổi.
6. Xóa dữ liệu trình duyệt / ẩn danh thì mất lượt treo trên máy khách (suất vẫn giữ kho).
7. Mã bảo mật sửa tỷ lệ (C5) chỉ kiểm ở trình duyệt, mã nằm trong file JS công khai của repo: người rành kỹ thuật vẫn gọi thẳng máy chủ để đổi tỷ lệ được. Muốn chặn cứng phải kiểm mã trong `savePrize` của Code.gs (repo `vongquay`).

## Còn cần Giang chốt
- Giải nào tích VIP, giới hạn mấy suất/ngày? Trọng số 6 giải?
- Số hóa đơn trùng: toàn hệ thống hay từng cửa hàng?
