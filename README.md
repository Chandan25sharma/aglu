# Aglu E-Commerce Platform

A modern, full-stack e-commerce platform built with Next.js 15, Firebase, and Stripe. Features customer shopping experience and admin dashboard with real-time data management.

## 🚀 Features

### Customer Features

- 🏪 **Product Browsing**: Browse products with search and category filtering
- 🛒 **Shopping Cart**: Add/remove items with persistent cart state
- 🔐 **Authentication**: Secure user registration and login
- 💳 **Stripe Payments**: Secure checkout with Stripe integration
- 📦 **Order Tracking**: View order history and status
- ⭐ **Product Reviews**: Leave and view product reviews

### Admin Features

- 📊 **Dashboard**: Overview of sales, orders, and analytics
- 📦 **Product Management**: Add, edit, and manage product inventory
- 📋 **Order Management**: View and update order statuses
- 👥 **User Management**: View customer information
- 📈 **Analytics**: Sales reports and performance metrics

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with App Router, React 18, TypeScript
- **Styling**: TailwindCSS with custom color schemes
- **Backend**: Firebase (Firestore + Authentication + Storage)
- **Payments**: Stripe for secure payment processing
- **State Management**: Zustand for cart and global state
- **Build Tool**: Turbopack for fast development
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- Firebase project set up
- Stripe account for payments
- Git for version control

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd aglu
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key
STRIPE_SECRET_KEY=sk_test_your_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# App Configuration
NEXT_PUBLIC_APP_TYPE=customer
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Firebase Setup

1. **Create a Firebase Project**:

   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project
   - Enable Authentication and Firestore Database

2. **Enable Authentication**:

   - Go to Authentication > Sign-in method
   - Enable Email/Password authentication
   - Optionally enable Google sign-in

3. **Configure Firestore**:

   - Create a Firestore database
   - Set up security rules (see `firestore.rules` example below)

4. **Get Configuration**:
   - Go to Project Settings > General
   - Add a web app and copy the config values to your `.env.local`

### 5. Stripe Setup

1. **Create Stripe Account**: Sign up at [Stripe](https://stripe.com)
2. **Get API Keys**: Copy your publishable and secret keys
3. **Setup Webhooks**: Configure webhook endpoints for payment events

### 6. Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at:

- Customer site: http://localhost:3000
- Admin dashboard: http://localhost:3000/admin

## 📁 Project Structure

```
aglu/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── admin/          # Admin dashboard pages
│   │   ├── auth/           # Authentication pages
│   │   ├── products/       # Product pages
│   │   └── layout.tsx      # Root layout
│   ├── components/         # Reusable React components
│   │   ├── layout/         # Layout components (Navbar, Footer)
│   │   ├── products/       # Product-related components
│   │   └── ui/             # UI components
│   ├── contexts/           # React contexts (Auth)
│   ├── lib/                # Configuration files
│   ├── services/           # API services
│   ├── store/              # Zustand stores
│   └── types/              # TypeScript type definitions
├── scripts/                # Utility scripts
├── public/                 # Static assets
└── docs/                   # Documentation
```

## 🔥 Firebase Collections

### Products

```typescript
{
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
  images: string[]
  createdAt: Date
  updatedAt: Date
}
```

### Users

```typescript
{
  uid: string
  email: string
  displayName: string
  role: 'customer' | 'admin'
  createdAt: Date
  address?: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
}
```

### Orders

```typescript
{
  id: string
  userId: string
  items: OrderItem[]
  totalAmount: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'failed'
  paymentIntentId?: string
  shippingAddress: Address
  createdAt: Date
  updatedAt: Date
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**:

   - Import your project to Vercel
   - Connect your GitHub repository

2. **Environment Variables**:

   - Add all environment variables from `.env.local`
   - Make sure Firebase and Stripe keys are correct

3. **Deploy**:
   - Vercel will automatically build and deploy
   - Your app will be available at the provided URL

### Manual Deployment

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🔒 Security Rules

### Firestore Rules Example

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Anyone can read products
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Users can read/write their own orders
    match /orders/{orderId} {
      allow read, write: if request.auth != null &&
        (request.auth.uid == resource.data.userId ||
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }

    // Anyone can read reviews, authenticated users can write
    match /reviews/{reviewId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 📝 Development Guidelines

### Adding New Features

1. **Components**: Create reusable components in `src/components/`
2. **Pages**: Add new pages in `src/app/` following App Router conventions
3. **Types**: Define TypeScript types in `src/types/`
4. **Services**: Add API calls in `src/services/`

### Best Practices

- Use TypeScript for type safety
- Follow the existing code structure
- Implement proper error handling
- Add loading states for async operations
- Use TailwindCSS for consistent styling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- 📧 Email: support@aglu.com
- 📖 Documentation: [docs.aglu.com](https://docs.aglu.com)
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/aglu/issues)

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Social media integration
- [ ] Advanced search with filters
- [ ] Wishlist functionality
- [ ] Inventory management
- [ ] Coupon system

---

Built with ❤️ using Next.js, Firebase, and Stripe
