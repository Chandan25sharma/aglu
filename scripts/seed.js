// Firebase Seeder Script
// Run this script to populate your Firebase Firestore with sample data
// Usage: node scripts/seed.js

const { initializeApp, cert } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')

// Initialize Firebase Admin (you'll need to add your service account key)
// const serviceAccount = require('./serviceAccountKey.json')

// initializeApp({
//   credential: cert(serviceAccount)
// })

// For development, you can use the emulator
process.env.FIRESTORE_EMULATOR_HOST = 'localhost:8080'

const db = getFirestore()

// Sample data
const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 199.99,
    stock: 50,
    category: 'Electronics',
    images: ['https://via.placeholder.com/400x400?text=Headphones'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors.',
    price: 29.99,
    stock: 100,
    category: 'Clothing',
    images: ['https://via.placeholder.com/400x400?text=T-Shirt'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Smart Home Speaker',
    description: 'Voice-controlled smart speaker with built-in AI assistant and premium sound quality.',
    price: 129.99,
    stock: 75,
    category: 'Electronics',
    images: ['https://via.placeholder.com/400x400?text=Smart+Speaker'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'JavaScript Programming Book',
    description: 'Complete guide to modern JavaScript programming with practical examples and exercises.',
    price: 49.99,
    stock: 30,
    category: 'Books',
    images: ['https://via.placeholder.com/400x400?text=JS+Book'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Yoga Mat',
    description: 'Premium non-slip yoga mat made from eco-friendly materials. Perfect for yoga and fitness.',
    price: 39.99,
    stock: 60,
    category: 'Sports',
    images: ['https://via.placeholder.com/400x400?text=Yoga+Mat'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Indoor Plant Pot Set',
    description: 'Set of 3 ceramic plant pots with drainage holes. Perfect for herbs and small plants.',
    price: 24.99,
    stock: 40,
    category: 'Home & Garden',
    images: ['https://via.placeholder.com/400x400?text=Plant+Pots'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

const sampleUsers = [
  {
    uid: 'admin-user-1',
    email: 'admin@aglu.com',
    displayName: 'Admin User',
    role: 'admin',
    createdAt: new Date()
  },
  {
    uid: 'customer-user-1',
    email: 'customer@example.com',
    displayName: 'John Doe',
    role: 'customer',
    createdAt: new Date(),
    address: {
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zipCode: '12345',
      country: 'USA'
    }
  }
]

async function seedDatabase() {
  try {
    console.log('Starting database seeding...')

    // Add products
    console.log('Adding products...')
    const productPromises = sampleProducts.map(product => 
      db.collection('products').add(product)
    )
    await Promise.all(productPromises)
    console.log(`Added ${sampleProducts.length} products`)

    // Add users
    console.log('Adding users...')
    const userPromises = sampleUsers.map(user => 
      db.collection('users').doc(user.uid).set(user)
    )
    await Promise.all(userPromises)
    console.log(`Added ${sampleUsers.length} users`)

    console.log('Database seeding completed successfully!')
  } catch (error) {
    console.error('Error seeding database:', error)
  }
}

// Uncomment to run the seeder
// seedDatabase()

module.exports = { seedDatabase, sampleProducts, sampleUsers }