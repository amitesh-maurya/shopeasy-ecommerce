import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/authOptions'
import { prisma } from '@/lib/prisma'
import { promises as fs } from 'fs'
import path from 'path'

export async function GET(request, { params }) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { productId } = params
    
    // Verify user has purchased this product
    const purchase = await prisma.order.findFirst({
      where: {
        userEmail: session.user.email,
        status: 'COMPLETED',
        orderItems: {
          some: {
            productId: parseInt(productId)
          }
        }
      },
      include: {
        orderItems: {
          include: {
            product: true
          }
        }
      }
    })

    if (!purchase) {
      return NextResponse.json({ 
        error: 'Product not purchased or order not completed' 
      }, { status: 403 })
    }

    // Get the specific product from the order
    const orderItem = purchase.orderItems.find(
      item => item.productId === parseInt(productId)
    )

    if (!orderItem) {
      return NextResponse.json({ 
        error: 'Product not found in order' 
      }, { status: 404 })
    }

    const product = orderItem.product

    // Log download attempt
    console.log(`Download requested: ${product.name} by ${session.user.email}`)

    // For demo purposes, we'll return a sample PDF
    // In production, you'd serve actual files from secure storage
    const mockPdfContent = generateMockPdf(product.name)
    
    // Set appropriate headers for file download
    const headers = new Headers()
    headers.set('Content-Type', 'application/pdf')
    headers.set('Content-Disposition', `attachment; filename="${product.name.replace(/[^a-zA-Z0-9]/g, '_')}.pdf"`)
    headers.set('Cache-Control', 'private, no-cache')

    return new NextResponse(mockPdfContent, {
      status: 200,
      headers
    })

  } catch (error) {
    console.error('Download error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

// Generate a mock PDF content for demonstration
function generateMockPdf(productName) {
  // This is a minimal PDF structure for demo purposes
  // In production, you'd serve actual PDF files
  const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 5 0 R
>>
>>
>>
endobj

4 0 obj
<<
/Length 100
>>
stream
BT
/F1 24 Tf
50 700 Td
(${productName}) Tj
0 -50 Td
(Thank you for your purchase!) Tj
0 -30 Td
(This is a sample digital product.) Tj
ET
endstream
endobj

5 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj

xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000274 00000 n 
0000000425 00000 n 
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
523
%%EOF`

  return Buffer.from(pdfContent, 'utf-8')
}

// Rate limiting middleware (simple implementation)
const downloadAttempts = new Map()

function checkRateLimit(userEmail) {
  const now = Date.now()
  const userAttempts = downloadAttempts.get(userEmail) || []
  
  // Remove attempts older than 1 hour
  const recentAttempts = userAttempts.filter(time => now - time < 3600000)
  
  // Limit to 10 downloads per hour
  if (recentAttempts.length >= 10) {
    return false
  }
  
  recentAttempts.push(now)
  downloadAttempts.set(userEmail, recentAttempts)
  return true
}