import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { denyUnlessAdmin } from '@/lib/admin'
import { parseCategory } from '@/lib/validation'

// GET /api/categories - Get all categories
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { products: true }
        }
      },
      orderBy: { name: 'asc' }
    })

    return NextResponse.json(categories)
  } catch (error) {
    console.error('Error fetching categories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    )
  }
}

// POST /api/categories - Create a new category (admin only)
export async function POST(request) {
  try {
    const denied = await denyUnlessAdmin()
    if (denied) return denied

    const { data, error } = parseCategory(await request.json().catch(() => null))
    if (error) {
      return NextResponse.json({ error }, { status: 400 })
    }

    const category = await prisma.category.create({ data })

    return NextResponse.json(category, { status: 201 })
  } catch (error) {
    console.error('Error creating category:', error)
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    )
  }
}