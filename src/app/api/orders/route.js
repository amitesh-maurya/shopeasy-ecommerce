import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

// GET /api/orders - Get user's orders
export async function GET(request) {
  try {
    const session = await getServerSession()
    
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

    // Parse product images
    const formattedOrders = orders.map(order => ({
      ...order,
      orderItems: order.orderItems.map(item => ({
        ...item,
        product: {
          ...item.product,
          images: JSON.parse(item.product.images || '[]')
        }
      }))
    }))

    return NextResponse.json(formattedOrders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

// POST /api/orders - Create a new order
export async function POST(request) {
  try {
    const session = await getServerSession()
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const { addressData, paymentMethod } = await request.json()

    // Get user's cart items
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: user.id },
      include: { product: true }
    })

    if (cartItems.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    // Validate stock availability
    for (const item of cartItems) {
      if (item.product.stock < item.quantity) {
        return NextResponse.json({ 
          error: `Insufficient stock for ${item.product.name}` 
        }, { status: 400 })
      }
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      const price = item.product.discount > 0 
        ? item.product.price - (item.product.price * item.product.discount / 100)
        : item.product.price
      return sum + (price * item.quantity)
    }, 0)

    // Create address if provided
    let addressId = null
    if (addressData) {
      const address = await prisma.address.create({
        data: {
          ...addressData,
          userId: user.id
        }
      })
      addressId = address.id
    }

    // Create order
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
            price: item.product.discount > 0 
              ? item.product.price - (item.product.price * item.product.discount / 100)
              : item.product.price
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

    // Update product stock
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

    // Clear cart
    await prisma.cartItem.deleteMany({
      where: { userId: user.id }
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}