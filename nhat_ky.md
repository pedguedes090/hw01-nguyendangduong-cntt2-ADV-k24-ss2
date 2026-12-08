# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 0d39f41 | Hỏi trước (Manual) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus ở src/filters.js (8 thêm 1 bỏ, tệp khác không đổi); 3 test phần A qua, test cũ vẫn qua; node -e: ' Done ' ra T3, không truyền/null/số 1 ra đủ 6 việc trong mảng mới (khác mảng gốc), '  ACTIVE  ' ra T1,T2,T4,T5,T6, done 'false' và 1 và thiếu trường đều tính chưa xong |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Trong src/filters.js, hoàn thành hàm filterByStatus(tasks, status): trả một mảng MỚI giữ thứ tự gốc. status 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong; một việc đã xong khi và chỉ khi done === true (false, không có trường done, chuỗi 'false', số 1 đều là chưa xong). Chuỗi status bỏ khoảng trắng hai đầu và không phân biệt hoa thường (' Done ' như 'done'); giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì trả mọi việc, không báo lỗi. Không đổi danh sách hay việc truyền vào, không sửa tệp nào ngoài src/filters.js.
