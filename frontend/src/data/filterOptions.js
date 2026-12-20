export const filterOptions = [
  {
    id: "destination",
    label: "Destination",
    type: "radio",
    defaultValue: "all",
    options: [
      { label: "All destinations", value: "all" },
      { label: "International", value: "international" },
      { label: "Domestic (India)", value: "domestic" },
    ],
  },

  {
    id: "priceRange",
    label: "Price Range",
    type: "price",
    options: [
      { label: "Under ₹20,000", value: "under-20000" },
      { label: "₹20,000 – ₹50,000", value: "20000-50000" },
      { label: "₹50,000 – ₹1,00,000", value: "50000-100000" },
      { label: "₹1,00,000+", value: "100000-plus" },
    ],
    min: 0,
    max: 300000,
  },

  {
    id: "rating",
    label: "Rating",
    type: "radio",
    defaultValue: "all",
    options: [
      { label: "Any rating", value: "all" },
      { label: "4.5 & above", value: "4.5" },
      { label: "4.0 & above", value: "4.0" },
      { label: "3.5 & above", value: "3.5" },
    ],
  },

  {
    id: "travelMonth",
    label: "Travel Month",
    type: "chips",
    options: [
      { label: "Jan", value: "1" },
      { label: "Feb", value: "2" },
      { label: "Mar", value: "3" },
      { label: "Apr", value: "4" },
      { label: "May", value: "5" },
      { label: "Jun", value: "6" },
      { label: "Jul", value: "7" },
      { label: "Aug", value: "8" },
      { label: "Sep", value: "9" },
      { label: "Oct", value: "10" },
      { label: "Nov", value: "11" },
      { label: "Dec", value: "12" },
    ],
  },

  {
    id: "packageType",
    label: "Package Type",
    type: "radio",
    defaultValue: "all",
    options: [
      { label: "All packages", value: "all" },
      { label: "Customizable", value: "customizable" },
      { label: "Fixed departures", value: "fixed" },
    ],
  },

  {
    id: "tripStyle",
    label: "Trip Style",
    type: "checkbox",
    visibleCount: 6,
    options: [
      { label: "Honeymoon", value: "honeymoon" },
      { label: "Group", value: "group" },
      { label: "Customizable", value: "customizable" },
      { label: "Couples", value: "couples" },
      { label: "Luxury", value: "luxury" },
      { label: "Adventure", value: "adventure" },
    ],
  },

  {
    id: "continent",
    label: "Continent",
    type: "checkbox",
    options: [
      { label: "Asia", value: "asia" },
      { label: "Europe", value: "europe" },
      { label: "North America", value: "north-america" },
      { label: "South America", value: "south-america" },
      { label: "Africa", value: "africa" },
      { label: "Australia", value: "australia" },
    ],
  },

  {
    id: "country",
    label: "Country",
    type: "checkbox",
    options: [
      { label: "India", value: "india" },
      { label: "Thailand", value: "thailand" },
      { label: "Indonesia", value: "indonesia" },
      { label: "Maldives", value: "maldives" },
      { label: "Sri Lanka", value: "sri-lanka" },
    ],
  },

  {
    id: "activities",
    label: "Activities",
    type: "checkbox",
    visibleCount: 6,
    options: [
      { label: "Honeymoon", value: "honeymoon" },
      { label: "Experiential", value: "experiential" },
      { label: "Nightlife", value: "nightlife" },
      { label: "Mountain", value: "mountain" },
      { label: "Snow", value: "snow" },
      { label: "Snorkeling", value: "snorkeling" },
    ],
  },

  {
    id: "ageGroup",
    label: "Age Group",
    type: "checkbox",
    options: [
      { label: "18–25", value: "18-25" },
      { label: "26–35", value: "26-35" },
      { label: "36–45", value: "36-45" },
      { label: "46–55", value: "46-55" },
      { label: "55+", value: "55-plus" },
      { label: "Family Friendly", value: "family-friendly" },
    ],
  },

  {
    id: "difficulty",
    label: "Difficulty",
    type: "checkbox",
    options: [
      { label: "Easy", value: "easy" },
      { label: "Moderate", value: "moderate" },
      { label: "Challenging", value: "challenging" },
      { label: "Difficult", value: "difficult" },
      { label: "Expert", value: "expert" },
    ],
  },
];