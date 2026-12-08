# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `8d45ef5` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A qua, 2 test cũ của `overdue` và test render/tasks vẫn qua; thử `' Done '` ra T3, còn `undefined`, `null`, số đều ra đủ 6 việc; mảng gốc vẫn 6 việc và trả về mảng mới. |
| 2 | B | `2363901` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm thân hàm `countOverdueByAssignee` trong `src/report.js`; 2 test phần B qua, test phần A và test cũ vẫn qua; đã thử 00:00 và 23:59 ngày 07/12 cùng ra `{Nam: 2, 'Chưa giao': 1}`, 00:00 ngày 08/12 thêm Linh 1; now không hợp lệ ném đúng `Thời điểm không hợp lệ`; danh sách gốc không đổi. |
| 3 | C | `03e61b1` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` trong `src/tasks.js`; 3 test phần C qua, phần A/B và test cũ vẫn qua; đã thử tiêu đề thừa khoảng trắng được trim, 60 ký tự nhận còn 61 ký tự báo `Tiêu đề tối đa 60 ký tự`, null/số/rỗng báo `Tiêu đề phải là chuỗi khác rỗng`, T9 báo `Không có việc T9`; danh sách gốc không đổi sau mọi lần gọi. |
| - | D | `157e48b` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` trong `src/tabs.js` theo đúng chữ ký, không mở agent; diff chỉ thêm thân hàm; 2 test phần D qua, toàn bộ 14 test qua; thử thêm `'ACTIVE'` ra `Tất cả (6) · [Đang làm (5)] · Đã xong (1)`, current lạ/null/số chọn Tất cả, danh sách gốc không đổi. |

## Yêu cầu đã gửi

### Lượt 1

Trong repo `todo-sprint`, chỉ sửa tệp `src/filters.js`. Cài đặt hàm `filterByStatus(tasks, status)` theo đúng quy ước:

- Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, không có trường `done`, chuỗi `'false'`, số `1`) là chưa xong.
- `status` bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường: `'all'` trả mọi việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong. Giá trị khác ba giá trị trên (kể cả không truyền, `null`, số) thì trả mọi việc, không báo lỗi.
- Luôn trả một mảng mới, giữ nguyên thứ tự; không đổi danh sách hay việc truyền vào.
- Không sửa tệp nào khác, không cài thêm gói.

Sau khi làm xong, chạy `npm test` và báo lại các tệp đã đổi.

### Lượt 2

Trong repo `todo-sprint`, chỉ sửa tệp `src/report.js`. Cài đặt hàm `countOverdueByAssignee(tasks, now)`:

- Trả một object: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm `now`; chỉ có người có ít nhất 1 việc quá hạn, không ai thì trả `{}`.
- Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác là chưa xong.
- Việc quá hạn là việc chưa xong và có hạn (`due`, dạng `YYYY-MM-DD`) trước ngày của `now` theo giờ máy. Việc có hạn đúng ngày hôm nay chưa quá hạn. Hạn trống (`null`, chuỗi rỗng, không có trường `due`) không tính.
- Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (`null`, chuỗi rỗng, không có trường `assignee`) thì ghi là `'Chưa giao'`.
- Dùng đúng thời điểm `now` được truyền vào, cho kết quả đúng ở mọi múi giờ của máy. `now` không phải một ngày giờ hợp lệ thì ném lỗi `Error` với thông báo `Thời điểm không hợp lệ`.
- Không đổi danh sách hay việc truyền vào, không sửa tệp nào khác, không cài thêm gói.

Sau khi làm xong, chạy `npm test` và báo lại các tệp đã đổi.

### Lượt 3

Trong repo `todo-sprint`, chỉ sửa tệp `src/tasks.js`. Cài đặt hàm `renameTask(list, id, newTitle)`:

- Trả danh sách mới, trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên; danh sách gốc không đổi.
- Ném lỗi `Error` với đúng thông báo:
  - `newTitle` không phải chuỗi, hoặc rỗng sau khi bỏ khoảng trắng hai đầu: `Tiêu đề phải là chuỗi khác rỗng`.
  - Dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu: `Tiêu đề tối đa 60 ký tự`.
  - Không có việc mã `id`: `Không có việc T9` (chữ `Không có việc`, một khoảng trắng, rồi mã).
- Không sửa tệp nào khác, không cài thêm gói.

Sau khi làm xong, chạy `npm test` và báo lại các tệp đã đổi.
