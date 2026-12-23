const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=85`;
export const hero = photo("photo-1506157786151-b8491531f063");
export const about = photo("photo-1492691527719-9d1e07e534b4");
export const services = [
  {
    name: "Photography",
    desc: "Capturing moments through stunning photography and video.",
    image: photo("photo-1516035069371-29a1b244cc32"),
  },
  {
    name: "Videography",
    desc: "Transforming visions into unforgettable cinematic experiences.",
    image: photo("photo-1492619375914-88005aa9e8fb"),
  },
  {
    name: "Live streaming",
    desc: "Crafting lasting memories through expert editing and design.",
    image: photo("photo-1505373877841-8d25f7d46678"),
  },
  {
    name: "Cinematography",
    desc: "Bringing your stories to life with creativity and precision.",
    image: photo("photo-1485846234645-a62644f84728"),
  },
];
export const work = [
  {
    name: "Live experiences",
    type: "Event coverage",
    image: photo("photo-1540575467063-178a50c2df87"),
  },
  {
    name: "Moments of connection",
    type: "Wedding photography",
    image: photo("photo-1519741497674-611481863552"),
  },
  {
    name: "Stories with impact",
    type: "Creative production",
    image: photo("photo-1486406146926-c627a92ad1ab"),
  },
];
