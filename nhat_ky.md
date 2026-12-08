# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 0d39f41 | Hỏi trước (Manual) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus ở src/filters.js (8 thêm 1 bỏ, tệp khác không đổi); 3 test phần A qua, test cũ vẫn qua; node -e: ' Done ' ra T3, không truyền/null/số 1 ra đủ 6 việc trong mảng mới (khác mảng gốc), '  ACTIVE  ' ra T1,T2,T4,T5,T6, done 'false' và 1 và thiếu trường đều tính chưa xong |
| 2 | B | 0900e31 | Hỏi trước (Manual) | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm 3 hàm phụ và thân countOverdueByAssignee ở src/report.js (42 thêm 1 bỏ); 2 test phần B qua, test cũ và phần A vẫn qua; node -e: hai ví dụ của đề đúng; 07/12 lúc 00:00 và 23:59 chưa tính T2, 08/12 00:00 đã tính; hạn '', thiếu due, '2026-13-01', '05/12/2026', '2026-02-30' không tính; done 'false'/1/thiếu trường vẫn được đếm; now null/undefined/'abc'/Invalid Date/NaN ném đúng 'Thời điểm không hợp lệ'; chạy lại với TZ=GMT-5, GMT+9, UTC: cùng thời điểm Date.UTC(2026,11,7,18,30) cho kết quả theo ngày giờ máy tương ứng, hạn 2026-12-07 không bị lùi ngày ở múi giờ âm (do hạn được dựng bằng thành phần giờ máy, không đi qua UTC) |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Trong src/filters.js, hoàn thành hàm filterByStatus(tasks, status): trả một mảng MỚI giữ thứ tự gốc. status 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong; một việc đã xong khi và chỉ khi done === true (false, không có trường done, chuỗi 'false', số 1 đều là chưa xong). Chuỗi status bỏ khoảng trắng hai đầu và không phân biệt hoa thường (' Done ' như 'done'); giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì trả mọi việc, không báo lỗi. Không đổi danh sách hay việc truyền vào, không sửa tệp nào ngoài src/filters.js.

### Lượt 2

Trong src/report.js, hoàn thành hàm countOverdueByAssignee(tasks, now) trả một đối tượng: khóa là tên người phụ trách (đã bỏ khoảng trắng hai đầu; null, chuỗi rỗng, thiếu trường hoặc trống sau trim ghi là 'Chưa giao'), giá trị là số việc quá hạn của người đó tại thời điểm now. Việc quá hạn là việc chưa xong (done !== true) và hạn due dạng YYYY-MM-DD trước NGÀY của now theo giờ máy; hạn đúng hôm nay chưa quá hạn; hạn null, chuỗi rỗng, thiếu trường due không tính. Chỉ ghi người có ít nhất 1 việc quá hạn; không ai thì trả {}. Dùng đúng now được truyền vào để kết quả đúng ở mọi múi giờ của máy. now không phải một ngày giờ hợp lệ thì ném Error('Thời điểm không hợp lệ'). Không đổi danh sách hay việc truyền vào, không sửa tệp nào ngoài src/report.js.
