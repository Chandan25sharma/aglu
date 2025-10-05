# 🛒 Aglu E-Commerce Platform

A modern, full-stack e-commerce platform built with separate frontend applications and a robust backend API. Features customer shopping experience, admin dashboard, and comprehensive product management.

## 🏗️ Project Structure

```
ecommerce-project/
│
├── frontend-customer/          # Customer Website (Port 3000)
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/         # UI components (Navbar, Footer, ProductCard)
│   │   ├── pages/              # Next.js pages (Home, Products, Cart, Checkout)
│   │   ├── services/           # API calls to backend
│   │   ├── hooks/              # Custom React hooks
│   │   └── styles/             # Tailwind CSS styling
│   └── package.json
│
├── frontend-admin/             # Admin Dashboard (Port 3001)
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/         # Dashboard components (Tables, Forms, Charts)
│   │   ├── pages/              # Admin pages (Dashboard, Products, Orders, Analytics)
│   │   ├── services/           # API calls for admin features
│   │   └── styles/             # Admin styling
│   └── package.json
│
├── backend/                    # Node.js + Express + MongoDB API (Port 5000)
│   ├── src/
│   │   ├── controllers/        # Business logic (Products, Orders, Auth)
│   │   ├── routes/             # API endpoints (/api/products, /api/orders)
│   │   ├── models/             # MongoDB models (User, Product, Order, Cart)
│   │   ├── middleware/         # Authentication, error handling
│   │   ├── services/           # Payment processing, email services
│   │   └── utils/              # Helper functions
│   ├── .env                    # Environment variables
│   ├── package.json
│   └── server.js               # Application entry point
│
├── database/                   # Database setup and utilities
│   ├── seed.js                 # Sample data seeder
│   └── ERD_diagram.png         # Database relationship diagram
│
├── docs/                       # Documentation
│   ├── Setup_Guide.md          # Complete setup instructions
│   ├── API_Documentation.md    # Backend API reference
│   └── Project_Plan.md         # Development roadmap
│
└── README.md                   # This file
```

## 🚀 Features

### Customer Frontend Features

- 🏪 **Product Browsing**: Search and filter products by category, price
- 🛒 **Shopping Cart**: Add/remove items with persistent state
- 🔐 **User Authentication**: Register, login, profile management
- 💳 **Secure Checkout**: Stripe payment integration
- 📦 **Order Tracking**: View order history and status
- 📱 **Responsive Design**: Mobile-friendly interface

### Admin Dashboard Features

- 📊 **Analytics Dashboard**: Sales overview and key metrics
- 📦 **Product Management**: Create, edit, delete products
- 📋 **Order Management**: View and update order statuses
- 👥 **User Management**: Customer information and roles
- 📈 **Sales Reports**: Revenue and performance analytics
- 🏷️ **Category Management**: Organize product categories

### Backend API Features

- 🔒 **JWT Authentication**: Secure user sessions
- 📦 **Product API**: CRUD operations with search and filtering
- 🛒 **Cart Management**: Persistent shopping cart functionality
- 📋 **Order Processing**: Complete order lifecycle management
- 💳 **Stripe Integration**: Secure payment processing
- 👤 **User Management**: Registration, authentication, profiles
- 📊 **Analytics Endpoints**: Sales and user data

## 🛠️ Tech Stack

| Layer                 | Technology                                    |
| --------------------- | --------------------------------------------- |
| **Frontend Customer** | Next.js 15, React 18, TypeScript, TailwindCSS |
| **Frontend Admin**    | Next.js 15, React 18, TypeScript, Recharts    |
| **Backend**           | Node.js, Express.js, MongoDB, Mongoose        |
| **Authentication**    | JWT, bcryptjs                                 |
| **Payments**          | Stripe                                        |
| **Development**       | Turbopack, ESLint, Nodemon                    |

## 📋 Database Schema

### Collections

**Users**

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'customer' | 'admin',
  address: {
    street, city, state, zipCode, country
  },
  phone: String,
  createdAt: Date
}
```

**Products**

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  stock: Number,
  category: String,
  images: [String],
  specifications: Map,
  brand: String,
  featured: Boolean,
  rating: { average: Number, count: Number },
  createdAt: Date
}
```

**Orders**

```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  orderNumber: String (unique),
  items: [{
    product: ObjectId (ref: Product),
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered',
  paymentStatus: 'pending' | 'paid' | 'failed',
  shippingAddress: Object,
  createdAt: Date
}
```

**Cart**

```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  items: [{
    product: ObjectId (ref: Product),
    quantity: Number,
    addedAt: Date
  }],
  totalItems: Number,
  totalPrice: Number,
  updatedAt: Date
}
```

## 🚀 Quick Start

### 1. Clone Repository

```bash
git clone <repository-url>
cd aglu
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev  # Runs on port 5000
```

### 3. Seed Database (Optional)

```bash
cd database
node seed.js
```

### 4. Setup Customer Frontend

```bash
cd frontend-customer
npm install
npm run dev  # Runs on port 3000
```

### 5. Setup Admin Frontend

```bash
cd frontend-admin
npm install
npm run dev  # Runs on port 3001
```

## 🌐 Application URLs

- **Customer Store**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3001
- **Backend API**: http://localhost:5000/api
- **API Health Check**: http://localhost:5000/api/health

## 📚 Documentation

- **[Complete Setup Guide](./docs/Setup_Guide.md)** - Detailed installation instructions
- **[API Documentation](./docs/API_Documentation.md)** - Backend API reference

## 🔐 Default Credentials

After running the database seeder:

- **Admin User**: `admin@aglu.com` / `admin123`
- **Test Customer**: `john@example.com` / `password123`

## 🧪 Testing the Setup

```bash
# Test backend API
curl http://localhost:5000/api/health

# Test products endpoint
curl http://localhost:5000/api/products

# Test frontend
# Visit http://localhost:3000 and http://localhost:3001
```

## 🚀 Deployment

### Development

```bash
# Start all services (requires 3 terminals)
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend-customer && npm run dev
# Terminal 3: cd frontend-admin && npm run dev
```

### Production

- **Frontend**: Deploy to Vercel or Netlify
- **Backend**: Deploy to Railway, Heroku, or AWS
- **Database**: Use MongoDB Atlas for cloud database

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `/docs` folder
- **Issues**: Create GitHub issues for bugs and feature requests
- **Setup Help**: Follow the [Setup Guide](./docs/Setup_Guide.md)

---

**Built with ❤️ by the Aglu Team**

_Ready to start your e-commerce journey? Follow the [Setup Guide](./docs/Setup_Guide.md) to get started!_
