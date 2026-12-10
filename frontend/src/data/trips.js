/* Filter chips. `id` must match a value in a trip's `tags` (except "all" and "under50k"). */
export const tripFilters = [
  { id: "all", label: "All trips" },
  { id: "best", label: "Best sellers", emoji: "🔥" },
  { id: "festivals", label: "Festivals", emoji: "🎉" },
  { id: "international", label: "International" },
  { id: "india", label: "India" },
  { id: "founder", label: "Founder-hosted", emoji: "⭐" },
  { id: "long-weekend", label: "Long weekend" },
  { id: "backpacking", label: "Backpacking" },
  { id: "treks", label: "Treks & biking" },
  { id: "under50k", label: "Under ₹50K" },
];

const GST = "per person + 5% GST";
const TCS = "per person + 5% GST + 2% TCS"; // international trips

/* SAMPLE DATA. Put images in public/trips/. Add a trip by adding one object.
   date: YYYY-MM-DD | oldPrice: optional (shows strike-through + "Save" badge)
   moreDates: extra departures | isNew: shows "New" instead of rating */
export const trips = [
  { slug: "russia-winter", title: "Russia in Winter: Moscow, Murmansk Northern Lights & St Petersburg",
    date: "2027-01-14", moreDates: 0, days: 9, rating: 4.9, reviews: 20, price: 174999, oldPrice: 200999, tax: TCS,
    tags: ["best", "international"], images: ["/trips/russia-1.jpg", "/trips/russia-2.jpg", "/trips/russia-3.jpg"] },
  { slug: "north-vietnam", title: "The North Vietnam Route",
    date: "2027-01-18", moreDates: 2, days: 11, rating: 4.9, reviews: 100, price: 95999, oldPrice: 101999, tax: TCS,
    tags: ["international", "backpacking"], images: ["/trips/vietnam-1.jpg"] },
  { slug: "mizoram-unexplored", title: "Mizoram Unexplored: 7 Days of Hills, Waterfalls & Village Life",
    date: "2027-01-22", moreDates: 2, days: 7, rating: 4.9, reviews: 100, price: 26999, oldPrice: 28999, tax: GST,
    tags: ["india", "treks", "founder"], images: ["/trips/mizoram-1.jpg"] },
  { slug: "bhutan-road-trip", title: "7 Days Bhutan Road Trip: Thimphu, Punakha & Paro",
    date: "2027-01-23", moreDates: 1, days: 7, isNew: true, price: 34999, tax: TCS,
    tags: ["international"], images: ["/trips/bhutan-1.jpg"] },
  { slug: "spiti-winter", title: "Spiti Valley Winter Expedition",
    date: "2027-01-28", moreDates: 3, days: 8, rating: 4.8, reviews: 64, price: 22999, oldPrice: 24999, tax: GST,
    tags: ["india", "treks", "founder"], images: ["/trips/spiti-1.jpg"] },
  { slug: "meghalaya-long-weekend", title: "Meghalaya Long Weekend: Living Root Bridges & Dawki",
    date: "2027-02-12", moreDates: 4, days: 5, rating: 4.9, reviews: 88, price: 18999, tax: GST,
    tags: ["india", "long-weekend", "best"], images: ["/trips/meghalaya-1.jpg"] },
  { slug: "bali-escape", title: "Bali Beach & Culture Escape",
    date: "2027-02-20", moreDates: 2, days: 6, rating: 4.8, reviews: 150, price: 54999, oldPrice: 59999, tax: TCS,
    tags: ["international", "best"], images: ["/trips/bali-1.jpg"] },
  { slug: "holi-vrindavan", title: "Holi in Mathura & Vrindavan",
    date: "2027-03-02", moreDates: 0, days: 4, rating: 4.7, reviews: 40, price: 9999, tax: GST,
    tags: ["india", "festivals", "long-weekend"], images: ["/trips/holi-1.jpg"] },
];