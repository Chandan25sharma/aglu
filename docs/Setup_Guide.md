# 🛠️ Setup Guide - Aglu E-Commerce Project

This guide will help you set up the complete Aglu e-commerce project with separate frontend applications and backend API.

## 📁 Project Structure Overview

```
ecommerce-project/
├── frontend-customer/      # Customer-facing website (Port 3000)
├── frontend-admin/         # Admin dashboard (Port 3001)
├── backend/                # Node.js API server (Port 5000)
├── database/               # Database scripts and seeders
├── docs/                   # Documentation
└── README.md
```

## 🔧 Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/)

## 🚀 Installation Steps

### 1. Setup Backend (Port 5000)

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
# MONGODB_URI=mongodb://localhost:27017/aglu_ecommerce
# JWT_SECRET=your_super_secret_jwt_key_here
# STRIPE_SECRET_KEY=sk_test_your_stripe_key
# PORT=5000

# Start MongoDB (if running locally)
mongod

# Start the backend server
npm run dev
```

Backend will be available at: `http://localhost:5000`
API documentation: `http://localhost:5000/api/health`

### 2. Seed Database (Optional)

```bash
cd database

# Run the seeder script
node seed.js
```

This creates:

- Admin user: `admin@aglu.com` / `admin123`
- Test customer: `john@example.com` / `password123`
- Sample products in various categories

### 3. Setup Customer Frontend (Port 3000)

```bash
cd frontend-customer

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

Customer site will be available at: `http://localhost:3000`

### 4. Setup Admin Frontend (Port 3001)

```bash
cd frontend-admin

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
# NEXT_PUBLIC_APP_TYPE=admin

# Start development server
npm run dev
```

Admin dashboard will be available at: `http://localhost:3001`

## 🗄️ Database Configuration

### Local MongoDB Setup

1. **Install MongoDB Community Edition**
2. **Start MongoDB service:**

   ```bash
   # Windows
   net start MongoDB

   # macOS
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

3. **Create database:**
   ```bash
   mongo
   use aglu_ecommerce
   ```

### MongoDB Atlas (Cloud) Setup

1. **Create account** at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. **Create cluster**
3. **Get connection string** and update `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aglu_ecommerce
   ```

## 🔐 Environment Variables

### Backend (.env)

```env
MONGODB_URI=mongodb://localhost:27017/aglu_ecommerce
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### Frontend Customer (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### Frontend Admin (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_TYPE=admin
```

## 🧪 Testing the Setup

### 1. Test Backend API

```bash
curl http://localhost:5000/api/health
```

### 2. Test Products API

```bash
curl http://localhost:5000/api/products
```

### 3. Test Frontend

- Visit `http://localhost:3000` (Customer site)
- Visit `http://localhost:3001` (Admin dashboard)

## 📋 Development Workflow

### Starting All Services

1. **Terminal 1 - Backend:**

   ```bash
   cd backend && npm run dev
   ```

2. **Terminal 2 - Customer Frontend:**

   ```bash
   cd frontend-customer && npm run dev
   ```

3. **Terminal 3 - Admin Frontend:**
   ```bash
   cd frontend-admin && npm run dev
   ```

### Making Changes

- **Backend changes:** Server auto-restarts with nodemon
- **Frontend changes:** Hot-reload enabled with Next.js

## 🔍 Troubleshooting

### Common Issues

1. **Port already in use:**

   ```bash
   # Kill process on port
   npx kill-port 3000 5000 3001
   ```

2. **MongoDB connection failed:**

   - Check if MongoDB is running
   - Verify connection string in `.env`
   - Check firewall settings

3. **CORS errors:**

   - Verify `CORS_ORIGIN` in backend `.env`
   - Check frontend API URL configuration

4. **Package installation errors:**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

## 📚 Next Steps

1. **Configure Stripe** for payments
2. **Set up authentication** flow
3. **Customize styling** and branding
4. **Add more features** as needed

## 🆘 Support

- **Documentation:** Check `/docs` folder
- **API Reference:** Visit `/docs/API_Documentation.md`
- **Issues:** Create GitHub issues for bugs

---

✅ **Setup Complete!** You now have a fully functional e-commerce platform running locally.
