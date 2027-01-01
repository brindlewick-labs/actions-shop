// actions-shop: price helpers used by every lab
function lineTotal(price, qty) {
  if (qty < 0) throw new Error('quantity cannot be negative');
  return Math.round(price * qty * 100) / 100;
}
function orderTotal(lines) {
  return lines.reduce((sum, l) => sum + lineTotal(l.price, l.qty), 0);
}
module.exports = { lineTotal, orderTotal };
// CI runs on every push to main
