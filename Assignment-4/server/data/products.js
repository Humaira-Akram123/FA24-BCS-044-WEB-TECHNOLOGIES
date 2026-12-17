// Seed data (replaces Assignment 3's products.json). Served by GET /api/products.
module.exports = [
  { id: 1, name: "Blaze Men",     price: 2400, oldPrice: 2900, image: "images/Blaze_Men.png" },
  {
    id: 2, name: "Young Lady", price: 2999, oldPrice: 3500, image: "images/Young_Lady.png",
    description: [
      "Young Lady is bright, pretty and easy to love. Citrus, mandarin and peony open fresh and sparkling, rose and osmanthus bring a soft floral heart, and sandalwood, patchouli and a hint of pink pepper give it a warm, grown-up finish.",
      "Playful but never childish. Made for feeling put-together on an ordinary Tuesday, not just on special occasions.",
    ],
    notes: { top: "Citrus, Peony, Mandarin", heart: "Rose, Osmanthus", base: "Patchouli, Pink Pepper, Sandalwood" },
    bestFor: "Office, daytime, everyday wear",
    tagline: "For fans of light, fresh designer florals.",
  },
  { id: 3, name: "Millionaire",   price: 2800, oldPrice: 3400, image: "images/Millionaire.png" },
  { id: 4, name: "Seven Springs", price: 3300, oldPrice: 4200, image: "images/Seven_Springs.png" },
];
