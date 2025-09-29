import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Simple admin check - in production, use proper role-based authentication
    if (session.user.email !== 'support.shopeasy@amiteshmaurya.com') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Get total users
    const totalUsers = await prisma.user.count()

    // Get total products
    const totalProducts = await prisma.product.count()

    // Get total orders
    const totalOrders = await prisma.order.count()

    // Get total revenue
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