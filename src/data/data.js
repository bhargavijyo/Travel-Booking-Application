export const destinations = [
  {
    id: "goa",
    name: "Goa",
    country: "India",
    category: "Beach",
    priceFrom: 6999,
    rating: 4.8,
    days: "4 Days / 3 Nights",
    image: "/images/goa.jpg",
    description: "Relax on golden beaches, enjoy local seafood, explore Portuguese heritage and experience Goa's vibrant nightlife.",
    bestTime: "November - February",
    attractions: ["Baga Beach", "Fort Aguada", "Dudhsagar Falls", "Panaji"],
    coordinates: { lat: 15.4909, lon: 73.8278 }
  },
  {
    id: "kerala",
    name: "Kerala",
    country: "India",
    category: "Nature",
    priceFrom: 8999,
    rating: 4.9,
    days: "5 Days / 4 Nights",
    image: "/images/kerala.jpg",
    description: "Discover peaceful backwaters, lush hills, Ayurvedic experiences and beautiful coastal villages in God's Own Country.",
    bestTime: "October - March",
    attractions: ["Alleppey", "Munnar", "Varkala", "Thekkady"],
    coordinates: { lat: 9.4981, lon: 76.3388 }
  },
  {
    id: "jaipur",
    name: "Jaipur",
    country: "India",
    category: "Heritage",
    priceFrom: 7499,
    rating: 4.7,
    days: "4 Days / 3 Nights",
    image: "/images/jaipur.jpg",
    description: "Walk through royal palaces, colorful markets and magnificent forts in India's famous Pink City.",
    bestTime: "October - March",
    attractions: ["Amber Fort", "Hawa Mahal", "City Palace", "Jal Mahal"],
    coordinates: { lat: 26.9124, lon: 75.7873 }
  },
  {
    id: "manali",
    name: "Manali",
    country: "India",
    category: "Adventure",
    priceFrom: 9999,
    rating: 4.8,
    days: "5 Days / 4 Nights",
    image: "/images/manali.jpg",
    description: "Enjoy mountain views, scenic valleys, adventure activities and cozy stays in the Himalayas.",
    bestTime: "March - June",
    attractions: ["Solang Valley", "Rohtang Pass", "Old Manali", "Hadimba Temple"],
    coordinates: { lat: 32.2396, lon: 77.1887 }
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    country: "India",
    category: "City",
    priceFrom: 5999,
    rating: 4.6,
    days: "3 Days / 2 Nights",
    image: "/images/hyderabad.jpg",
    description: "Experience historic monuments, delicious cuisine, modern shopping districts and the city's unique culture.",
    bestTime: "October - February",
    attractions: ["Charminar", "Golconda Fort", "Hussain Sagar", "Ramoji Film City"],
    coordinates: { lat: 17.385, lon: 78.4867 }
  },
  {
    id: "udaipur",
    name: "Udaipur",
    country: "India",
    category: "Romantic",
    priceFrom: 8499,
    rating: 4.9,
    days: "4 Days / 3 Nights",
    image: "/images/udaipur.jpg",
    description: "Enjoy romantic lake views, royal architecture and memorable sunsets in the City of Lakes.",
    bestTime: "September - March",
    attractions: ["Lake Pichola", "City Palace", "Jag Mandir", "Sajjangarh"],
    coordinates: { lat: 24.5854, lon: 73.7125 }
  }
];

export const hotels = [
  {
    id: "goa-sea-breeze",
    name: "Sea Breeze Resort",
    destinationId: "goa",
    location: "Calangute, Goa",
    category: "Beach Resort",
    price: 4500,
    rating: 4.7,
    rooms: ["Deluxe Room", "Sea View Room", "Suite"],
    amenities: ["Pool", "Breakfast", "Wi-Fi", "Airport Transfer"],
    image: "/images/goa-sea-breeze.jpg"
  },
  {
    id: "goa-palm-retreat",
    name: "Palm Retreat Goa",
    destinationId: "goa",
    location: "Candolim, Goa",
    category: "Luxury",
    price: 6200,
    rating: 4.8,
    rooms: ["Garden Room", "Premium Room", "Suite"],
    amenities: ["Pool", "Spa", "Breakfast", "Wi-Fi"],
    image: "/images/goa-palm-retreat.jpg"
  },
  {
    id: "kerala-backwater",
    name: "Backwater Haven",
    destinationId: "kerala",
    location: "Alleppey, Kerala",
    category: "Backwater Stay",
    price: 5200,
    rating: 4.9,
    rooms: ["Lake View", "Premium", "Villa"],
    amenities: ["Boat Ride", "Breakfast", "Wi-Fi", "Ayurveda"],
    image: "/images/kerala-backwater.jpg"
  },
  {
    id: "kerala-hill-view",
    name: "Misty Hills Resort",
    destinationId: "kerala",
    location: "Munnar, Kerala",
    category: "Mountain Resort",
    price: 4800,
    rating: 4.7,
    rooms: ["Valley Room", "Cottage", "Suite"],
    amenities: ["Breakfast", "Campfire", "Wi-Fi", "Parking"],
    image: "/images/kerala-hill-view.jpg"
  },
  {
    id: "jaipur-palace",
    name: "Royal Pink Palace",
    destinationId: "jaipur",
    location: "Amer Road, Jaipur",
    category: "Heritage",
    price: 5600,
    rating: 4.8,
    rooms: ["Heritage Room", "Royal Room", "Suite"],
    amenities: ["Pool", "Breakfast", "Cultural Show", "Wi-Fi"],
    image: "/images/jaipur-palace.jpg"
  },
  {
    id: "manali-snow",
    name: "Snow Valley Lodge",
    destinationId: "manali",
    location: "Old Manali",
    category: "Mountain Lodge",
    price: 3900,
    rating: 4.6,
    rooms: ["Mountain Room", "Family Room", "Cottage"],
    amenities: ["Breakfast", "Bonfire", "Parking", "Wi-Fi"],
    image: "/images/manali-snow.jpg"
  }
];

export const categories = ["All", "Beach", "Nature", "Heritage", "Adventure", "City", "Romantic"];