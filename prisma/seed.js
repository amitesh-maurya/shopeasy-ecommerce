const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Get or create categories
  let ebooksCategory = await prisma.category.findUnique({ where: { name: 'E-books' } })
  if (!ebooksCategory) {
    ebooksCategory = await prisma.category.create({
      data: { name: 'E-books', description: 'Digital books and literature', image: '/api/placeholder/400/300' }
    })
  }

  let businessCategory = await prisma.category.findUnique({ where: { name: 'Business Guides' } })
  if (!businessCategory) {
    businessCategory = await prisma.category.create({
      data: { name: 'Business Guides', description: 'Professional development and business guides', image: '/api/placeholder/400/300' }
    })
  }

  let programmingCategory = await prisma.category.findUnique({ where: { name: 'Programming & Tech' } })
  if (!programmingCategory) {
    programmingCategory = await prisma.category.create({
      data: { name: 'Programming & Tech', description: 'Coding tutorials and technical documentation', image: '/api/placeholder/400/300' }
    })
  }

  let designCategory = await prisma.category.findUnique({ where: { name: 'Design & Creative' } })
  if (!designCategory) {
    designCategory = await prisma.category.create({
      data: { name: 'Design & Creative', description: 'Design resources and creative guides', image: '/api/placeholder/400/300' }
    })
  }

  let healthCategory = await prisma.category.findUnique({ where: { name: 'Health & Fitness' } })
  if (!healthCategory) {
    healthCategory = await prisma.category.create({
      data: { name: 'Health & Fitness', description: 'Wellness guides and fitness programs', image: '/api/placeholder/400/300' }
    })
  }

  let educationCategory = await prisma.category.findUnique({ where: { name: 'Education' } })
  if (!educationCategory) {
    educationCategory = await prisma.category.create({
      data: { name: 'Education', description: 'Educational materials and study guides', image: '/api/placeholder/400/300' }
    })
  }

  // Electronics Categories
  let electronicsCategory = await prisma.category.findUnique({ where: { name: 'Electronics' } })
  if (!electronicsCategory) {
    electronicsCategory = await prisma.category.create({
      data: { name: 'Electronics', description: 'Consumer electronics and gadgets', image: '/api/placeholder/400/300' }
    })
  }

  let smartphonesCategory = await prisma.category.findUnique({ where: { name: 'Smartphones' } })
  if (!smartphonesCategory) {
    smartphonesCategory = await prisma.category.create({
      data: { name: 'Smartphones', description: 'Latest smartphones and mobile devices', image: '/api/placeholder/400/300' }
    })
  }

  let laptopsCategory = await prisma.category.findUnique({ where: { name: 'Laptops & Computers' } })
  if (!laptopsCategory) {
    laptopsCategory = await prisma.category.create({
      data: { name: 'Laptops & Computers', description: 'Laptops, desktops and computer accessories', image: '/api/placeholder/400/300' }
    })
  }

  let audioVideoCategory = await prisma.category.findUnique({ where: { name: 'Audio & Video' } })
  if (!audioVideoCategory) {
    audioVideoCategory = await prisma.category.create({
      data: { name: 'Audio & Video', description: 'Headphones, speakers, cameras and entertainment devices', image: '/api/placeholder/400/300' }
    })
  }

  let gamingCategory = await prisma.category.findUnique({ where: { name: 'Gaming' } })
  if (!gamingCategory) {
    gamingCategory = await prisma.category.create({
      data: { name: 'Gaming', description: 'Gaming consoles, accessories and PC gaming gear', image: '/api/placeholder/400/300' }
    })
  }

  const categories = [ebooksCategory, businessCategory, programmingCategory, designCategory, healthCategory, educationCategory, electronicsCategory, smartphonesCategory, laptopsCategory, audioVideoCategory, gamingCategory]

  // Create products
  const products = [
    {
      name: 'The Complete Guide to Digital Marketing',
      description: 'A comprehensive 300-page e-book covering modern digital marketing strategies including social media marketing, SEO, content marketing, email campaigns, and analytics. Features real case studies, actionable templates, and industry insights from top marketers. Perfect for entrepreneurs, marketing professionals, and small business owners.',
      price: 39.99,
      discount: 20,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[1].id, // Business Guides
      featured: true,
      active: true
    },
    {
      name: 'React & Next.js Development Masterclass',
      description: 'Learn modern web development with React 18 and Next.js 15. This comprehensive 350+ page PDF guide includes step-by-step tutorials, complete code examples, advanced patterns, performance optimization, and 5 real-world projects. Includes bonus TypeScript guide and deployment strategies.',
      price: 59.99,
      discount: 25,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[2].id, // Programming & Tech
      featured: true,
      active: true
    },
    {
      name: 'UI/UX Design Principles Handbook',
      description: 'Master the fundamentals of user interface and user experience design with this beautifully illustrated 220-page handbook. Covers design principles, color theory, typography, user research, wireframing, prototyping, and usability testing. Includes 50+ design examples and practical exercises.',
      price: 34.99,
      discount: 15,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[3].id, // Design & Creative
      featured: false,
      active: true
    },
    {
      name: 'Personal Finance Mastery E-book',
      description: 'Take control of your financial future with this comprehensive 280-page guide covering budgeting, debt elimination, investment strategies, retirement planning, and wealth building. Includes Excel templates, calculators, and action plans. Written by certified financial planners.',
      price: 29.99,
      discount: 25,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[1].id, // Business Guides
      featured: true,
      active: true
    },
    {
      name: 'Python Programming Complete Course',
      description: 'Master Python from zero to hero with this comprehensive 400+ page programming course. Covers basics, data structures, algorithms, web development with Django/Flask, data science, automation, and machine learning. Includes 100+ coding exercises and 10 complete projects.',
      price: 49.99,
      discount: 20,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[2].id, // Programming & Tech
      featured: true,
      active: true
    },
    {
      name: 'Healthy Living & Nutrition Guide',
      description: 'Transform your health with this evidence-based 250-page nutrition and wellness guide. Features meal planning, 100+ healthy recipes, workout routines, habit tracking, and lifestyle optimization strategies. Includes food diary templates and nutrition calculators.',
      price: 27.99,
      discount: 10,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[4].id, // Health & Fitness
      featured: true,
      active: true
    },
    {
      name: 'Complete Study Guide: Data Science & AI',
      description: 'Master data science and artificial intelligence with this comprehensive 380-page study guide. Covers statistics, machine learning algorithms, deep learning, data visualization, Python/R programming, and practical AI applications. Includes datasets and code examples.',
      price: 54.99,
      discount: 20,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[5].id, // Education
      featured: false,
      active: true
    },
    {
      name: 'Digital Marketing Templates & Resources',
      description: 'Professional marketing toolkit with 200+ ready-to-use templates including social media graphics, email templates, landing page designs, content calendars, and marketing funnels. All files in high-resolution formats (PSD, AI, PDF). Save hundreds of hours of design work.',
      price: 44.99,
      discount: 30,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[3].id, // Design & Creative
      featured: true,
      active: true
    },
    {
      name: 'Photography Masterclass Complete Guide',
      description: 'Professional photography course in PDF format with 300+ pages covering camera basics, composition, lighting techniques, portrait photography, landscape photography, photo editing in Lightroom/Photoshop, and building a photography business. Includes bonus presets and actions.',
      price: 42.99,
      discount: 15,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[3].id, // Design & Creative
      featured: false,
      active: true
    },
    {
      name: 'Freelancer\'s Business Startup Kit',
      description: 'Everything you need to start and grow a successful freelancing business. This 200-page guide covers client acquisition, pricing strategies, contracts, portfolio building, time management, and scaling your freelance business. Includes templates and legal forms.',
      price: 35.99,
      discount: 25,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[1].id, // Business Guides
      featured: true,
      active: true
    },
    {
      name: 'JavaScript Algorithms & Data Structures',
      description: 'Master computer science fundamentals with this comprehensive 320-page guide to algorithms and data structures in JavaScript. Perfect for coding interviews and competitive programming. Includes 150+ solved problems with detailed explanations and complexity analysis.',
      price: 45.99,
      discount: 20,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[2].id, // Programming & Tech
      featured: false,
      active: true
    },
    {
      name: 'Mindfulness & Mental Wellness Guide',
      description: 'Comprehensive 180-page guide to mental wellness, stress management, meditation practices, and mindfulness techniques. Based on scientific research and practical applications. Includes guided meditation scripts, daily practices, and mental health tracking tools.',
      price: 24.99,
      discount: 15,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[4].id, // Health & Fitness
      featured: true,
      active: true
    },
    {
      name: 'Complete Web Development Bootcamp',
      description: 'Full-stack web development course in PDF format covering HTML, CSS, JavaScript, React, Node.js, databases, and deployment. 500+ pages with hands-on projects, code examples, and career guidance. Perfect for beginners and intermediate developers.',
      price: 69.99,
      discount: 30,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[2].id, // Programming & Tech
      featured: true,
      active: true
    },
    {
      name: 'Creative Writing Masterclass',
      description: 'Unlock your creative potential with this comprehensive 240-page writing guide. Covers storytelling techniques, character development, plot structure, dialogue writing, and publishing strategies. Includes writing prompts, exercises, and industry insights.',
      price: 31.99,
      discount: 20,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[0].id, // E-books
      featured: false,
      active: true
    },
    {
      name: 'Startup Founder\'s Complete Handbook',
      description: 'Essential guide for aspiring entrepreneurs covering idea validation, business model design, funding strategies, team building, product development, marketing, and scaling. 350+ pages with real startup case studies and actionable frameworks.',
      price: 52.99,
      discount: 25,
      stock: 999,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[1].id, // Business Guides
      featured: true,
      active: true
    },
    // Electronics Products
    {
      name: 'iPhone 15 Pro Max 256GB',
      description: 'Latest iPhone 15 Pro Max with A17 Pro chip, titanium design, 48MP camera system with 5x telephoto zoom, USB-C, and all-day battery life. Available in Natural Titanium, Blue Titanium, White Titanium, and Black Titanium.',
      price: 1199.99,
      discount: 5,
      stock: 25,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[7].id, // Smartphones
      featured: true,
      active: true
    },
    {
      name: 'Samsung Galaxy S24 Ultra 512GB',
      description: 'Premium Android smartphone with S Pen, 200MP camera, AI-enhanced photography, 6.8-inch Dynamic AMOLED display, Snapdragon 8 Gen 3 processor, and up to 22 hours video playback. Perfect for productivity and creativity.',
      price: 1299.99,
      discount: 8,
      stock: 18,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[7].id, // Smartphones
      featured: true,
      active: true
    },
    {
      name: 'MacBook Pro 14-inch M3 Pro',
      description: 'Powerful laptop with M3 Pro chip, 18GB unified memory, 512GB SSD storage, 14-inch Liquid Retina XDR display, up to 18 hours battery life, and advanced connectivity. Ideal for professional workflows and creative tasks.',
      price: 1999.99,
      discount: 10,
      stock: 12,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[8].id, // Laptops & Computers
      featured: true,
      active: true
    },
    {
      name: 'Dell XPS 13 Plus Laptop',
      description: 'Ultra-portable laptop with 13.4-inch InfinityEdge display, Intel Core i7-1360P processor, 16GB RAM, 512GB SSD, premium aluminum build, and exceptional performance for professionals and students.',
      price: 1299.99,
      discount: 15,
      stock: 20,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[8].id, // Laptops & Computers
      featured: false,
      active: true
    },
    {
      name: 'Sony WH-1000XM5 Wireless Headphones',
      description: 'Industry-leading noise canceling headphones with 30-hour battery life, crystal clear hands-free calling, multipoint connection, and premium comfort. Perfect for travel, work, and music enjoyment.',
      price: 399.99,
      discount: 20,
      stock: 35,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[9].id, // Audio & Video
      featured: true,
      active: true
    },
    {
      name: 'AirPods Pro (3rd Generation)',
      description: 'Advanced wireless earbuds with adaptive audio, personalized spatial audio, active noise cancellation, transparency mode, and USB-C charging case. Up to 6 hours listening time with ANC.',
      price: 249.99,
      discount: 12,
      stock: 45,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[9].id, // Audio & Video
      featured: true,
      active: true
    },
    {
      name: 'PlayStation 5 Console',
      description: 'Next-generation gaming console with custom SSD for lightning-fast loading, 3D audio technology, DualSense wireless controller with haptic feedback, and stunning 4K gaming experience.',
      price: 499.99,
      discount: 0,
      stock: 8,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[10].id, // Gaming
      featured: true,
      active: true
    },
    {
      name: 'Xbox Series X Console',
      description: 'Most powerful Xbox ever with 12 teraflops of processing power, 4K gaming at 60fps, 1TB custom SSD, Quick Resume feature, and backward compatibility with thousands of games.',
      price: 499.99,
      discount: 5,
      stock: 10,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[10].id, // Gaming
      featured: true,
      active: true
    },
    {
      name: 'Canon EOS R8 Mirrorless Camera',
      description: 'Full-frame mirrorless camera with 24.2MP sensor, DIGIC X processor, 4K 60p video recording, in-body image stabilization, dual pixel CMOS AF, and compact lightweight design for content creators.',
      price: 1499.99,
      discount: 8,
      stock: 15,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[9].id, // Audio & Video
      featured: false,
      active: true
    },
    {
      name: 'Apple Watch Series 9 GPS + Cellular',
      description: 'Advanced smartwatch with S9 SiP chip, always-on Retina display, comprehensive health tracking, safety features, and all-day battery life. Includes GPS, cellular connectivity, and water resistance.',
      price: 499.99,
      discount: 10,
      stock: 30,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[6].id, // Electronics
      featured: true,
      active: true
    },
    {
      name: 'Samsung 65" QLED 4K Smart TV',
      description: 'Premium 65-inch QLED TV with Quantum Dot technology, 4K upscaling, HDR10+ support, smart TV features, voice control, and sleek design. Perfect for movies, gaming, and streaming.',
      price: 1799.99,
      discount: 18,
      stock: 6,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[9].id, // Audio & Video
      featured: true,
      active: true
    },
    {
      name: 'iPad Air 11-inch M2 WiFi 256GB',
      description: 'Powerful and versatile tablet with M2 chip, 11-inch Liquid Retina display, Apple Pencil support, all-day battery life, and ultra-fast Wi-Fi 6E. Perfect for creativity, productivity, and entertainment.',
      price: 749.99,
      discount: 7,
      stock: 22,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[6].id, // Electronics
      featured: false,
      active: true
    },
    {
      name: 'Nintendo Switch OLED Model',
      description: 'Hybrid gaming console with vibrant 7-inch OLED screen, enhanced audio, 64GB internal storage, improved kickstand, and dock with wired LAN port. Play at home or on the go.',
      price: 349.99,
      discount: 0,
      stock: 25,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[10].id, // Gaming
      featured: true,
      active: true
    },
    {
      name: 'Razer BlackShark V2 Pro Gaming Headset',
      description: 'Professional gaming headset with THX 7.1 spatial surround sound, advanced passive noise cancellation, 50mm drivers, crystal-clear microphone, and wireless connectivity for competitive gaming.',
      price: 179.99,
      discount: 25,
      stock: 40,
      images: JSON.stringify([
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[10].id, // Gaming
      featured: false,
      active: true
    },
    {
      name: 'Google Pixel 8 Pro 128GB',
      description: 'Advanced Android smartphone with Google Tensor G3 chip, AI-powered camera features, 6.7-inch LTPO OLED display, 7 years of OS updates, and pure Android experience with exclusive Google features.',
      price: 999.99,
      discount: 12,
      stock: 28,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[7].id, // Smartphones
      featured: false,
      active: true
    },
    {
      name: 'ASUS ROG Strix Gaming Laptop',
      description: 'High-performance gaming laptop with AMD Ryzen 9 processor, NVIDIA RTX 4070 graphics, 16GB DDR5 RAM, 1TB SSD, 15.6-inch 144Hz display, and advanced cooling system for intense gaming sessions.',
      price: 1699.99,
      discount: 12,
      stock: 14,
      images: JSON.stringify([
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ]),
      categoryId: categories[8].id, // Laptops & Computers
      featured: true,
      active: true
    }
  ]

  for (const product of products) {
    try {
      await prisma.product.upsert({
        where: { name: product.name },
        update: {
          description: product.description,
          price: product.price,
          discount: product.discount,
          stock: product.stock,
          images: product.images,
          featured: product.featured,
          active: product.active
        },
        create: product
      })
      console.log(`✓ Added/Updated product: ${product.name}`)
    } catch (error) {
      console.log(`⚠ Error with product ${product.name}:`, error.message)
    }
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })