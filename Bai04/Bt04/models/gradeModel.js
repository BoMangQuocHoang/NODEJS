/**
 * Kiểm tra dữ liệu đầu vào, tính điểm trung bình theo trọng số 20% - 30% - 50%
 * và xếp loại học tập (v2.0 - bổ sung điểm chữ, hệ 4.0 và vòng tròn GPA).
 */
function parseAndValidateScore(rawValue, label) {
  if (rawValue === undefined || rawValue === null || String(rawValue).trim() === '') {
    const err = new Error(`Vui lòng nhập ${label}.`);
    err.status = 400;
    throw err;
  }

  const num = Number(String(rawValue).trim().replace(',', '.'));
  if (Number.isNaN(num)) {
    const err = new Error(`${label} ("${rawValue}") phải là một số hợp lệ.`);
    err.status = 400;
    throw err;
  }

  if (num < 0 || num > 10) {
    const err = new Error(`${label} (${num}) phải nằm trong khoảng từ 0 đến 10.`);
    err.status = 400;
    throw err;
  }

  return num;
}

function classifyRank(avg) {
  if (avg >= 9.0) return { label: 'Xuất sắc', code: 'excellent', letter: 'A+', gpa4: '4.0' };
  if (avg >= 8.5) return { label: 'Giỏi', code: 'good', letter: 'A', gpa4: '3.8' };
  if (avg >= 8.0) return { label: 'Giỏi', code: 'good', letter: 'A-', gpa4: '3.5' };
  if (avg >= 7.0) return { label: 'Khá', code: 'fair', letter: 'B', gpa4: '3.0' };
  if (avg >= 6.5) return { label: 'Khá', code: 'fair', letter: 'B-', gpa4: '2.7' };
  if (avg >= 5.5) return { label: 'Trung bình', code: 'average', letter: 'C', gpa4: '2.0' };
  if (avg >= 5.0) return { label: 'Trung bình', code: 'average', letter: 'D+', gpa4: '1.5' };
  return { label: 'Yếu', code: 'poor', letter: 'F', gpa4: '0.0' };
}

function getInitials(name) {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SV';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function calculateGrade({ fullName, regularScore, midtermScore, finalScore }) {
  const cleanName = (fullName || '').trim();
  if (!cleanName) {
    const err = new Error('Vui lòng nhập họ và tên sinh viên.');
    err.status = 400;
    throw err;
  }

  const tx = parseAndValidateScore(regularScore, 'Điểm thường xuyên (20%)');
  const gk = parseAndValidateScore(midtermScore, 'Điểm giữa kỳ (30%)');
  const ck = parseAndValidateScore(finalScore, 'Điểm cuối kỳ (50%)');

  const regularWeighted = Number((tx * 0.2).toFixed(2));
  const midtermWeighted = Number((gk * 0.3).toFixed(2));
  const finalWeighted = Number((ck * 0.5).toFixed(2));

  // Trọng số: 20% thường xuyên + 30% giữa kỳ + 50% cuối kỳ
  const average = Number((tx * 0.2 + gk * 0.3 + ck * 0.5).toFixed(2));
  const rank = classifyRank(average);

  const circumference = 289.03; // 2 * pi * 46
  const ringDashOffset = Number((circumference * (1 - average / 10)).toFixed(2));

  return {
    fullName: cleanName,
    initials: getInitials(cleanName),
    regularScore: tx,
    midtermScore: gk,
    finalScore: ck,
    regularWeighted,
    midtermWeighted,
    finalWeighted,
    percent: Math.min(100, Math.max(0, average * 10)),
    ringCircumference: circumference,
    ringDashOffset,
    average,
    rank
  };
}

module.exports = {
  calculateGrade,
  classifyRank
};
