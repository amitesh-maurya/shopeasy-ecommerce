import { NextResponse } from 'next/server'
import { denyUnlessAdmin } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const denied = await denyUnlessAdmin()
    if (denied) return denied

    const totalUsers = await prisma.user.count()
    const totalProducts = await prisma.product.count()
    const totalOrders = await prisma.order.count()

    const orders = await prisma.order.findMany({
      select: {
        total: true
      }
    })
    
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)

    const stats = {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    )
  }
}