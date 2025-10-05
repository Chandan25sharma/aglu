# 📖 API Documentation - Aglu E-Commerce Backend

Base URL: `http://localhost:5000/api`

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## 📋 Endpoints Overview

### 🏥 Health Check

- `GET /health` - API status check

### 👤 Authentication & Users

- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/profile` - Get current user profile
- `PUT /auth/profile` - Update user profile

### 📦 Products

- `GET /products` - Get all products (with filtering)
- `GET /products/:id` - Get single product
- `GET /products/categories` - Get all categories
- `POST /products` - Create product (Admin only)
- `PUT /products/:id` - Update product (Admin only)
- `DELETE /products/:id` - Delete product (Admin only)

### 🛒 Cart

- `GET /cart` - Get user's cart
- `POST /cart/add` - Add item to cart
- `PUT /cart/update` - Update cart item quantity
- `DELETE /cart/remove/:productId` - Remove item from cart
- `DELETE /cart/clear` - Clear entire cart

### 📋 Orders

- `GET /orders` - Get user's orders
- `GET /orders/:id` - Get single order
- `POST /orders` - Create new order
- `PUT /orders/:id/status` - Update order status (Admin only)

### 💳 Payments

- `POST /payments/create-intent` - Create Stripe payment intent
- `POST /payments/webhook` - Stripe webhook handler

---

## 📋 Detailed API Reference

### Authentication Endpoints

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

#### Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

### Product Endpoints

#### Get All Products

```http
GET /api/products?category=Electronics&minPrice=50&maxPrice=500&page=1&limit=12&sort=price&order=asc
```

**Query Parameters:**

- `category` (optional) - Filter by category
- `minPrice` (optional) - Minimum price filter
- `maxPrice` (optional) - Maximum price filter
- `search` (optional) - Text search in name/description
- `featured` (optional) - Filter featured products (true/false)
- `page` (optional) - Page number (default: 1)
- `limit` (optional) - Items per page (default: 12)
- `sort` (optional) - Sort field (default: createdAt)
- `order` (optional) - Sort order: asc/desc (default: desc)

**Response:**

```json
{
  "products": [
    {
      "_id": "product_id",
      "name": "Wireless Headphones",
      "description": "High-quality wireless headphones...",
      "price": 199.99,
      "stock": 50,
      "category": "Electronics",
      "images": ["image_url_1", "image_url_2"],
      "featured": true,
      "rating": {
        "average": 4.5,
        "count": 23
      },
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 50,
    "pages": 5
  }
}
```

#### Get Single Product

```http
GET /api/products/:id
```

**Response:**

```json
{
  "_id": "product_id",
  "name": "Wireless Headphones",
  "description": "High-quality wireless headphones with noise cancellation...",
  "price": 199.99,
  "stock": 50,
  "category": "Electronics",
  "images": ["image_url_1", "image_url_2"],
  "specifications": {
    "Battery Life": "30 hours",
    "Connectivity": "Bluetooth 5.0"
  },
  "brand": "AudioTech",
  "weight": 0.3,
  "featured": true,
  "rating": {
    "average": 4.5,
    "count": 23
  },
  "tags": ["wireless", "bluetooth", "headphones"],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Create Product (Admin Only)

```http
POST /api/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description here...",
  "price": 99.99,
  "stock": 25,
  "category": "Electronics",
  "images": ["image_url_1", "image_url_2"],
  "brand": "BrandName",
  "specifications": {
    "Color": "Black",
    "Weight": "1kg"
  },
  "tags": ["tag1", "tag2"]
}
```

### Cart Endpoints

#### Get User's Cart

```http
GET /api/cart
Authorization: Bearer <token>
```

**Response:**

```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [
    {
      "product": {
        "_id": "product_id",
        "name": "Wireless Headphones",
        "price": 199.99,
        "images": ["image_url"]
      },
      "quantity": 2,
      "addedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "totalItems": 2,
  "totalPrice": 399.98
}
```

#### Add Item to Cart

```http
POST /api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 2
}
```

### Order Endpoints

#### Get User's Orders

```http
GET /api/orders
Authorization: Bearer <token>
```

**Response:**

```json
[
  {
    "_id": "order_id",
    "orderNumber": "ORD-1704067200000-0001",
    "items": [
      {
        "product": "product_id",
        "quantity": 2,
        "price": 199.99
      }
    ],
    "totalAmount": 399.98,
    "finalAmount": 419.98,
    "status": "pending",
    "paymentStatus": "paid",
    "shippingAddress": {
      "name": "John Doe",
      "street": "123 Main St",
      "city": "Anytown",
      "state": "CA",
      "zipCode": "12345",
      "country": "USA"
    },
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Create Order

```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "product": "product_id",
      "quantity": 2,
      "price": 199.99
    }
  ],
  "shippingAddress": {
    "name": "John Doe",
    "street": "123 Main St",
    "city": "Anytown",
    "state": "CA",
    "zipCode": "12345",
    "country": "USA",
    "phone": "+1234567890"
  },
  "paymentMethod": "stripe",
  "paymentIntentId": "pi_stripe_payment_intent_id"
}
```

### Payment Endpoints

#### Create Payment Intent

```http
POST /api/payments/create-intent
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 41998,
  "currency": "usd",
  "orderId": "order_id"
}
```

**Response:**

```json
{
  "clientSecret": "pi_xxx_secret_xxx",
  "paymentIntentId": "pi_stripe_payment_intent_id"
}
```

## 📊 Response Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## 🔒 Error Response Format

```json
{
  "error": "Error message",
  "details": "Additional error details (if available)"
}
```

## 🧪 Testing with cURL

### Test API Health

```bash
curl http://localhost:5000/api/health
```

### Get Products

```bash
curl http://localhost:5000/api/products
```

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login User

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 📝 Notes

- All timestamps are in ISO 8601 format
- Prices are stored in decimal format (e.g., 199.99)
- For Stripe integration, amounts should be in cents (e.g., $199.99 = 19999)
- File uploads for product images require multipart/form-data
- Admin endpoints require user role to be 'admin'

---

Need help? Check the Setup Guide or create an issue on GitHub!
