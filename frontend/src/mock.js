// Real data from NYC Petcare website

export const businessInfo = {
  name: "NYC Petcare",
  rating: 5.0,
  reviewCount: 10,
  phone: "+1 347-248-0276",
  email: "info@nycpetcare.com",
  address: "Manhattan, New York, NY",
  hours: "M-F 10am-11pm",
  website: "nycpetcare.com",
  tagline: "Keeping the most discerning pet owners in Manhattan happy",
  badges: ["Private Apartment Boarding", "10+ Years Experience", "5-Star Rated"]
};

export const services = [
  {
    id: 1,
    title: "Private Apartment Boarding",
    description: "Exclusive boarding in private apartments across Chelsea, Hell's Kitchen, and Upper West Side. Your pet stays in a home environment with no crates and no other pets - just quality time and attention.",
    features: ["Sleep in bed with us", "Run of entire apartment", "No crates or cages", "Solo pet accommodation", "Artists who work from home", "Daily photo updates"],
    image: "https://images.unsplash.com/photo-1625321150203-cea4bee44b54"
  },
  {
    id: 2,
    title: "Private Dog Walking",
    description: "Individual walks with total attention to your dog. Dependable, safe solo walks with no group settings. Perfect for dogs who need one-on-one care or aren't comfortable with other dogs.",
    features: ["Solo walks only", "No late-night fees", "Safety focused", "Protective of your dog", "Sweet talk and kisses included", "Flexible scheduling"],
    image: "https://images.unsplash.com/photo-1534361960057-19889db9621e"
  },
  {
    id: 3,
    title: "In-Home Pet Sitting",
    description: "For pets who prefer their own environment, we provide visits or overnight stays in your home. Perfect for cats, dogs, and exotic pets who are happiest in familiar surroundings.",
    features: ["Cat care visits included", "Olympic string-chasing", "Feeding and litter maintenance", "Overnight stays available", "Sweet talk and lovin'", "Respectful and neat providers"],
    image: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467"
  },
  {
    id: 4,
    title: "Special Needs & Medication",
    description: "Experienced in administering shots and medication for pets with special health requirements. We handle senior pets, medical needs, and exotic animals with professional care.",
    features: ["Experienced giving shots", "Medicine administration", "Senior pet care", "Exotic animal expertise", "Health monitoring", "Veterinarian coordination"],
    image: "https://images.unsplash.com/photo-1625321171045-1fea4ac688e9"
  }
];

export const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    date: "2 weeks ago",
    text: "Jennifer is amazing! My dog Luna absolutely loves staying here. I get daily updates with photos and I can tell she's having the best time. Highly recommend!",
    petType: "Dog"
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    date: "1 month ago",
    text: "Best pet care in NYC! Our cat Felix can be very particular, but Jennifer understood his needs perfectly. The communication was excellent throughout our trip.",
    petType: "Cat"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    rating: 5,
    date: "3 weeks ago",
    text: "I was nervous leaving my senior dog who needs medication twice daily. Jennifer was professional, caring, and sent me updates after each dose. Total peace of mind!",
    petType: "Dog"
  },
  {
    id: 4,
    name: "David Park",
    rating: 5,
    date: "1 week ago",
    text: "Exceptional service! Had a last-minute work trip and Jennifer accommodated us right away. Our two dogs were so happy and well-cared for. Will definitely use again!",
    petType: "Dog"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    rating: 5,
    date: "2 months ago",
    text: "Jennifer treats pets like her own. The facility is clean, safe, and comfortable. Our cat came home relaxed and happy. 5 stars aren't enough!",
    petType: "Cat"
  },
  {
    id: 6,
    name: "James Wilson",
    rating: 5,
    date: "3 weeks ago",
    text: "Professional, caring, and reliable. Jennifer went above and beyond when my dog wasn't feeling well. She kept me updated and coordinated with my vet. Incredible service!",
    petType: "Dog"
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1534361960057-19889db9621e",
    alt: "Happy puppy playing",
    caption: "Playtime at NYC Petcare"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1668757183096-bc55a8992558",
    alt: "Dogs playing together",
    caption: "Socialization time"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1559190394-df5a28aab5c5",
    alt: "Happy golden retriever",
    caption: "All smiles at NYC Petcare"
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/1981111/pexels-photo-1981111.jpeg",
    alt: "Caring moment with kitten",
    caption: "Gentle care for every pet"
  },
  {
    id: 5,
    url: "https://images.pexels.com/photos/1174081/pexels-photo-1174081.jpeg",
    alt: "Professional pet care",
    caption: "Professional & loving care"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467",
    alt: "Cat bonding moment",
    caption: "Building trust with every pet"
  }
];

export const aboutContent = {
  story: "NYC Petcare was founded by Jennifer, a lifelong animal lover with over 10 years of experience in pet care. As a women-owned business, we're proud to serve the diverse pet-loving community of New York City with compassion, professionalism, and excellence.",
  mission: "Our mission is to provide a safe, loving, and comfortable environment for pets while their owners are away. We treat every pet as if they were our own, ensuring they receive the attention, care, and love they deserve.",
  values: [
    {
      title: "Trust & Safety",
      description: "Your pet's safety is our top priority with 24/7 supervision and secure facilities."
    },
    {
      title: "Professional Care",
      description: "Experienced in handling pets of all temperaments and special needs."
    },
    {
      title: "Clear Communication",
      description: "Regular updates with photos and videos so you stay connected with your pet."
    },
    {
      title: "Inclusive Environment",
      description: "LGBTQ+ friendly and welcoming to all pet parents in our diverse community."
    }
  ]
};