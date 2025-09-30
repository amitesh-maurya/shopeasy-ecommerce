import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/products/[id] - Get a single product by ID
export async function GET(request, { params }) {
  const { id } = params

  // Define electronic products first (outside try-catch)
  const electronicProducts = {
    'elec-1': {
      id: 'elec-1',
      name: 'iPhone 15 Pro Max 256GB',
      description: 'The iPhone 15 Pro Max features a stunning titanium design with the powerful A17 Pro chip. Experience professional photography with the 48MP Main camera and 5x Telephoto zoom.',
      price: 1199.99,
      discount: 5,
      stock: 25,
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Amazing camera quality!', user: { name: 'John Doe' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Best iPhone ever made.', user: { name: 'Jane Smith' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-2': {
      id: 'elec-2',
      name: 'Samsung Galaxy S24 Ultra',
      description: 'The Galaxy S24 Ultra redefines premium with its built-in S Pen, 200MP camera with AI-enhanced photography, and 6.8-inch Dynamic AMOLED 2X display.',
      price: 1299.99,
      discount: 8,
      stock: 18,
      images: [
        'https://images.unsplash.com/photo-1610792516775-7004d8b62509?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'S Pen is incredibly useful.', user: { name: 'Mike Johnson' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Camera quality is outstanding.', user: { name: 'Sarah Wilson' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-3': {
      id: 'elec-3',
      name: 'MacBook Pro 14-inch M3',
      description: 'The 14-inch MacBook Pro with M3 Pro chip delivers unprecedented performance and efficiency. Features 18GB unified memory and stunning Liquid Retina XDR display.',
      price: 1999.99,
      discount: 10,
      stock: 12,
      images: [
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Incredible performance for video editing.', user: { name: 'David Lee' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Battery life is amazing.', user: { name: 'Emma Chen' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-4': {
      id: 'elec-4',
      name: 'Sony WH-1000XM5 Headphones',
      description: 'Industry-leading noise canceling wireless headphones with exceptional sound quality. Features 30-hour battery life and crystal clear hands-free calling.',
      price: 399.99,
      discount: 20,
      stock: 35,
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Best noise canceling ever.', user: { name: 'Alex Brown' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 4, comment: 'Great for long flights.', user: { name: 'Lisa Taylor' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-5': {
      id: 'elec-5',
      name: 'PlayStation 5 Console',
      description: 'Experience lightning-fast loading with the custom SSD, deeper immersion with 3D audio technology, and new generation of incredible PlayStation games.',
      price: 499.99,
      discount: 0,
      stock: 8,
      images: [
        'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      featured: true,
      active: true,
      reviews: [
        { id: 1, rating: 5, comment: 'Next-gen gaming at its finest.', user: { name: 'Ryan Miller' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Loading times are incredible.', user: { name: 'Jessica Wang' }, createdAt: new Date().toISOString() }
      ]
    },
    'elec-6': {
      id: 'elec-6',
      name: 'iPad Air M2 256GB',
      description: 'Powerful and versatile tablet with M2 chip performance. Features an 11-inch Liquid Retina display, Apple Pencil support, and all-day battery life.',
      price: 749.99,
      discount: 7,
      stock: 22,
      images: [
        'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=800&fit=crop'
      ],
      category: { id: 'electronics', name: 'Electronics' },
      featured: false,
      active: true,
      reviews: [
        { id: 1, rating: 4, comment: 'Great for drawing and note-taking.', user: { name: 'Chris Davis' }, createdAt: new Date().toISOString() },
        { id: 2, rating: 5, comment: 'Perfect size and performance.', user: { name: 'Amy Rodriguez' }, createdAt: new Date().toISOString() }
      ]
    }
  }

  // First check if it's one of our electronic products
  if (electronicProducts[id]) {
    return NextResponse.json(electronicProducts[id])
  }

  // Try to find in database (only if not an electronic product)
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