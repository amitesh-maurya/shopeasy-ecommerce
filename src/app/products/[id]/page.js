'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { Star, ShoppingCart, Heart, Share2, Minus, Plus, ChevronRight, Tag, Zap } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart, loading: cartLoading } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [buyNowLoading, setBuyNowLoading] = useState(false)

  useEffect(() => {
    if (!params.id) return

    const fetchProduct = async () => {
      try {
        // Comprehensive sample products matching categories and products pages
        const sampleProducts = {
          // Electronics Category
          'elec-1': {
            id: 'elec-1',
            name: 'iPhone 15 Pro Max 256GB',
            description: 'The iPhone 15 Pro Max features a stunning titanium design with the powerful A17 Pro chip. Experience professional photography with the 48MP Main camera and 5x Telephoto zoom. Built with aerospace-grade titanium, it\'s the lightest Pro model ever. The Action button gives you a fast track to your favorite feature, and the new USB-C connector lets you charge your Mac or iPad with the same cable you use for iPhone.',
            price: 1199.99,
            discount: 5,
            stock: 25,
            images: [
              'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Amazing camera quality! The titanium build feels premium and the battery life is exceptional.', user: { name: 'John Doe' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Best iPhone ever made. The A17 Pro chip is incredibly fast.', user: { name: 'Jane Smith' }, createdAt: new Date().toISOString() },
              { id: 3, rating: 4, comment: 'Great phone but expensive. Worth it for the camera system.', user: { name: 'Mike Chen' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-2': {
            id: 'elec-2',
            name: 'Samsung Galaxy S24 Ultra',
            description: 'The Galaxy S24 Ultra redefines premium with its built-in S Pen, 200MP camera with AI-enhanced photography, and 6.8-inch Dynamic AMOLED 2X display. Features the latest Snapdragon 8 Gen 3 processor, up to 12GB RAM, and all-day battery life. The integrated S Pen offers precision and control for note-taking, drawing, and productivity tasks.',
            price: 1299.99,
            discount: 8,
            stock: 18,
            images: [
              'https://images.unsplash.com/photo-1610792516775-7004d8b62509?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1618472671187-c3045d43b5c9?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'S Pen is incredibly useful for productivity. Display is gorgeous.', user: { name: 'Mike Johnson' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Camera quality is outstanding, especially night mode.', user: { name: 'Sarah Wilson' }, createdAt: new Date().toISOString() },
              { id: 3, rating: 5, comment: 'Best Android phone I\'ve ever owned. Premium build quality.', user: { name: 'David Park' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-3': {
            id: 'elec-3',
            name: 'Sony WH-1000XM5 Headphones',
            description: 'Industry-leading noise canceling headphones with superior sound quality and 30-hour battery life. Features AI-powered noise canceling technology, crystal clear hands-free calling, and quick attention mode. The lightweight design ensures all-day comfort while delivering exceptional audio quality.',
            price: 399.99,
            discount: 15,
            stock: 35,
            images: [
              'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Best noise cancellation I\'ve ever experienced. Perfect for travel.', user: { name: 'David Kim' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great sound quality and comfortable for long listening sessions.', user: { name: 'Lisa Park' }, createdAt: new Date().toISOString() },
              { id: 3, rating: 5, comment: 'Worth every penny. Amazing for both music and calls.', user: { name: 'Tom Anderson' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-4': {
            id: 'elec-4',
            name: 'iPad Pro 12.9-inch M2',
            description: 'The most advanced iPad Pro ever with M2 chip and Liquid Retina XDR display. Perfect for professionals and creatives with support for Apple Pencil (2nd generation) and Magic Keyboard. Features advanced cameras, all-day battery life, and blazing-fast performance for demanding apps and workflows.',
            price: 1099.99,
            discount: 7,
            stock: 20,
            images: [
              'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for digital art and design work. Display is incredible.', user: { name: 'Sophie Chen' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Replaced my laptop for most tasks. M2 chip is powerful.', user: { name: 'James Wilson' }, createdAt: new Date().toISOString() }
            ]
          },

          // Computers Category
          'comp-1': {
            id: 'comp-1',
            name: 'MacBook Pro 14-inch M3',
            description: 'The MacBook Pro with M3 chip delivers incredible performance for professionals. Features a stunning Liquid Retina XDR display, up to 18GB unified memory, and up to 22 hours of battery life. Perfect for video editing, 3D rendering, and software development with its advanced thermal design and studio-quality microphones.',
            price: 1999.99,
            discount: 3,
            stock: 12,
            images: [
              'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=800&fit=crop'
            ],
            category: { id: 'computers', name: 'Computers & Laptops' },
            categoryId: 'computers',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Incredible performance for video editing! M3 chip is a game changer.', user: { name: 'Alex Chen' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Perfect for development work. Build times are incredibly fast.', user: { name: 'Emma Davis' }, createdAt: new Date().toISOString() },
              { id: 3, rating: 4, comment: 'Premium build quality and excellent display. Pricey but worth it.', user: { name: 'Ryan Tech' }, createdAt: new Date().toISOString() }
            ]
          },
          'comp-2': {
            id: 'comp-2',
            name: 'Dell XPS 13 Plus',
            description: 'Ultra-thin laptop with 13th Gen Intel processors and stunning InfinityEdge display. Perfect for productivity and portability with premium materials, advanced cooling, and all-day battery life. Features a sleek design with a capacitive function row and zero-lattice keyboard.',
            price: 1299.99,
            discount: 10,
            stock: 15,
            images: [
              'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&h=800&fit=crop'
            ],
            category: { id: 'computers', name: 'Computers & Laptops' },
            categoryId: 'computers',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Great build quality and excellent performance for business use.', user: { name: 'Robert Taylor' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Love the design and portability. Perfect for travel.', user: { name: 'Maria Garcia' }, createdAt: new Date().toISOString() }
            ]
          },

          // Gaming Category
          'game-1': {
            id: 'game-1',
            name: 'PlayStation 5 Console',
            description: 'Experience lightning-fast loading with an ultra-high speed SSD. Enjoy breathtaking immersion with Ray Tracing technology and 3D audio. The revolutionary DualSense controller brings haptic feedback and adaptive triggers to supported games. Play thousands of PS4 games with backward compatibility.',
            price: 499.99,
            discount: 0,
            stock: 8,
            images: [
              'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&h=800&fit=crop'
            ],
            category: { id: 'gaming', name: 'Gaming' },
            categoryId: 'gaming',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Amazing gaming experience! Loading times are incredible.', user: { name: 'Tyler Johnson' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'DualSense controller feels revolutionary. Graphics are stunning.', user: { name: 'Maya Rodriguez' }, createdAt: new Date().toISOString() },
              { id: 3, rating: 4, comment: 'Great console but wish it was more available. Worth the wait.', user: { name: 'Gaming Pro' }, createdAt: new Date().toISOString() }
            ]
          },
          'game-2': {
            id: 'game-2',
            name: 'Gaming Mechanical Keyboard RGB',
            description: 'Professional gaming mechanical keyboard with RGB backlighting, cherry MX switches, and programmable keys. Features anti-ghosting technology, dedicated media controls, and customizable per-key RGB lighting. Perfect for competitive gaming and productivity.',
            price: 159.99,
            discount: 20,
            stock: 25,
            images: [
              'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1587829741301-dc798b83Add3?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600&h=800&fit=crop'
            ],
            category: { id: 'gaming', name: 'Gaming' },
            categoryId: 'gaming',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for competitive gaming. Cherry MX switches feel great.', user: { name: 'Esports Player' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great tactile feedback and RGB customization is awesome.', user: { name: 'PC Builder' }, createdAt: new Date().toISOString() }
            ]
          },

          // Fashion & Clothing Category
          'cloth-1': {
            id: 'cloth-1',
            name: 'Designer Denim Jeans',
            description: 'Premium quality denim jeans with modern fit and classic styling. Crafted from high-quality cotton denim with a comfortable stretch blend. Features classic five-pocket design, reinforced stress points, and a timeless cut that works for any occasion.',
            price: 89.99,
            discount: 15,
            stock: 30,
            images: [
              'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&h=800&fit=crop'
            ],
            category: { id: 'clothing', name: 'Fashion & Clothing' },
            categoryId: 'clothing',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect fit and excellent quality. Very comfortable.', user: { name: 'Rachel Green' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Good quality denim and great styling. Runs true to size.', user: { name: 'Mark Thompson' }, createdAt: new Date().toISOString() }
            ]
          },
          'cloth-2': {
            id: 'cloth-2',
            name: 'Athletic Running Shoes',
            description: 'High-performance running shoes with advanced cushioning and breathable mesh upper. Features responsive foam midsole, durable rubber outsole, and engineered mesh for optimal airflow. Perfect for runners, athletes, and fitness enthusiasts.',
            price: 129.99,
            discount: 12,
            stock: 40,
            images: [
              'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=800&fit=crop'
            ],
            category: { id: 'clothing', name: 'Fashion & Clothing' },
            categoryId: 'clothing',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Great for long runs. Comfortable and supportive.', user: { name: 'Kevin Runner' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Comfortable and durable. Good value for the price.', user: { name: 'Sarah Fitness' }, createdAt: new Date().toISOString() }
            ]
          },

          // Home & Garden Category
          'home-1': {
            id: 'home-1',
            name: 'Modern Coffee Table',
            description: 'Sleek and modern coffee table with tempered glass top and solid wooden legs. Perfect centerpiece for your living room with its minimalist design and premium materials. Features rounded corners for safety and easy-to-clean surfaces.',
            price: 299.99,
            discount: 18,
            stock: 15,
            images: [
              'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=800&fit=crop'
            ],
            category: { id: 'home', name: 'Home & Garden' },
            categoryId: 'home',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Beautiful design and excellent quality. Perfect for modern homes.', user: { name: 'Interior Designer' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Love the minimalist design. Easy to assemble.', user: { name: 'Home Owner' }, createdAt: new Date().toISOString() }
            ]
          },
          'home-2': {
            id: 'home-2',
            name: 'Aromatherapy Essential Oil Diffuser',
            description: 'Ultrasonic essential oil diffuser with color-changing LED lights and multiple timer settings. Creates a relaxing atmosphere with whisper-quiet operation and automatic shut-off safety feature. Perfect for bedrooms, living rooms, and offices.',
            price: 59.99,
            discount: 25,
            stock: 35,
            images: [
              'https://images.unsplash.com/photo-1583184082049-7a4b0e6195f3?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop'
            ],
            category: { id: 'home', name: 'Home & Garden' },
            categoryId: 'home',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Very relaxing and quiet operation. Love the LED lights.', user: { name: 'Wellness Guru' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great for meditation and creating a calm atmosphere.', user: { name: 'Zen Master' }, createdAt: new Date().toISOString() }
            ]
          },

          // Sports Category Products
          '33': {
            id: '33',
            name: 'Running Shoes',
            description: 'Lightweight performance running shoes with advanced cushioning technology. Features breathable mesh upper, responsive foam midsole, and durable rubber outsole. Perfect for runners of all levels with superior comfort and performance.',
            price: 89.99,
            discount: 25,
            stock: 50,
            images: [
              'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=800&fit=crop'
            ],
            category: { id: 'sports', name: 'Sports' },
            categoryId: 'sports',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Excellent running shoes! Very comfortable for long runs.', user: { name: 'Marathon Mike' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great value for money. Good cushioning and support.', user: { name: 'Fitness Sarah' }, createdAt: new Date().toISOString() }
            ]
          },
          '34': {
            id: '34',
            name: 'Yoga Mat Set',
            description: 'Premium non-slip yoga mat with carrying strap and blocks. Made from eco-friendly TPE material with excellent grip and cushioning. Perfect for yoga, pilates, and fitness exercises.',
            price: 34.99,
            discount: 30,
            stock: 35,
            images: [
              'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1506629905607-c6b87e7b0b92?w=600&h=800&fit=crop'
            ],
            category: { id: 'sports', name: 'Sports' },
            categoryId: 'sports',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for my daily yoga practice. Non-slip surface is amazing.', user: { name: 'Yoga Master' }, createdAt: new Date().toISOString() }
            ]
          },

          // Fashion Category Products  
          'fashion-1': {
            id: 'fashion-1',
            name: 'Nike Air Max 270',
            description: 'Comfortable running shoes with Max Air unit and breathable mesh upper. Features modern design with excellent cushioning and support for all-day wear.',
            price: 129.99,
            discount: 20,
            stock: 40,
            images: [
              'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Amazing shoes! Very comfortable and stylish.', user: { name: 'Sneaker Head' }, createdAt: new Date().toISOString() }
            ]
          },

          // Home & Garden Category Products
          'home-3': {
            id: 'home-3',
            name: 'Artificial Fiddle Leaf Tree',
            description: 'Large artificial fiddle leaf fig tree, perfect for home decor. Realistic looking with natural trunk and vibrant green leaves. No maintenance required.',
            price: 89.99,
            discount: 31,
            stock: 25,
            images: [
              'https://images.unsplash.com/photo-1463154545680-d59320fd685d?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=800&fit=crop'
            ],
            category: { id: 'home-garden', name: 'Home & Garden' },
            categoryId: 'home-garden',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Looks very realistic and adds great ambiance to my living room.', user: { name: 'Plant Lover' }, createdAt: new Date().toISOString() }
            ]
          },

          // Additional Electronics Products
          'elec-5': {
            id: 'elec-5',
            name: 'iPad Air 5th Generation',
            description: 'Powerful tablet with M1 chip and 10.9-inch Liquid Retina display. Perfect for creativity, productivity, and entertainment with all-day battery life and support for Apple Pencil.',
            price: 799.99,
            discount: 8,
            stock: 35,
            images: [
              'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for digital art and note-taking. M1 chip is incredibly fast.', user: { name: 'Digital Artist' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great display quality and battery life.', user: { name: 'Student' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-6': {
            id: 'elec-6',
            name: 'Apple Watch Series 9',
            description: 'Advanced smartwatch with health monitoring and fitness tracking. Features ECG app, blood oxygen monitoring, and comprehensive workout tracking.',
            price: 429.99,
            discount: 5,
            stock: 50,
            images: [
              'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1510017098667-27dfc8f7e705?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1569950767227-9d25b9cd9b90?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Amazing health tracking features. Love the fitness apps.', user: { name: 'Fitness Enthusiast' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Great build quality and seamless iPhone integration.', user: { name: 'Apple User' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-7': {
            id: 'elec-7',
            name: 'Nintendo Switch OLED',
            description: 'Portable gaming console with vibrant OLED screen. Enhanced audio, improved kickstand, and wired LAN port for docked gaming.',
            price: 349.99,
            discount: 10,
            stock: 25,
            images: [
              'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1606665673433-88648fd4152a?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1555864326-5cf22ef123cf?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'OLED screen is gorgeous. Perfect for both handheld and docked gaming.', user: { name: 'Gamer' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Great game library and portability.', user: { name: 'Nintendo Fan' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-8': {
            id: 'elec-8',
            name: 'Canon EOS R6 Mark II',
            description: 'Professional mirrorless camera with 24.2MP full-frame sensor. Advanced autofocus, 4K video recording, and exceptional low-light performance.',
            price: 2499.99,
            discount: 15,
            stock: 15,
            images: [
              'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1617005082133-7e40424a8668?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1606618705351-b1bbea7a7f47?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Outstanding image quality and autofocus system.', user: { name: 'Professional Photographer' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Perfect for both photos and video work.', user: { name: 'Content Creator' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-9': {
            id: 'elec-9',
            name: 'AirPods Pro 2nd Generation',
            description: 'Active noise cancellation with spatial audio technology. Personalized spatial audio with dynamic head tracking for immersive listening.',
            price: 249.99,
            discount: 12,
            stock: 40,
            images: [
              'https://images.unsplash.com/photo-1606220588913-b3aee7eb5ac8?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Best wireless earbuds I\'ve ever used. ANC is incredible.', user: { name: 'Music Lover' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Spatial audio is amazing for movies and music.', user: { name: 'Audiophile' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-10': {
            id: 'elec-10',
            name: 'Samsung 55" QLED 4K TV',
            description: 'Quantum dot technology with HDR10+ and smart TV features. AI-powered upscaling and advanced gaming features for console gaming.',
            price: 899.99,
            discount: 20,
            stock: 12,
            images: [
              'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Amazing picture quality and smart features work perfectly.', user: { name: 'Home Theater Fan' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great for gaming with low input lag.', user: { name: 'Console Gamer' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-11': {
            id: 'elec-11',
            name: 'Bose QuietComfort Earbuds',
            description: 'World-class noise cancellation in a wireless earbud design. Comfortable fit with multiple ear tip sizes and long battery life.',
            price: 279.99,
            discount: 18,
            stock: 30,
            images: [
              'https://images.unsplash.com/photo-1590658165737-15a047b04b73?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1585298723682-5e4953acfe45?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1582655969895-45d31f64c3a6?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Incredible noise cancellation. Perfect for travel and commuting.', user: { name: 'Frequent Traveler' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Comfortable for long listening sessions.', user: { name: 'Podcast Listener' }, createdAt: new Date().toISOString() }
            ]
          },
          'elec-12': {
            id: 'elec-12',
            name: 'Logitech MX Master 3S',
            description: 'Advanced wireless mouse with precision tracking and customizable buttons. Ergonomic design with ultra-fast scrolling and multi-device connectivity.',
            price: 89.99,
            discount: 15,
            stock: 50,
            images: [
              'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1623337284806-7eaac00ce67c?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1664654712923-e08aa0c1e7ad?w=600&h=800&fit=crop'
            ],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Great for productivity work. Customizable buttons are very useful.', user: { name: 'Designer' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Best mouse I\'ve ever used. Smooth scrolling and perfect precision.', user: { name: 'Developer' }, createdAt: new Date().toISOString() }
            ]
          },

          // Fashion Products
          'fashion-1': {
            id: 'fashion-1',
            name: 'Nike Air Max 270',
            description: 'Comfortable running shoes with Max Air unit and breathable mesh upper. Modern design with excellent cushioning for all-day wear.',
            price: 129.99,
            discount: 20,
            stock: 40,
            images: [
              'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Amazing shoes! Very comfortable and stylish.', user: { name: 'Sneaker Head' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great for both running and casual wear.', user: { name: 'Runner' }, createdAt: new Date().toISOString() }
            ]
          },
          'fashion-2': {
            id: 'fashion-2',
            name: 'Levi\'s 501 Original Jeans',
            description: 'Classic straight-fit jeans made from premium denim. Timeless design with authentic vintage details and comfortable fit.',
            price: 89.99,
            discount: 15,
            stock: 60,
            images: [
              'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Good quality denim. Classic fit that never goes out of style.', user: { name: 'Fashion Enthusiast' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Perfect fit and great quality. True to size.', user: { name: 'Denim Lover' }, createdAt: new Date().toISOString() }
            ]
          },
          'fashion-3': {
            id: 'fashion-3',
            name: 'Adidas Ultraboost 22',
            description: 'High-performance running shoes with Boost midsole technology. Responsive cushioning and breathable Primeknit upper.',
            price: 179.99,
            discount: 12,
            stock: 35,
            images: [
              'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1578116922645-3976907be6ac?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Outstanding performance shoes. Great for long distance running.', user: { name: 'Marathon Runner' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Most comfortable running shoes I\'ve ever worn.', user: { name: 'Athletic Coach' }, createdAt: new Date().toISOString() }
            ]
          },
          'fashion-4': {
            id: 'fashion-4',
            name: 'Ray-Ban Aviator Sunglasses',
            description: 'Classic aviator sunglasses with polarized lenses. Iconic design with superior UV protection and durable metal frame.',
            price: 149.99,
            discount: 8,
            stock: 25,
            images: [
              'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Classic style that never goes out of fashion. Great quality.', user: { name: 'Style Icon' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Perfect fit and excellent UV protection.', user: { name: 'Outdoor Enthusiast' }, createdAt: new Date().toISOString() }
            ]
          },
          'fashion-5': {
            id: 'fashion-5',
            name: 'Uniqlo Cashmere Sweater',
            description: 'Premium cashmere blend sweater in multiple colors. Soft, lightweight, and perfect for layering in any season.',
            price: 79.99,
            discount: 25,
            stock: 45,
            images: [
              'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1584463618531-f63a7ccaa8c1?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Incredibly soft and warm. Great value for cashmere.', user: { name: 'Fashion Blogger' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Beautiful colors and comfortable fit.', user: { name: 'Comfort Seeker' }, createdAt: new Date().toISOString() }
            ]
          },
          'fashion-6': {
            id: 'fashion-6',
            name: 'Tommy Hilfiger Polo Shirt',
            description: 'Classic fit polo shirt with signature logo embroidery. Premium cotton pique fabric with timeless preppy style.',
            price: 49.99,
            discount: 18,
            stock: 55,
            images: [
              'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1564859228273-274232fdb516?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Great quality polo. Perfect for casual and business casual.', user: { name: 'Professional' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Classic design and comfortable fabric.', user: { name: 'Preppy Style' }, createdAt: new Date().toISOString() }
            ]
          },
          'fashion-7': {
            id: 'fashion-7',
            name: 'Calvin Klein Watch',
            description: 'Minimalist stainless steel watch with leather strap. Elegant design perfect for both casual and formal occasions.',
            price: 199.99,
            discount: 22,
            stock: 20,
            images: [
              'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Beautiful minimalist design. Goes with everything.', user: { name: 'Watch Collector' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Excellent build quality and elegant appearance.', user: { name: 'Business Professional' }, createdAt: new Date().toISOString() }
            ]
          },
          'fashion-8': {
            id: 'fashion-8',
            name: 'North Face Jacket',
            description: 'Waterproof outdoor jacket with thermal insulation. Perfect for hiking, camping, and everyday outdoor activities.',
            price: 249.99,
            discount: 30,
            stock: 30,
            images: [
              'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=600&h=800&fit=crop'
            ],
            category: { id: 'fashion', name: 'Fashion' },
            categoryId: 'fashion',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Excellent protection from the elements. Very durable.', user: { name: 'Outdoor Adventurer' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Perfect for winter hiking and everyday wear.', user: { name: 'Hiker' }, createdAt: new Date().toISOString() }
            ]
          },

          // Sports Products 
          'sports-1': {
            id: 'sports-1',
            name: 'Running Shoes',
            description: 'Lightweight performance running shoes with advanced cushioning technology. Engineered for speed and comfort.',
            price: 89.99,
            discount: 25,
            stock: 45,
            images: [
              'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1578116922645-3976907be6ac?w=600&h=800&fit=crop'
            ],
            category: { id: 'sports', name: 'Sports' },
            categoryId: 'sports',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for long distance running. Very comfortable.', user: { name: 'Marathon Runner' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great cushioning and lightweight design.', user: { name: 'Athletic Trainer' }, createdAt: new Date().toISOString() }
            ]
          },
          'sports-2': {
            id: 'sports-2',
            name: 'Yoga Mat Set',
            description: 'Premium non-slip yoga mat with carrying strap and blocks. Eco-friendly material perfect for all yoga practices.',
            price: 34.99,
            discount: 30,
            stock: 60,
            images: [
              'https://images.unsplash.com/photo-1506629905607-c6b87e7b0b92?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=800&fit=crop'
            ],
            category: { id: 'sports', name: 'Sports' },
            categoryId: 'sports',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for my daily yoga practice. Non-slip surface is amazing.', user: { name: 'Yoga Master' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Good quality mat with excellent grip.', user: { name: 'Fitness Enthusiast' }, createdAt: new Date().toISOString() }
            ]
          },
          'sports-3': {
            id: 'sports-3',
            name: 'Basketball',
            description: 'Official size outdoor/indoor basketball with superior grip. Professional quality for competitive play.',
            price: 24.99,
            discount: 28,
            stock: 40,
            images: [
              'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1593786481516-bfba2794c81e?w=600&h=800&fit=crop'
            ],
            category: { id: 'sports', name: 'Sports' },
            categoryId: 'sports',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Great bounce and grip. Perfect for outdoor courts.', user: { name: 'Basketball Player' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Durable and good quality for the price.', user: { name: 'Coach' }, createdAt: new Date().toISOString() }
            ]
          },
          'sports-4': {
            id: 'sports-4',
            name: 'Resistance Band Set',
            description: '5-piece resistance band set with door anchor and workout guide. Perfect for home fitness and strength training.',
            price: 19.99,
            discount: 33,
            stock: 70,
            images: [
              'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=800&fit=crop'
            ],
            category: { id: 'sports', name: 'Sports' },
            categoryId: 'sports',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Great for home workouts. Multiple resistance levels.', user: { name: 'Home Fitness' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Compact and versatile. Perfect for travel.', user: { name: 'Personal Trainer' }, createdAt: new Date().toISOString() }
            ]
          },

          // Home & Garden Products
          'home-1': {
            id: 'home-1',
            name: 'Modern Coffee Table',
            description: 'Sleek and modern coffee table with tempered glass top and solid wooden legs. Perfect centerpiece for your living room.',
            price: 299.99,
            discount: 18,
            stock: 15,
            images: [
              'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=800&fit=crop'
            ],
            category: { id: 'home-garden', name: 'Home & Garden' },
            categoryId: 'home-garden',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Beautiful design and excellent quality. Perfect for modern homes.', user: { name: 'Interior Designer' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Love the minimalist design. Easy to assemble.', user: { name: 'Home Owner' }, createdAt: new Date().toISOString() }
            ]
          },
          'home-2': {
            id: 'home-2',
            name: 'Aromatherapy Diffuser',
            description: 'Ultrasonic essential oil diffuser with color-changing LED lights and multiple timer settings. Creates a relaxing atmosphere.',
            price: 59.99,
            discount: 25,
            stock: 35,
            images: [
              'https://images.unsplash.com/photo-1583184082049-7a4b0e6195f3?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1603251379711-09ac4c9c96bb?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop'
            ],
            category: { id: 'home-garden', name: 'Home & Garden' },
            categoryId: 'home-garden',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Very relaxing and quiet operation. Love the LED lights.', user: { name: 'Wellness Guru' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 4, comment: 'Great for meditation and creating a calm atmosphere.', user: { name: 'Zen Master' }, createdAt: new Date().toISOString() }
            ]
          },
          'home-4': {
            id: 'home-4',
            name: 'Garden Tool Set',
            description: 'Professional 10-piece garden tool set with ergonomic handles. Everything you need for gardening and yard maintenance.',
            price: 45.99,
            discount: 33,
            stock: 25,
            images: [
              'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&h=800&fit=crop'
            ],
            category: { id: 'home-garden', name: 'Home & Garden' },
            categoryId: 'home-garden',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Good quality tools for the price. Ergonomic handles are comfortable.', user: { name: 'Gardening Enthusiast' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Complete set with everything I needed for my garden.', user: { name: 'Home Gardener' }, createdAt: new Date().toISOString() }
            ]
          },
          'home-5': {
            id: 'home-5',
            name: 'Modern Table Lamp',
            description: 'Minimalist LED table lamp with touch control and USB charging port. Perfect for bedside or desk use.',
            price: 39.99,
            discount: 33,
            stock: 40,
            images: [
              'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=800&fit=crop'
            ],
            category: { id: 'home-garden', name: 'Home & Garden' },
            categoryId: 'home-garden',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Clean design and convenient USB charging. Great for reading.', user: { name: 'Book Lover' }, createdAt: new Date().toISOString() },
              { id: 2, rating: 5, comment: 'Perfect bedside lamp with adjustable brightness.', user: { name: 'Interior Decorator' }, createdAt: new Date().toISOString() }
            ]
          }
        }

        // Check if product exists in sample data first
        if (sampleProducts[params.id]) {
          setProduct(sampleProducts[params.id])
          return
        }

        // Fallback to API if not in sample data
        const response = await fetch(`/api/products/${params.id}`)
        if (response.ok) {
          const data = await response.json()
          setProduct(data)
        } else {
          // Product not found
          setProduct(null)
        }
      } catch (error) {
        console.error('Error fetching product:', error)
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [params.id])

  const handleAddToCart = async () => {
    const success = await addToCart(product.id, quantity, product)
    if (success) {
      // Reset quantity to 1 after successful add
      setQuantity(1)
    }
  }

  const handleBuyNow = async () => {
    setBuyNowLoading(true)
    try {
      // Add to cart first
      const success = await addToCart(product.id, quantity, product)
      if (success) {
        // Redirect to checkout page
        router.push('/checkout')
      }
    } catch (error) {
      console.error('Error during buy now:', error)
    } finally {
      setBuyNowLoading(false)
    }
  }

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, Math.min(product.stock, prev + change)))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[70px]">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-4">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-gray-300 rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[70px]">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-4">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <p className="text-gray-600">The product you&apos;re looking for doesn&apos;t exist.</p>
          </div>
        </div>
      </div>
    )
  }

  const averageRating = product.reviews.length > 0 
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length 
    : 0

  const finalPrice = product.discount > 0 
    ? product.price - (product.price * product.discount / 100) 
    : product.price

  return (
    <div className="min-h-screen bg-gray-50 pt-[70px]">

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/products" className="hover:text-indigo-600 transition-colors">Products</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/categories?category=${product?.category?.id}`} className="hover:text-indigo-600 transition-colors">
            {product?.category?.name}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">{product?.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square relative">
              <Image
                src={product.images[selectedImage] || '/api/placeholder/600/600'}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
              />
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-sm font-semibold rounded">
                  -{product.discount}% OFF
                </span>
              )}
            </div>
            
            {/* Image Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 relative rounded-md overflow-hidden border-2 ${
                      selectedImage === index ? 'border-indigo-500' : 'border-gray-300'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {/* Category Badge */}
              <div className="flex items-center space-x-2 mb-3">
                <Link 
                  href={`/categories?category=${product.category.id}`}
                  className="inline-flex items-center space-x-1 bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-indigo-200 transition-colors"
                >
                  <Tag className="h-3 w-3" />
                  <span>{product.category.name}</span>
                </Link>
                {product.featured && (
                  <span className="inline-flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                    ⭐ Featured
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>
            </div>

            {/* Rating */}
            {product.reviews.length > 0 && (
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(averageRating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {averageRating.toFixed(1)} ({product.reviews.length} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">
                ₹{finalPrice.toFixed(0)}
              </span>
              {product.discount > 0 && (
                <span className="text-xl text-gray-500 line-through">
                  ₹{product.price.toFixed(0)}
                </span>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Description</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>

            {/* Stock Status */}
            <div>
              {product.stock > 0 ? (
                <p className="text-green-600 font-medium">
                  {product.stock > 10 ? 'In Stock' : `Only ${product.stock} left!`}
                </p>
              ) : (
                <p className="text-red-600 font-medium">Out of Stock</p>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            {product.stock > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-gray-700">Quantity:</label>
                  <div className="flex items-center border border-gray-700 rounded-md">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      className="p-2 hover:bg-gray-100 text-gray-700"
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-2 font-medium text-gray-700">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      className="p-2 hover:bg-gray-100 text-gray-700"
                      disabled={quantity >= product.stock}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Primary Action Buttons */}
                  <div className="flex space-x-3">
                    <button
                      onClick={handleAddToCart}
                      disabled={cartLoading}
                      className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                    >
                      <ShoppingCart className="h-5 w-5" />
                      <span>{cartLoading ? 'Adding...' : 'Add to Cart'}</span>
                    </button>
                    
                    <button
                      onClick={handleBuyNow}
                      disabled={buyNowLoading || cartLoading}
                      className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                    >
                      <Zap className="h-5 w-5" />
                      <span>{buyNowLoading ? 'Processing...' : 'Buy Now'}</span>
                    </button>
                  </div>
                  
                  {/* Secondary Action Buttons */}
                  <div className="flex space-x-3">
                    <button className="flex-1 p-3 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700 flex items-center justify-center space-x-2">
                      <Heart className="h-5 w-5" />
                      <span>Add to Wishlist</span>
                    </button>
                    
                    <button className="flex-1 p-3 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700 flex items-center justify-center space-x-2">
                      <Share2 className="h-5 w-5" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Specifications */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Details</h2>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">Category:</span>
                <Link 
                  href={`/categories?category=${product.category.id}`}
                  className="text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  {product.category.name}
                </Link>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">Stock:</span>
                <span className={`font-medium ${
                  product.stock > 10 ? 'text-green-600' : 
                  product.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">Status:</span>
                <span className="font-medium text-green-600">
                  {product.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">Featured:</span>
                <span className={`font-medium ${
                  product.featured ? 'text-yellow-600' : 'text-gray-600'
                }`}>
                  {product.featured ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Categories */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Link 
              href="/categories?category=electronics"
              className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow group"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-200 transition-colors">
                  <span className="text-blue-600 text-xl">📱</span>
                </div>
                <h3 className="font-medium text-gray-900 text-sm">Electronics</h3>
              </div>
            </Link>
            <Link 
              href="/categories?category=computers"
              className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow group"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-indigo-200 transition-colors">
                  <span className="text-indigo-600 text-xl">💻</span>
                </div>
                <h3 className="font-medium text-gray-900 text-sm">Computers</h3>
              </div>
            </Link>
            <Link 
              href="/categories?category=gaming"
              className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow group"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-red-200 transition-colors">
                  <span className="text-red-600 text-xl">🎮</span>
                </div>
                <h3 className="font-medium text-gray-900 text-sm">Gaming</h3>
              </div>
            </Link>
            <Link 
              href="/categories?category=clothing"
              className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow group"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-purple-200 transition-colors">
                  <span className="text-purple-600 text-xl">👕</span>
                </div>
                <h3 className="font-medium text-gray-900 text-sm">Fashion</h3>
              </div>
            </Link>
            <Link 
              href="/categories?category=home"
              className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow group"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-green-200 transition-colors">
                  <span className="text-green-600 text-xl">🏠</span>
                </div>
                <h3 className="font-medium text-gray-900 text-sm">Home & Garden</h3>
              </div>
            </Link>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
            <div className="space-y-6">
              {product.reviews.map((review) => (
                <div key={review.id} className="bg-white p-4 rounded-lg shadow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-medium text-gray-900">
                      {review.user?.name || 'Anonymous'}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {review.comment && (
                    <p className="text-gray-600">{review.comment}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  )
}