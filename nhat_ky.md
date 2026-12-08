# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `8d45ef5` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A qua, 2 test cũ của `overdue` và test render/tasks vẫn qua; thử `' Done '` ra T3, còn `undefined`, `null`, số đều ra đủ 6 việc; mảng gốc vẫn 6 việc và trả về mảng mới. |

## Yêu cầu đã gửi

### Lượt 1

Trong repo `todo-sprint`, chỉ sửa tệp `src/filters.js`. Cài đặt hàm `filterByStatus(tasks, status)` theo đúng quy ước:

- Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, không có trường `done`, chuỗi `'false'`, số `1`) là chưa xong.
- `status` bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường: `'all'` trả mọi việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong. Giá trị khác ba giá trị trên (kể cả không truyền, `null`, số) thì trả mọi việc, không báo lỗi.
- Luôn trả một mảng mới, giữ nguyên thứ tự; không đổi danh sách hay việc truyền vào.
- Không sửa tệp nào khác, không cài thêm gói.

Sau khi làm xong, chạy `npm test` và báo lại các tệp đã đổi.
