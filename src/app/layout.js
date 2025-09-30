import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from '@/components/AuthProvider'
import { CartProvider } from '@/contexts/CartContext'
import NoSSR from '@/components/NoSSR'
import ErrorBoundary from '@/components/ErrorBoundary'
import PWAInstallPrompt from '@/components/PWAInstallPrompt'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ShopEasy - Your Shopping Made Simple",
  description: "Modern ecommerce platform built with Next.js. Shop quality products with secure payments and fast delivery.",
  keywords: "ecommerce, shopping, online store, products, secure payment",
  authors: [{ name: "Amitesh Maurya", url: "https://amiteshmaurya.com" }],
  creator: "Amitesh Maurya",
  publisher: "ShopEasy",
  metadataBase: new URL('https://shopeasy-ecommerce.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "ShopEasy - Your Shopping Made Simple",
    description: "Modern ecommerce platform for quality products with secure payments and fast delivery.",
    url: '/',
    siteName: 'ShopEasy',
    images: [
      {
        url: '/logo.svg',
        width: 200,
        height: 60,
        alt: 'ShopEasy Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "ShopEasy - Your Shopping Made Simple",
    description: "Modern ecommerce platform for quality products with secure payments and fast delivery.",
    images: ['/logo.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.svg', sizes: '16x16', type: 'image/svg+xml' },
      { url: '/favicon-32x32.svg', sizes: '32x32', type: 'image/svg+xml' },
    ],
    apple: { url: '/icon.svg', sizes: '180x180' },
  },
  manifest: '/manifest.json',
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'ShopEasy',
    'application-name': 'ShopEasy',
    'msapplication-TileColor': '#6366f1',
    'theme-color': '#6366f1',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <NoSSR fallback={
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading...</p>
            </div>
          </div>
        }>
          <ErrorBoundary>
            <AuthProvider>
              <CartProvider>
                <Navbar />
                {children}
                <Footer />
                <PWAInstallPrompt />
              </CartProvider>
            </AuthProvider>
          </ErrorBoundary>
        </NoSSR>
      </body>
    </html>
  );
}
