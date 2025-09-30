import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/products/[id] - Get a single product by ID
export async function GET(request, { params }) {
  const { id } = params

  // Comprehensive sample products matching all categories
  const sampleProducts = {
    // Electronics Category
    'elec-1': {
      id: 'elec-1',
      name: 'iPhone 15 Pro Max 256GB',
      description: 'The iPhone 15 Pro Max features a stunning titanium design with the powerful A17 Pro chip. Experience professional photography with the 48MP Main camera and 5x Telephoto zoom. Built with aerospace-grade titanium, it\'s the lightest Pro model ever. The Action button gives you a fast track to your favorite feature, and the new USB-C connector lets you charge your Mac or iPad with the same cable you use for iPhone.',
      price: 1199.99,
      discount: 5,
      stock: 25,
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      categoryId: 'electronics',
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Amazing camera quality! The titanium build feels premium and the battery life is exceptional.', user: { name: 'John Doe' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Best iPhone ever made. The A17 Pro chip is incredibly fast.', user: { name: 'Jane Smith' }, createdAt: new Date().toISOString() },
        { id: 3, rating: 4, comment: 'Great phone but expensive. Worth it for the camera system.', user: { name: 'Mike Chen' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-2': {
      id: 'elec-2',
      name: 'Samsung Galaxy S24 Ultra',
      description: 'The Galaxy S24 Ultra redefines premium with its built-in S Pen, 200MP camera with AI-enhanced photography, and 6.8-inch Dynamic AMOLED 2X display. Features the latest Snapdragon 8 Gen 3 processor, up to 12GB RAM, and all-day battery life. The integrated S Pen offers precision and control for note-taking, drawing, and productivity tasks.',
      price: 1299.99,
      discount: 8,
      stock: 18,
      images: [
        'https://images.unsplash.com/photo-1610792516775-7004d8b62509?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1618472671187-c3045d43b5c9?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      categoryId: 'electronics',
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'S Pen is incredibly useful for productivity. Display is gorgeous.', user: { name: 'Mike Johnson' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Camera quality is outstanding, especially night mode.', user: { name: 'Sarah Wilson' }, createdAt: new Date().toISOString() },
        { id: 3, rating: 5, comment: 'Best Android phone I\'ve ever owned. Premium build quality.', user: { name: 'David Park' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-3': {
      id: 'elec-3',
      name: 'Sony WH-1000XM5 Headphones',
      description: 'Industry-leading noise canceling headphones with superior sound quality and 30-hour battery life. Features AI-powered noise canceling technology, crystal clear hands-free calling, and quick attention mode. The lightweight design ensures all-day comfort while delivering exceptional audio quality.',
      price: 399.99,
      discount: 15,
      stock: 35,
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      categoryId: 'electronics',
      featured: false,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Best noise cancellation I\'ve ever experienced. Perfect for travel.', user: { name: 'David Kim' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 4, comment: 'Great sound quality and comfortable for long listening sessions.', user: { name: 'Lisa Park' }, createdAt: new Date().toISOString() },
        { id: 3, rating: 5, comment: 'Worth every penny. Amazing for both music and calls.', user: { name: 'Tom Anderson' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-4': {
      id: 'elec-4',
      name: 'iPad Pro 12.9-inch M2',
      description: 'The most advanced iPad Pro ever with M2 chip and Liquid Retina XDR display. Perfect for professionals and creatives with support for Apple Pencil (2nd generation) and Magic Keyboard. Features advanced cameras, all-day battery life, and blazing-fast performance for demanding apps and workflows.',
      price: 1099.99,
      discount: 7,
      stock: 20,
      images: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      categoryId: 'electronics',
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Perfect for digital art and design work. Display is incredible.', user: { name: 'Sophie Chen' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Replaced my laptop for most tasks. M2 chip is powerful.', user: { name: 'James Wilson' }, createdAt: new Date().toISOString() }
      ]
    },

    // Computers Category
    'comp-1': {
      id: 'comp-1',
      name: 'MacBook Pro 14-inch M3',
      description: 'The MacBook Pro with M3 chip delivers incredible performance for professionals. Features a stunning Liquid Retina XDR display, up to 18GB unified memory, and up to 22 hours of battery life. Perfect for video editing, 3D rendering, and software development with its advanced thermal design and studio-quality microphones.',
      price: 1999.99,
      discount: 3,
      stock: 12,
      images: [
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=800&fit=crop'
      ],
      category: { id: 'computers', name: 'Computers & Laptops' },
      categoryId: 'computers',
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Incredible performance for video editing! M3 chip is a game changer.', user: { name: 'Alex Chen' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Perfect for development work. Build times are incredibly fast.', user: { name: 'Emma Davis' }, createdAt: new Date().toISOString() },
        { id: 3, rating: 4, comment: 'Premium build quality and excellent display. Pricey but worth it.', user: { name: 'Ryan Tech' }, createdAt: new Date().toISOString() }
      ]
    },
    'comp-2': {
      id: 'comp-2',
      name: 'Dell XPS 13 Plus',
      description: 'Ultra-thin laptop with 13th Gen Intel processors and stunning InfinityEdge display. Perfect for productivity and portability with premium materials, advanced cooling, and all-day battery life. Features a sleek design with a capacitive function row and zero-lattice keyboard.',
      price: 1299.99,
      discount: 10,
      stock: 15,
      images: [
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&h=800&fit=crop'
      ],
      category: { id: 'computers', name: 'Computers & Laptops' },
      categoryId: 'computers',
      featured: false,
      active: true,
      reviews: [
        { id: 1, rating: 4, comment: 'Great build quality and excellent performance for business use.', user: { name: 'Robert Taylor' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Love the design and portability. Perfect for travel.', user: { name: 'Maria Garcia' }, createdAt: new Date().toISOString() }
      ]
    },

    // Gaming Category
    'game-1': {
      id: 'game-1',
      name: 'PlayStation 5 Console',
      description: 'Experience lightning-fast loading with an ultra-high speed SSD. Enjoy breathtaking immersion with Ray Tracing technology and 3D audio. The revolutionary DualSense controller brings haptic feedback and adaptive triggers to supported games. Play thousands of PS4 games with backward compatibility.',
      price: 499.99,
      discount: 0,
      stock: 8,
      images: [
        'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&h=800&fit=crop'
      ],
      category: { id: 'gaming', name: 'Gaming' },
      categoryId: 'gaming',
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Amazing gaming experience! Loading times are incredible.', user: { name: 'Tyler Johnson' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'DualSense controller feels revolutionary. Graphics are stunning.', user: { name: 'Maya Rodriguez' }, createdAt: new Date().toISOString() },
        { id: 3, rating: 4, comment: 'Great console but wish it was more available. Worth the wait.', user: { name: 'Gaming Pro' }, createdAt: new Date().toISOString() }
      ]
    },
    'game-2': {
      id: 'game-2',
      name: 'Gaming Mechanical Keyboard RGB',
      description: 'Professional gaming mechanical keyboard with RGB backlighting, cherry MX switches, and programmable keys. Features anti-ghosting technology, dedicated media controls, and customizable per-key RGB lighting. Perfect for competitive gaming and productivity.',
      price: 159.99,
      discount: 20,
      stock: 25,
      images: [
        'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1587829741301-dc798b83Add3?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600&h=800&fit=crop'
      ],
      category: { id: 'gaming', name: 'Gaming' },
      categoryId: 'gaming',
      featured: false,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Perfect for competitive gaming. Cherry MX switches feel great.', user: { name: 'Esports Player' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 4, comment: 'Great tactile feedback and RGB customization is awesome.', user: { name: 'PC Builder' }, createdAt: new Date().toISOString() }
      ]
    },

    // Fashion & Clothing Category
    'cloth-1': {
      id: 'cloth-1',
      name: 'Designer Denim Jeans',
      description: 'Premium quality denim jeans with modern fit and classic styling. Crafted from high-quality cotton denim with a comfortable stretch blend. Features classic five-pocket design, reinforced stress points, and a timeless cut that works for any occasion.',
      price: 89.99,
      discount: 15,
      stock: 30,
      images: [
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&h=800&fit=crop'
      ],
      category: { id: 'clothing', name: 'Fashion & Clothing' },
      categoryId: 'clothing',
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Perfect fit and excellent quality. Very comfortable.', user: { name: 'Rachel Green' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 4, comment: 'Good quality denim and great styling. Runs true to size.', user: { name: 'Mark Thompson' }, createdAt: new Date().toISOString() }
      ]
    },
    'cloth-2': {
      id: 'cloth-2',
      name: 'Athletic Running Shoes',
      description: 'High-performance running shoes with advanced cushioning and breathable mesh upper. Features responsive foam midsole, durable rubber outsole, and engineered mesh for optimal airflow. Perfect for runners, athletes, and fitness enthusiasts.',
      price: 129.99,
      discount: 12,
      stock: 40,
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=800&fit=crop'
      ],
      category: { id: 'clothing', name: 'Fashion & Clothing' },
      categoryId: 'clothing',
      featured: false,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Great for long runs. Comfortable and supportive.', user: { name: 'Kevin Runner' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 4, comment: 'Comfortable and durable. Good value for the price.', user: { name: 'Sarah Fitness' }, createdAt: new Date().toISOString() }
      ]
    },

    // Home & Garden Category
    'home-1': {
      id: 'home-1',
      name: 'Modern Coffee Table',
      description: 'Sleek and modern coffee table with tempered glass top and solid wooden legs. Perfect centerpiece for your living room with its minimalist design and premium materials. Features rounded corners for safety and easy-to-clean surfaces.',
      price: 299.99,
      discount: 18,
      stock: 15,
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=800&fit=crop'
      ],
      category: { id: 'home', name: 'Home & Garden' },
      categoryId: 'home',
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Beautiful design and excellent quality. Perfect for modern homes.', user: { name: 'Interior Designer' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 4, comment: 'Love the minimalist design. Easy to assemble.', user: { name: 'Home Owner' }, createdAt: new Date().toISOString() }
      ]
    },
    'home-2': {
      id: 'home-2',
      name: 'Aromatherapy Essential Oil Diffuser',
      description: 'Ultrasonic essential oil diffuser with color-changing LED lights and multiple timer settings. Creates a relaxing atmosphere with whisper-quiet operation and automatic shut-off safety feature. Perfect for bedrooms, living rooms, and offices.',
      price: 59.99,
      discount: 25,
      stock: 35,
      images: [
        'https://images.unsplash.com/photo-1583184082049-7a4b0e6195f3?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop'
      ],
      category: { id: 'home', name: 'Home & Garden' },
      categoryId: 'home',
      featured: false,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Very relaxing and quiet operation. Love the LED lights.', user: { name: 'Wellness Guru' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 4, comment: 'Great for meditation and creating a calm atmosphere.', user: { name: 'Zen Master' }, createdAt: new Date().toISOString() }
      ]
    }
  }

  // Check if product exists in sample data first
  if (sampleProducts[id]) {
    return NextResponse.json(sampleProducts[id])
  }

  // Fallback to database if not in sample data
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        reviews: {
          include: {
            user: {
              select: { name: true, image: true }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (product) {
      // Parse images from JSON string
      const productWithImages = {
        ...product,
        images: JSON.parse(product.images || '[]')
      }
      return NextResponse.json(productWithImages)
    }
  } catch (error) {
    console.error('Database error:', error)
    // Continue to 404 response below
  }

  return NextResponse.json(
    { error: 'Product not found' },
    { status: 404 }
  )
}

// PUT /api/products/[id] - Update a product (admin only)
export async function PUT(request, { params }) {
  try {
    const { id } = params
    const body = await request.json()
    const {
      name,
      description,
      price,
      discount,
      stock,
      images,
      categoryId,
      featured,
      active
    } = body

    // Convert images array to JSON string if provided
    const updateData = {
      ...(name && { name }),
      ...(description && { description }),
      ...(price !== undefined && { price: parseFloat(price) }),
      ...(discount !== undefined && { discount: parseFloat(discount) }),
      ...(stock !== undefined && { stock: parseInt(stock) }),
      ...(images && { images: JSON.stringify(images) }),
      ...(categoryId && { categoryId }),
      ...(featured !== undefined && { featured }),
      ...(active !== undefined && { active })
    }

    const product = await prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        category: true
      }
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    )
  }
}

// DELETE /api/products/[id] - Delete a product (admin only)
export async function DELETE(request, { params }) {
  try {
    const { id } = params

    await prisma.product.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    )
  }
}