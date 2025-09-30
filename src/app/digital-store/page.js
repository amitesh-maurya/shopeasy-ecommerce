import DigitalProductShowcase from '@/components/DigitalProductShowcase'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function DigitalStorePage() {
  return (
    <>
      <Navbar />
      <DigitalProductShowcase />
      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Digital Store - Premium E-books & Guides | ShopEasy',
  description: 'Discover our collection of high-quality digital products including e-books, business guides, programming tutorials, and creative resources. Instant download available.',
  keywords: 'digital products, e-books, business guides, programming tutorials, online courses, instant download'
}