import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/authOptions'
import { discountedPrice, parseAddress } from '@/lib/validation'

// GET /api/orders - Get user's orders
export async function GET(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: {
        orderItems: {
          include: {
            product: {
              include: { category: true }
            }
          }
        },
        address: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

// POST /api/orders - Create a new order
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const body = await request.json().catch(() => null)
    const address = body?.addressData ? parseAddress(body.addressData) : null
    if (body?.addressData && !address) {
      return NextResponse.json({ error: 'Invalid address' }, { status: 400 })
    }

    // Prices and quantities come from the server-side cart, never from the request.
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: user.id },
      include: { product: true }
    })

    if (cartItems.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    for (const item of cartItems) {
      if (item.product.stock < item.quantity) {
        return NextResponse.json({ 
          error: `Insufficient stock for ${item.product.name}` 
        }, { status: 400 })
      }
    }

    const total = cartItems.reduce(
      (sum, item) => sum + discountedPrice(item.product) * item.quantity,
      0
    )

    let addressId = null
    if (address) {
      const created = await prisma.address.create({
        data: {
          ...address,
          userId: user.id
        }
      })
      addressId = created.id
    }

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        total,
        status: 'PENDING',
        addressId,
        orderItems: {
          create: cartItems.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: discountedPrice(item.product)
          }))
        }
      },
      include: {
        orderItems: {
          include: {
            product: true
          }
        },
        address: true
      }
    })

    for (const item of cartItems) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity
          }
        }
      })
    }

    await prisma.cartItem.deleteMany({
      where: { userId: user.id }
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}