import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { denyUnlessAdmin } from '@/lib/admin'
import { isObjectId, parsePositiveInt, parseProduct } from '@/lib/validation'

// GET /api/products - Get all products with optional filtering
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parsePositiveInt(searchParams.get('page'), 1, 10000)
    const limit = parsePositiveInt(searchParams.get('limit'), 12, 50)
    const category = searchParams.get('category')
    const search = searchParams.get('search')?.slice(0, 100)
    const featured = searchParams.get('featured') === 'true'

    if (category && !isObjectId(category)) {
      return NextResponse.json({ error: 'Invalid category' }, { status: 400 })
    }

    const skip = (page - 1) * limit

    const where = {
      active: true,
      ...(category && { categoryId: category }),
      ...(featured && { featured: true }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } }
        ]
      })
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: true,
          reviews: true,
          _count: {
            select: { reviews: true }
          }
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ])

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

// POST /api/products - Create a new product (admin only)
export async function POST(request) {
  try {
    const denied = await denyUnlessAdmin()
    if (denied) return denied

    const { data, error } = parseProduct(await request.json().catch(() => null))
    if (error) {
      return NextResponse.json({ error }, { status: 400 })
    }

    const product = await prisma.product.create({
      data,
      include: {
        category: true
      }
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
