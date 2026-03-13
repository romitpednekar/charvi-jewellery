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
  },
  { 
    id: 9, 
    name: "Sapphire Symphony Ring", 
    category: "Rings", 
    gender: "Female",
    material: "18k White Gold",
    price: 4200, 
    grams: "6.8g",
    makingCharges: "14%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544161515-4ad6ce6ec894?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A magnificent 3-carat Ceylon sapphire surrounded by a symphony of diamonds in a vintage-inspired setting.",
    pattern: "Vintage Cluster",
    availability: "In Stock"
  },
  { 
    id: 10, 
    name: "Masculine Chain Bracelet", 
    category: "Bracelets", 
    gender: "Male",
    material: "Stainless Steel",
    price: 650, 
    grams: "45.0g",
    makingCharges: "7%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1617019111354-2c4b1e4c3e2b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Bold chain bracelet with polished links and secure clasp, perfect for everyday wear.",
    pattern: "Link Chain",
    availability: "In Stock"
  },
  { 
    id: 11, 
    name: "Floral Diamond Hoops", 
    category: "Earrings", 
    gender: "Female",
    material: "18k Yellow Gold",
    price: 2800, 
    grams: "12.5g",
    makingCharges: "12%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Elegant hoop earrings with delicate floral diamond patterns that catch the light beautifully.",
    pattern: "Floral Hoop",
    availability: "In Stock"
  },
  { 
    id: 12, 
    name: "Executive Tie Bar", 
    category: "Accessories", 
    gender: "Male",
    material: "Sterling Silver",
    price: 180, 
    grams: "8.0g",
    makingCharges: "6%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1515372039744-b1cf02b96231?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Sleek tie bar with minimalist design and polished finish, essential for the modern executive.",
    pattern: "Minimalist",
    availability: "In Stock"
  },
  { 
    id: 13, 
    name: "Ruby Passion Necklace", 
    category: "Necklaces", 
    gender: "Female",
    material: "18k Rose Gold",
    price: 6800, 
    grams: "35.2g",
    makingCharges: "15%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1617019111354-2c4b1e4c3e2b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Passionate ruby necklace with graduated stones cascading in a romantic heart-shaped design.",
    pattern: "Graduated Cascade",
    availability: "Made to Order"
  },
  { 
    id: 14, 
    name: "Titanium Power Ring", 
    category: "Rings", 
    gender: "Male",
    material: "Titanium",
    price: 850, 
    grams: "8.5g",
    makingCharges: "9%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1603561591411-071c4f723935?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Modern titanium ring with brushed finish and carbon fiber inlay for the contemporary man.",
    pattern: "Brushed Carbon",
    availability: "In Stock"
  },
  { 
    id: 15, 
    name: "Pearl Essence Bracelet", 
    category: "Bracelets", 
    gender: "Female",
    material: "18k White Gold",
    price: 3200, 
    grams: "22.0g",
    makingCharges: "13%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Lustrous Akoya pearls interspersed with diamond accents in a timeless design.",
    pattern: "Pearl Strand",
    availability: "In Stock"
  },
  { 
    id: 16, 
    name: "Diamond Stud Earrings", 
    category: "Earrings", 
    gender: "Female",
    material: "Platinum",
    price: 1500, 
    grams: "4.2g",
    makingCharges: "10%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1617019111354-2c4b1e4c3e2b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Classic 1-carat total weight diamond stud earrings with secure screw-back settings.",
    pattern: "Classic Stud",
    availability: "In Stock"
  },
  { 
    id: 17, 
    name: "Luxury Watch Box", 
    category: "Accessories", 
    gender: "Male",
    material: "Leather & Wood",
    price: 450, 
    grams: "1200g",
    makingCharges: "5%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Handcrafted leather watch box with velvet interior, storing up to 10 timepieces in style.",
    pattern: "Collector's Box",
    availability: "In Stock"
  },
  { 
    id: 18, 
    name: "Emerald Forest Pendant", 
    category: "Necklaces", 
    gender: "Female",
    material: "18k Yellow Gold",
    price: 3900, 
    grams: "18.8g",
    makingCharges: "14%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Vibrant Colombian emerald pendant surrounded by diamond leaves in a nature-inspired design.",
    pattern: "Nature Inspired",
    availability: "Limited Edition"
  },
  { 
    id: 19, 
    name: "Wedding Band Set", 
    category: "Rings", 
    gender: "Unisex",
    material: "18k White Gold",
    price: 2200, 
    grams: "8.0g",
    makingCharges: "11%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544161515-4ad6ce6ec894?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Matching wedding band set with subtle engraving and comfort fit for eternal love.",
    pattern: "Comfort Fit",
    availability: "In Stock"
  },
  { 
    id: 20, 
    name: "Charm Bracelet", 
    category: "Bracelets", 
    gender: "Female",
    material: "Sterling Silver",
    price: 950, 
    grams: "28.0g",
    makingCharges: "9%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Personalizable charm bracelet with hand-engraved silver charms telling your unique story.",
    pattern: "Charm Collection",
    availability: "Custom Order"
  },
  { 
    id: 21, 
    name: "Chandelier Earrings", 
    category: "Earrings", 
    gender: "Female",
    material: "18k Rose Gold",
    price: 3400, 
    grams: "15.5g",
    makingCharges: "13%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1617019111354-2c4b1e4c3e2b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Dramatic chandelier earrings with cascading diamonds and rose gold for special occasions.",
    pattern: "Chandelier Drop",
    availability: "Made to Order"
  },
  { 
    id: 22, 
    name: "Money Clip", 
    category: "Accessories", 
    gender: "Male",
    material: "950 Platinum",
    price: 380, 
    grams: "12.0g",
    makingCharges: "7%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1515372039744-b1cf02b96231?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Elegant platinum money clip with personalized engraving option for the sophisticated gentleman.",
    pattern: "Classic Engraved",
    availability: "In Stock"
  },
  { 
    id: 23, 
    name: "Diamond Cross Necklace", 
    category: "Necklaces", 
    gender: "Unisex",
    material: "18k White Gold",
    price: 1800, 
    grams: "14.2g",
    makingCharges: "12%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Spiritual diamond cross pendant with polished finish, suitable for daily wear and special occasions.",
    pattern: "Religious Symbol",
    availability: "In Stock"
  },
  { 
    id: 24, 
    name: "Signet Ring Family Crest", 
    category: "Rings", 
    gender: "Male",
    material: "18k Yellow Gold",
    price: 2100, 
    grams: "16.5g",
    makingCharges: "10%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1603561591411-071c4f723935?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Custom family crest signet ring with traditional engraving and substantial weight.",
    pattern: "Family Crest",
    availability: "Custom Order"
  },
  { 
    id: 25, 
    name: "Tennis Bracelet", 
    category: "Bracelets", 
    gender: "Female",
    material: "18k White Gold",
    price: 5600, 
    grams: "32.0g",
    makingCharges: "15%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop?q=80&w=800",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Classic tennis bracelet with 25 carats of perfectly matched diamonds in a secure setting.",
    pattern: "Classic Tennis",
    availability: "In Stock"
  },
  { 
    id: 26, 
    name: "Hoop Earrings", 
    category: "Earrings", 
    gender: "Female",
    material: "18k Yellow Gold",
    price: 850, 
    grams: "6.8g",
    makingCharges: "8%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1617019111354-2c4b1e4c3e2b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Timeless hoop earrings with perfect circular shape and secure latch closure.",
    pattern: "Classic Hoop",
    availability: "In Stock"
  },
  { 
    id: 27, 
    name: "Cufflinks Set", 
    category: "Accessories", 
    gender: "Male",
    material: "18k Rose Gold",
    price: 680, 
    grams: "18.0g",
    makingCharges: "9%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1515372039744-b1cf02b96231?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Elegant cufflinks set with mother-of-pearl inlay and rose gold accents.",
    pattern: "Mother of Pearl",
    availability: "In Stock"
  },
  { 
    id: 28, 
    name: "Layered Necklace Set", 
    category: "Necklaces", 
    gender: "Female",
    material: "Mixed Metals",
    price: 2400, 
    grams: "25.5g",
    makingCharges: "12%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Versatile layered necklace set combining yellow, white, and rose gold for modern styling.",
    pattern: "Layered Look",
    availability: "In Stock"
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
