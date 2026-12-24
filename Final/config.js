// Personal numbers (roll number FA24-BCS-044 -> N = 44).
// Change N here and everything below follows.
const N = 44;

module.exports = {
  N,
  P: (N % 5) + 8, // products to seed            -> 12
  S: (N % 4) + 4, // products per page           -> 4
  L: (N % 6) + 2, // "Low stock" when 0 < stock < L -> 4
};
