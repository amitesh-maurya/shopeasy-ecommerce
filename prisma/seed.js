const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Electronics' },
      update: {},
      create: {
        name: 'Electronics',
        description: 'Latest electronic devices and gadgets',
        image: '/api/placeholder/400/300'
      }
    }),
    prisma.category.upsert({
      where: { name: 'Clothing' },
      update: {},
      create: {
        name: 'Clothing',
        description: 'Fashion and clothing items',
        image: '/api/placeholder/400/300'
      }
    }),
    prisma.category.upsert({
      where: { name: 'Home & Garden' },
      update: {},
      create: {
        name: 'Home & Garden',
        description: 'Home improvement and garden supplies',
        image: '/api/placeholder/400/300'
      }
    }),
    prisma.category.upsert({
      where: { name: 'Sports & Outdoors' },
      update: {},
      create: {
        name: 'Sports & Outdoors',
        description: 'Sports equipment and outdoor gear',
        image: '/api/placeholder/400/300'
      }
    })
  ])

  // Create products
  const products = [
    {
      name: 'Wireless Bluetooth Headphones',
      description: 'High-quality wireless headphones with active noise cancellation, 30-hour battery life, and crystal clear sound quality. Perfect for music lovers and professionals.',
      price: 99.99,
      discount: 20,
      stock: 50,
      images: JSON.stringify([
        '/api/placeholder/600/600',
        '/api/placeholder/600/600',
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[0].id,
      featured: true,
      active: true
    },
    {
      name: 'Smart Watch Series X',
      description: 'Advanced smartwatch with health monitoring, GPS tracking, waterproof design, and smartphone integration. Track your fitness goals and stay connected.',
      price: 249.99,
      discount: 0,
      stock: 25,
      images: JSON.stringify([
        '/api/placeholder/600/600',
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[0].id,
      featured: true,
      active: true
    },
    {
      name: 'Premium Cotton T-Shirt',
      description: 'Soft, comfortable, and stylish cotton t-shirt available in multiple colors. Made from 100% organic cotton with a modern fit.',
      price: 29.99,
      discount: 15,
      stock: 100,
      images: JSON.stringify([
        '/api/placeholder/600/600',
        '/api/placeholder/600/600',
        '/api/placeholder/600/600',
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[1].id,
      featured: false,
      active: true
    },
    {
      name: 'Laptop Stand Adjustable',
      description: 'Ergonomic laptop stand that helps improve posture and reduce neck strain. Adjustable height and angle, compatible with all laptop sizes.',
      price: 49.99,
      discount: 10,
      stock: 75,
      images: JSON.stringify([
        '/api/placeholder/600/600',
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[2].id,
      featured: true,
      active: true
    },
    {
      name: 'Wireless Charging Pad',
      description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator and overheat protection.',
      price: 24.99,
      discount: 0,
      stock: 80,
      images: JSON.stringify([
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[0].id,
      featured: false,
      active: true
    },
    {
      name: 'Running Shoes Pro',
      description: 'Professional running shoes with advanced cushioning technology, breathable mesh upper, and durable rubber outsole.',
      price: 89.99,
      discount: 25,
      stock: 40,
      images: JSON.stringify([
        '/api/placeholder/600/600',
        '/api/placeholder/600/600',
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[3].id,
      featured: true,
      active: true
    },
    {
      name: 'Smart Home Security Camera',
      description: '1080p HD security camera with night vision, two-way audio, motion detection, and cloud storage. Monitor your home from anywhere.',
      price: 79.99,
      discount: 0,
      stock: 30,
      images: JSON.stringify([
        '/api/placeholder/600/600',
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[2].id,
      featured: false,
      active: true
    },
    {
      name: 'Bluetooth Speaker Portable',
      description: 'Compact portable Bluetooth speaker with 360-degree sound, waterproof design, and 12-hour battery life.',
      price: 39.99,
      discount: 20,
      stock: 60,
      images: JSON.stringify([
        '/api/placeholder/600/600',
        '/api/placeholder/600/600'
      ]),
      categoryId: categories[0].id,
      featured: false,
      active: true
    }
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { name: product.name },
      update: {},
      create: product
    })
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