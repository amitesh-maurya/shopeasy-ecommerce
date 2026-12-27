import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/authOptions'
import { isObjectId, parseQuantity } from '@/lib/validation'

// PUT /api/cart/[id] - Update cart item quantity
export async function PUT(request, { params }) {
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

    const { id } = await params
    const body = await request.json().catch(() => null)
    const quantity = parseQuantity(body?.quantity)

    if (!isObjectId(id)) {
      return NextResponse.json({ error: 'Cart item not found' }, { status: 404 })
    }
    if (quantity === null) {
      return NextResponse.json({ error: 'Quantity must be a whole number from 1 to 99' }, { status: 400 })
    }

    const cartItem = await prisma.cartItem.findFirst({
      where: {
        id: id,
        userId: user.id
      },
      include: { product: true }
    })

    if (!cartItem) {
      return NextResponse.json({ error: 'Cart item not found' }, { status: 404 })
    }

    if (quantity > cartItem.product.stock) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 })
    }

    const updatedItem = await prisma.cartItem.update({
      where: { id: id },
      data: { quantity: quantity },
      include: {
        product: {
          include: { category: true }
        }
      }
    })

    return NextResponse.json(updatedItem)
  } catch (error) {
    console.error('Error updating cart item:', error)
    return NextResponse.json({ error: 'Failed to update cart item' }, { status: 500 })
  }
}

// DELETE /api/cart/[id] - Remove item from cart
export async function DELETE(request, { params }) {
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

    const { id } = await params
    if (!isObjectId(id)) {
      return NextResponse.json({ error: 'Cart item not found' }, { status: 404 })
    }

    // Scoped to the user so one user cannot delete another's item
    const cartItem = await prisma.cartItem.findFirst({
      where: {
        id: id,
        userId: user.id
      }
    })

    if (!cartItem) {
      return NextResponse.json({ error: 'Cart item not found' }, { status: 404 })
    }

    await prisma.cartItem.delete({
      where: { id: id }
    })

    return NextResponse.json({ message: 'Item removed from cart' })
  } catch (error) {
    console.error('Error removing cart item:', error)
    return NextResponse.json({ error: 'Failed to remove cart item' }, { status: 500 })
  }
}