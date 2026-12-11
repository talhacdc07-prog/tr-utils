// Turkce metin, kimlik ve banka dogrulama yardimcilari. Bagimlilik yok.

export const upper = (s) => s.toLocaleUpperCase('tr-TR');
export const lower = (s) => s.toLocaleLowerCase('tr-TR');

const MAP = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };
export function slugify(s) {
  return lower(s).replace(/[çğıöşü]/g, (c) => MAP[c])
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// T.C. kimlik no: 11 hane, ilk hane 0 degil, 10. ve 11. hane kontrol basamagi.
export function isTCKN(v) {
  const s = String(v);
  if (!/^[1-9]\d{10}$/.test(s)) return false;
  const d = [...s].map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  if (((odd * 7 - even) % 10 + 10) % 10 !== d[9]) return false;
  return d.slice(0, 10).reduce((a, b) => a + b, 0) % 10 === d[10];
}

// IBAN mod 97 (ISO 13616). TR IBAN 26 karakter.
export function isIBAN(v, country = 'TR') {
  const s = String(v).replace(/\s+/g, '').toUpperCase();
  if (!s.startsWith(country) || (country === 'TR' && s.length !== 26)) return false;
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return false;
  const n = (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, (c) => c.charCodeAt(0) - 55);
  let r = 0;
  for (const ch of n) r = (r * 10 + Number(ch)) % 97;
  return r === 1;
}

// 05xx, 5xx, +90 5xx bicimlerini "+90 5xx xxx xx xx" yapar; gecersizse null.
export function formatPhone(v) {
  let d = String(v).replace(/\D/g, '');
  if (d.startsWith('90')) d = d.slice(2);
  if (d.startsWith('0')) d = d.slice(1);
  if (!/^5\d{9}$/.test(d)) return null;
  return `+90 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
}
