/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const raw = typeof current === 'string' ? current.trim().toLowerCase() : '';
  const key = ['all', 'active', 'done'].includes(raw) ? raw : 'all';
  const tabs = [
    ['all', `Tất cả (${tasks.length})`],
    ['active', `Đang làm (${tasks.filter(t => t.done !== true).length})`],
    ['done', `Đã xong (${tasks.filter(t => t.done === true).length})`],
  ];
  return tabs.map(([k, text]) => (k === key ? `[${text}]` : text)).join(' · ');
}
module.exports = { renderTabs };
