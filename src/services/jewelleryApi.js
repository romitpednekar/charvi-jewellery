/**
 * Jewellery API Service
 * Handles fetching jewellery data from external API or local data
 */

// Mock API function - replace with actual API call
export const fetchJewelleryData = async () => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In production, replace this with actual API call:
    // const response = await fetch('/api/jewellery');
    // return response.json();
    
    // For now, return local data
    return getLocalJewelleryData();
  } catch (error) {
    console.error('Error fetching jewellery data:', error);
    throw error;
  }
};

// Local data fallback
const getLocalJewelleryData = () => [
  { 
    id: 1, 
    name: "Celestial Diamond Ring", 
    category: "Rings", 
    gender: "Female",
    material: "18k White Gold",
    price: 2500, 
    grams: "4.5g",
    makingCharges: "12%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544161515-4ad6ce6ec894?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1588444839138-eb6a5c305a2a?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A breathtaking celestial-inspired ring featuring a 1-carat brilliant-cut diamond surrounded by a halo of starlight-grade pave stones.",
    pattern: "Solitaire Halo",
    availability: "In Stock"
  },
  { 
    id: 2, 
    name: "Royal Emerald Majesty", 
    category: "Necklaces", 
    gender: "Female",
    material: "22k Yellow Gold",
    price: 8900, 
    grams: "42.0g",
    makingCharges: "15%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Hand-selected Zambian emeralds totaling 15 carats, interlaced with intricate gold filigree. A piece fit for royalty.",
    pattern: "Antique Filigree",
    availability: "Made to Order"
  },
  { 
    id: 3, 
    name: "Classic Men's Signet", 
    category: "Rings", 
    gender: "Male",
    material: "950 Platinum",
    price: 1500, 
    grams: "12.0g",
    makingCharges: "10%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1603561591411-071c4f723935?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A bold, minimalist signet ring crafted from pure platinum with a brushed satin finish for the modern gentleman.",
    pattern: "Brushed Satin",
    availability: "In Stock"
  },
  { 
    id: 4, 
    name: "Starlight Bracelet", 
    category: "Bracelets", 
    gender: "Female",
    material: "Rose Gold",
    price: 3400, 
    grams: "18.5g",
    makingCharges: "14%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Fluid rose gold links that catch the light like a night sky. Features an invisible diamond clasp.",
    pattern: "Tennis Link",
    availability: "In Stock"
  },
  { 
    id: 5, 
    name: "Vintage Pearl Drop Earrings", 
    category: "Earrings", 
    gender: "Female",
    material: "18k Yellow Gold",
    price: 1800, 
    grams: "8.2g",
    makingCharges: "11%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1617019111354-2c4b1e4c3e2b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Elegant drop earrings featuring South Sea pearls with diamond accents, capturing timeless sophistication.",
    pattern: "Classic Drop",
    availability: "In Stock"
  },
  { 
    id: 6, 
    name: "Modern Geometric Cufflinks", 
    category: "Accessories", 
    gender: "Male",
    material: "Sterling Silver",
    price: 450, 
    grams: "15.0g",
    makingCharges: "8%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1515372039744-b1cf02b96231?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Contemporary cufflinks with geometric patterns and polished finish for the modern professional.",
    pattern: "Geometric",
    availability: "In Stock"
  },
  { 
    id: 7, 
    name: "Ethereal Diamond Tennis Necklace", 
    category: "Necklaces", 
    gender: "Female",
    material: "Platinum",
    price: 12500, 
    grams: "28.5g",
    makingCharges: "16%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1617019111354-2c4b1e4c3e2b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A spectacular tennis necklace featuring 50 carats of flawless diamonds set in platinum with an invisible clasp.",
    pattern: "Tennis",
    availability: "Made to Order"
  },
  { 
    id: 8, 
    name: "Heritage Pocket Watch", 
    category: "Accessories", 
    gender: "Male",
    material: "18k Rose Gold",
    price: 3200, 
    grams: "85.0g",
    makingCharges: "13%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A mechanical pocket watch with skeleton dial and hand-engraved case, combining traditional craftsmanship with modern design.",
    pattern: "Skeleton",
    availability: "Limited Edition"
  }
];

// Additional API functions for future expansion
export const fetchJewelleryById = async (id) => {
  const data = await fetchJewelleryData();
  return data.find(item => item.id === parseInt(id));
};

export const fetchJewelleryByCategory = async (category) => {
  const data = await fetchJewelleryData();
  return data.filter(item => item.category === category);
};

export const fetchFeaturedJewellery = async () => {
  const data = await fetchJewelleryData();
  return data.filter(item => item.featured);
};
