export const SKU_LABELS = {
  'SKU-FG-0009-case': 'Original 6-Pack',
  'SKU-FG-0014': 'Original 2-Pack',
  'SKU-FG-0009': 'Original Single',
  'SKU-FG-0013': 'Mix 2-Pack',
  'SKU-FG-0010-case': 'Chocolate 6-Pack',
  'SKU-FG-0017': 'Chocolate 2-Pack',
  'SKU-FG-0010': 'Chocolate Single',
};

export const SKU_COLORS = {
  'SKU-FG-0009-case': '#1a73e8',
  'SKU-FG-0014': '#fbae17',
  'SKU-FG-0009': '#00897b',
  'SKU-FG-0013': '#d81b60',
  'SKU-FG-0010-case': '#3e2723',
  'SKU-FG-0017': '#e53935',
  'SKU-FG-0010': '#6200ea',
};

export const SKU_ORDER = [
  'SKU-FG-0009-case',
  'SKU-FG-0014',
  'SKU-FG-0009',
  'SKU-FG-0013',
  'SKU-FG-0010-case',
  'SKU-FG-0017',
  'SKU-FG-0010',
];

export const BRAND = {
  purple: '#251174',
  gold: '#fbae17',
};

export const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function fmtMonth(ym) {
  if (!ym) return '';
  const [year, mon] = ym.split('-');
  return `${MONTHS_SHORT[parseInt(mon, 10) - 1]} ${year}`;
}

export function fmtUSD(n) {
  return '$' + Number(n).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function fmtNum(n) {
  return Number(n).toLocaleString('en-US');
}
