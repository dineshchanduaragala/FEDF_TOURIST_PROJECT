// src/api/api.js
// mock API and data
export const users = [
  // password is plaintext here for demo only - do NOT do this in production
  { id: 1, username: "alice", password: "alice123", role: "tourist" },
  { id: 2, username: "bob", password: "bob123", role: "guide" },
  { id: 3, username: "admin", password: "admin123", role: "admin" }
];

export const homestays = [
  {
    id: 1,
    title: "Peaceful Hillside Homestay",
    location: "Ooty, Tamil Nadu",
    price: 2500,
    rating: 4.7,
    image:
      "https://res.cloudinary.com/voyehomes/image/upload/w_1280,f_auto,c_scale/v1743521573/property/143/image/f040a8f0-11ec-4a8c-ba8a-7ce81be87fd5.jpg"
  },
  {
    id: 2,
    title: "Beachside Paradise",
    location: "Goa",
    price: 3200,
    rating: 4.5,
    image:
      "https://www.bogmallobeachresort.com/wp-content/themes/resort/images/bogmallo-01.jpg"
  }
];

export const attractions = [
  {
    id: 1,
    name: "Botanical Garden",
    location: "Ooty",
    description: "Beautiful garden with rare plants and flowers.",
    image:
      "https://img.mathrubhumi.com/view/acePublic/alias/contentid/1jy2liuxoht59hjl2st/0/ooty-botanical-garden.webp"
  },
  {
    id: 2,
    name: "Baga Beach",
    location: "Goa",
    description: "Popular beach known for nightlife and water sports.",
    image:
      "https://s7ap1.scene7.com/is/image/incredibleindia/baga-beach-goa-goa-baga-beach-3-attr-hero"
  }
];

// Bookings: simple mock structure connecting tourist -> homestay/guide
export const bookings = [
  { id: 1, homestayId: 1, guestName: "alice", nights: 3, guideId: 2, status: "upcoming" },
  { id: 2, homestayId: 2, guestName: "alice", nights: 2, guideId: null, status: "completed" }
];
