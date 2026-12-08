function toDate(value) {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'number') {
    const fromNumber = new Date(value);
    return Number.isNaN(fromNumber.getTime()) ? null : fromNumber;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const fromString = new Date(value);
    return Number.isNaN(fromString.getTime()) ? null : fromString;
  }
  return null;
}
function parseDue(value) {
  if (typeof value !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match === null) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const due = new Date(year, month - 1, day);
  if (due.getFullYear() !== year || due.getMonth() !== month - 1 || due.getDate() !== day) return null;
  return due;
}
function cleanName(value) {
  if (typeof value !== 'string') return 'Chưa giao';
  const name = value.trim();
  return name === '' ? 'Chưa giao' : name;
}
/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  const time = toDate(now);
  if (time === null) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const dayStart = new Date(time.getFullYear(), time.getMonth(), time.getDate());
  const result = {};
  for (const t of tasks) {
    if (t.done === true) continue;
    const due = parseDue(t.due);
    if (due === null || due.getTime() >= dayStart.getTime()) continue;
    const name = cleanName(t.assignee);
    result[name] = (result[name] || 0) + 1;
  }
  return result;
}
module.exports = { countOverdueByAssignee };
