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
    name: "Kieran and Jazz Culkin",
    rating: 5,
    date: "Recent client",
    text: "NYC Petcare went above and beyond for us. We had to leave our two cats behind for an extended period as we were relocating to Europe. Jennifer personally took them into her home and gave them all the love and attention they deserved. Our female cat has always been difficult and not the friendliest so we were worried, but within a few days she was curled up on Jennifer's lap in bliss. Jennifer was easy to communicate with and incredibly flexible and most importantly devoted to our cats' wellbeing.",
    petType: "Cat"
  },
  {
    id: 2,
    name: "Sarah M.",
    rating: 5,
    date: "Long-term client",
    text: "When choosing someone to take care of your animals, you're taking a risk. I was so impressed by the calm, matter-of-fact way Jennifer handled a crisis situation and by the caring she demonstrated throughout. Jennifer's instincts, empathy and professionalism were rock-solid.",
    petType: "Dog"
  },
  {
    id: 3,
    name: "David K.",
    rating: 5,
    date: "Recent client",
    text: "NYC Petcare and Jennifer came highly recommended from our neighbors. Jennifer has lived up to her reviews in every way. She communicates with us very well, giving us daily updates on her time with our pup. She is trustworthy, punctual, polite and enthusiastic. We absolutely recommend NYC Petcare for all of your walking/care needs.",
    petType: "Dog"
  },
  {
    id: 4,
    name: "Lisa T.",
    rating: 5,
    date: "10 year client",
    text: "5.0 star rating! NYC petcare has been caring for my cat for about 10 yrs. I trust them whole-heartedly. I know that Louie the cat is in good hands when I'm not home. They are very likeable and easy to work with.",
    petType: "Cat"
  },
  {
    id: 5,
    name: "Michael R.",
    rating: 5,
    date: "Regular client",
    text: "I leave for work every day knowing Hudson is in the best hands possible, and I also know Jennifer will alert me to anything that comes up with him as well as use great judgment in her handling of any situation. She ensures that her team share her experience and philosophy in animal care.",
    petType: "Dog"
  },
  {
    id: 6,
    name: "Emily P.",
    rating: 5,
    date: "Recent client",
    text: "Jennifer and her team are amazing! They treat our pets like family. The private apartment boarding is perfect - our dog gets to sleep in a real bed and have the entire place to himself. The daily photo updates give us such peace of mind when we're traveling.",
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