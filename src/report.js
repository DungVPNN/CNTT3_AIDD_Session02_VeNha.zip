/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = `${y}-${m}-${d}`;
  const counts = {};
  for (const task of tasks) {
    if (!task || task.done === true) continue;
    const due = task.due;
    if (typeof due !== 'string' || due.trim() === '') continue;
    if (due.trim() < today) {
      const raw = typeof task.assignee === 'string' ? task.assignee.trim() : '';
      const name = raw === '' ? 'Chưa giao' : raw;
      counts[name] = (counts[name] || 0) + 1;
    }
  }
  return counts;
}
module.exports = { countOverdueByAssignee };
