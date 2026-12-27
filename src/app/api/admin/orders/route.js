import { NextResponse } from 'next/server'
import { denyUnlessAdmin } from '@/lib/admin'
import { prisma } from '@/lib/prisma'
import { parsePositiveInt } from '@/lib/validation'

export async function GET(request) {
  try {
    const denied = await denyUnlessAdmin()
    if (denied) return denied

    const { searchParams } = new URL(request.url)
    const limit = parsePositiveInt(searchParams.get('limit'), 100, 100)

    const orders = await prisma.order.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        orderItems: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                price: true
              }
            }
          }
        },
        address: true
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: limit
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching admin orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}