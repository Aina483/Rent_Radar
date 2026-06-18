export const localities = [
  { id: "sec29", name: "Sector 29", city: "Gurgaon", lat: 28.4674, lng: 77.0353, score: 87, metro: 0.4, safety: 92, food: 88, connectivity: 85 },
  { id: "sec14", name: "Sector 14", city: "Gurgaon", lat: 28.4744, lng: 77.0267, score: 79, metro: 0.8, safety: 80, food: 75, connectivity: 82 },
  { id: "dlf4",  name: "DLF Phase 4", city: "Gurgaon", lat: 28.4595, lng: 77.0817, score: 91, metro: 0.3, safety: 94, food: 90, connectivity: 93 },
  { id: "sush",  name: "Sushant Lok", city: "Gurgaon", lat: 28.4521, lng: 77.0716, score: 83, metro: 0.6, safety: 86, food: 84, connectivity: 80 },
  { id: "golf",  name: "Golf Course Rd", city: "Gurgaon", lat: 28.4471, lng: 77.1000, score: 94, metro: 0.2, safety: 96, food: 93, connectivity: 95 },
  { id: "udyog", name: "Udyog Vihar", city: "Gurgaon", lat: 28.4998, lng: 77.0834, score: 72, metro: 1.2, safety: 74, food: 70, connectivity: 77 },
];

const types = ["1BHK", "2BHK", "Studio", "PG"];
const furnishing = ["Fully Furnished", "Semi-Furnished", "Unfurnished"];
const amenitiesList = ["AC", "WiFi", "Parking", "Gym", "Security", "Power Backup", "Laundry", "Balcony"];

function pick(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

let seed = 42;
function rand(min, max) {
  seed = (seed * 16807 + 0) % 2147483647;
  return min + (seed % (max - min + 1));
}

export const listings = Array.from({ length: 36 }, (_, i) => {
  const loc = localities[i % localities.length];
  const type = types[rand(0, 3)];
  const baseRent = type === "Studio" ? 8000 : type === "PG" ? 6000 : type === "1BHK" ? 12000 : 18000;
  const rent = baseRent + rand(-2000, 4000);
  return {
    id: `listing-${i + 1}`,
    title: `${furnishing[rand(0, 2)]} ${type} in ${loc.name}`,
    type,
    locality: loc.id,
    localityName: loc.name,
    rent,
    deposit: rent * rand(2, 3),
    furnishing: furnishing[rand(0, 2)],
    amenities: pick(amenitiesList, rand(3, 6)),
    area: rand(250, 900),
    floor: rand(1, 12),
    totalFloors: rand(6, 18),
    available: rand(0, 1) === 1,
    postedDays: rand(1, 30),
    images: [
      `https://picsum.photos/seed/${i * 3 + 1}/600/400`,
      `https://picsum.photos/seed/${i * 3 + 2}/600/400`,
      `https://picsum.photos/seed/${i * 3 + 3}/600/400`,
    ],
    lat: loc.lat + (rand(-50, 50) / 10000),
    lng: loc.lng + (rand(-50, 50) / 10000),
    rating: (3.5 + rand(0, 15) / 10).toFixed(1),
  };
});
