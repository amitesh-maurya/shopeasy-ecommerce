# ShopEasy - Modern Ecommerce Platform

A full-featured ecommerce web application built with Next.js, featuring user authentication, product management, shopping cart, and admin dashboard.

**🔗 GitHub Repository**: https://github.com/amitesh-maurya/shopeasy-ecommerce

## 🚀 Features

- **Product Management**: Browse, search, and filter products by categories
- **Shopping Cart**: Add/remove items, update quantities, and persistent cart
- **User Authentication**: NextAuth.js with Google, GitHub, and credentials login
- **Admin Dashboard**: Manage products, orders, and view analytics
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Payment Integration**: Checkout system with order management
- **Multi-currency Support**: Prices in Indian Rupees (₹)

## 🔐 Demo Login (For Recruiters)

**Email**: `demo@amiteshmaurya.com`  
**Password**: `password`

Use these credentials to test the application without setting up OAuth providers.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React, Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **State Management**: React Context
- **Icons**: Lucide React
- **Styling**: Tailwind CSS

## 📦 Installation

1. Clone the repository
```bash
# Clone your GitHub repo
git clone https://github.com/amitesh-maurya/shopeasy-ecommerce.git

# Move into the project directory
cd shopeasy-ecommerce

```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

4. Set up the database
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🌐 Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_ID=your-github-client-id
GITHUB_SECRET=your-github-client-secret
DATABASE_URL="file:./dev.db"
```

## 📱 Pages & Features

- **Homepage**: Featured products and deals
- **Products**: Product catalog with filtering
- **Categories**: Browse by product categories
- **Cart**: Shopping cart management
- **Checkout**: Order placement and payment
- **Admin**: Product and order management
- **Profile**: User account and order history

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📝 API Routes

- `/api/auth/*` - Authentication endpoints
- `/api/products` - Product CRUD operations
- `/api/cart` - Cart management
- `/api/orders` - Order processing
- `/api/admin/*` - Admin operations

## 🚀 Deployment

This project is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel and it will automatically deploy.

For other platforms, run:
```bash
npm run build
npm start
```

## 📄 License

This project is for demonstration purposes.

## 👨‍💻 Developer

**Amitesh Maurya**
- 🌐 Website: [amiteshmaurya.com](https://amiteshmaurya.com)
- 📧 Email: support.shopeasy@amiteshmaurya.com
- 💼 GitHub: [@amitesh-maurya](https://github.com/amitesh-maurya)
- 🚀 Project Repository: [shopeasy-ecommerce](https://github.com/amitesh-maurya/shopeasy-ecommerce)

---

Built with ❤️ by [Amitesh Maurya](https://amiteshmaurya.com)
