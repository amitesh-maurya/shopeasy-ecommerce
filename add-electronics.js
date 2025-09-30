// Script to add electronic products via API
const products = [
  {
    name: 'iPhone 15 Pro Max 256GB',
    description: 'Latest iPhone 15 Pro Max with A17 Pro chip, titanium design, 48MP camera system with 5x telephoto zoom, USB-C, and all-day battery life. Available in Natural Titanium, Blue Titanium, White Titanium, and Black Titanium.',
    price: 1199.99,
    discount: 5,
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: true
  },
  {
    name: 'Samsung Galaxy S24 Ultra 512GB',
    description: 'Premium Android smartphone with S Pen, 200MP camera, AI-enhanced photography, 6.8-inch Dynamic AMOLED display, Snapdragon 8 Gen 3 processor, and up to 22 hours video playback.',
    price: 1299.99,
    discount: 8,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1610792516775-7004d8b62509?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: true
  },
  {
    name: 'MacBook Pro 14-inch M3 Pro',
    description: 'Powerful laptop with M3 Pro chip, 18GB unified memory, 512GB SSD storage, 14-inch Liquid Retina XDR display, up to 18 hours battery life, and advanced connectivity.',
    price: 1999.99,
    discount: 10,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: true
  },
  {
    name: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise canceling headphones with 30-hour battery life, crystal clear hands-free calling, multipoint connection, and premium comfort.',
    price: 399.99,
    discount: 20,
    stock: 35,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: true
  },
  {
    name: 'PlayStation 5 Console',
    description: 'Next-generation gaming console with custom SSD for lightning-fast loading, 3D audio technology, DualSense wireless controller with haptic feedback, and stunning 4K gaming experience.',
    price: 499.99,
    discount: 0,
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: true
  },
  {
    name: 'iPad Air 11-inch M2 WiFi 256GB',
    description: 'Powerful and versatile tablet with M2 chip, 11-inch Liquid Retina display, Apple Pencil support, all-day battery life, and ultra-fast Wi-Fi 6E.',
    price: 749.99,
    discount: 7,
    stock: 22,
    images: [
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: false
  },
  {
    name: 'Nintendo Switch OLED Model',
    description: 'Hybrid gaming console with vibrant 7-inch OLED screen, enhanced audio, 64GB internal storage, improved kickstand, and dock with wired LAN port.',
    price: 349.99,
    discount: 0,
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: true
  },
  {
    name: 'Apple Watch Series 9 GPS + Cellular',
    description: 'Advanced smartwatch with S9 SiP chip, always-on Retina display, comprehensive health tracking, safety features, and all-day battery life.',
    price: 499.99,
    discount: 10,
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: true
  },
  {
    name: 'Dell XPS 13 Plus Laptop',
    description: 'Ultra-portable laptop with 13.4-inch InfinityEdge display, Intel Core i7-1360P processor, 16GB RAM, 512GB SSD, premium aluminum build.',
    price: 1299.99,
    discount: 15,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: false
  },
  {
    name: 'Canon EOS R8 Mirrorless Camera',
    description: 'Full-frame mirrorless camera with 24.2MP sensor, DIGIC X processor, 4K 60p video recording, in-body image stabilization, dual pixel CMOS AF.',
    price: 1499.99,
    discount: 8,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=800&fit=crop'
    ],
    category: 'Electronics',
    featured: false
  }
];

console.log('Electronic products data ready for manual addition:');
console.log(JSON.stringify(products, null, 2));
console.log('\n=== SUMMARY ===');
console.log(`Added ${products.length} electronic products:`);
products.forEach((product, index) => {
  console.log(`${index + 1}. ${product.name} - $${product.price} (${product.discount}% off)`);
});