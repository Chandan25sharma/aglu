# 🚀 Aglu E-Commerce Setup Guide

This guide will help you set up the Aglu e-commerce project locally.

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Firebase account
- Stripe account (for payments)

## 🛠️ Installation Steps

### 1. Clone and Install Dependencies

```bash
cd aglu
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable the following services:

   - **Authentication** (Email/Password and Google providers)
   - **Firestore Database** (Start in test mode)
   - **Storage** (for product images)

4. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll down to "Your apps" section
   - Click on the web app icon or create a new web app
   - Copy the configuration object

### 3. Stripe Setup

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get your API keys from Developers → API keys
3. Copy the Publishable key and Secret key

### 4. Environment Configuration

1. Copy the environment file:

   ```bash
   cp .env.local .env.local.backup
   ```

2. Edit `.env.local` with your actual credentials:

   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

   # Stripe Configuration
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key
   STRIPE_SECRET_KEY=sk_test_your_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   ```

### 5. Firestore Security Rules

Set up your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Products are readable by all, writable by admin only
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null &&
                   get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Orders are readable/writable by owner or admin
    match /orders/{orderId} {
      allow read, write: if request.auth != null &&
                         (resource.data.userId == request.auth.uid ||
                          get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }

    // Cart items are readable/writable by owner
    match /cart/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 6. Seed Sample Data (Optional)

Run the seed script to populate your database with sample products:

```bash
npm run seed
```

## 🚀 Running the Project

### Customer Frontend (Port 3000)

```bash
npm run dev:customer
```

### Admin Dashboard (Port 3001)

```bash
npm run dev:admin
```

### Both Applications

```bash
npm run dev
```

## 📱 Application Features

### Customer Frontend Features:

- ✅ User authentication (login/register)
- ✅ Product browsing and filtering
- ✅ Shopping cart functionality
- ✅ Checkout with Stripe integration
- ✅ Order history and tracking
- ✅ User profile management

### Admin Dashboard Features:

- ✅ Product management (CRUD operations)
- ✅ Order management and status updates
- ✅ User management
- ✅ Sales analytics and reporting
- ✅ Inventory tracking

## 🔧 Development Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run dev:customer` - Start customer frontend (port 3000)
- `npm run dev:admin` - Start admin dashboard (port 3001)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

## 📂 Project Structure

```
aglu/
├── src/
│   ├── app/                 # Next.js 13+ App Router
│   │   ├── admin/          # Admin dashboard pages
│   │   ├── auth/           # Authentication pages
│   │   ├── products/       # Product pages
│   │   └── api/            # API routes
│   ├── components/         # Reusable components
│   │   ├── layout/         # Layout components
│   │   ├── products/       # Product components
│   │   └── ui/             # UI components
│   ├── contexts/           # React contexts
│   ├── lib/                # Utilities and configurations
│   ├── services/           # API services
│   ├── store/              # Zustand stores
│   └── types/              # TypeScript types
├── public/                 # Static assets
└── docs/                   # Documentation
```

## 🔒 Security Considerations

1. **Environment Variables**: Never commit `.env.local` to version control
2. **Firestore Rules**: Ensure proper security rules are in place
3. **Authentication**: Implement proper role-based access control
4. **API Keys**: Use environment variables for all sensitive data

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

### Manual Deployment

```bash
npm run build
npm start
```

## 📞 Support

For issues and questions:

1. Check the [documentation](./docs/)
2. Review the [troubleshooting guide](./docs/TROUBLESHOOTING.md)
3. Open an issue on GitHub

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
