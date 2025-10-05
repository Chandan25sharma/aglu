const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Product = require('../models/Product');

// Sample data
const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@aglu.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1234567890'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'customer',
    address: {
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zipCode: '12345',
      country: 'USA'
    },
    phone: '+1987654321'
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'customer',
    address: {
      street: '456 Oak Ave',
      city: 'Springfield',
      state: 'NY',
      zipCode: '67890',
      country: 'USA'
    }
  }
];

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals.',
    price: 199.99,
    stock: 50,
    category: 'Electronics',
    images: [
      'https://via.placeholder.com/400x400?text=Wireless+Headphones+1',
      'https://via.placeholder.com/400x400?text=Wireless+Headphones+2'
    ],
    brand: 'AudioTech',
    weight: 0.3,
    featured: true,
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Noise Cancellation': 'Active',
      'Driver Size': '40mm'
    },
    tags: ['wireless', 'bluetooth', 'headphones', 'noise-cancellation']
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors. Made from 100% organic cotton with eco-friendly dyes.',
    price: 29.99,
    stock: 100,
    category: 'Clothing',
    images: [
      'https://via.placeholder.com/400x400?text=Organic+T-Shirt+1',
      'https://via.placeholder.com/400x400?text=Organic+T-Shirt+2'
    ],
    brand: 'EcoWear',
    weight: 0.2,
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Regular',
      'Care': 'Machine Wash Cold',
      'Origin': 'Made in USA'
    },
    tags: ['organic', 'cotton', 't-shirt', 'sustainable', 'eco-friendly']
  },
  {
    name: 'Smart Home Speaker',
    description: 'Voice-controlled smart speaker with built-in AI assistant and premium sound quality. Control your smart home, play music, and get answers.',
    price: 129.99,
    stock: 75,
    category: 'Electronics',
    images: [
      'https://via.placeholder.com/400x400?text=Smart+Speaker+1',
      'https://via.placeholder.com/400x400?text=Smart+Speaker+2'
    ],
    brand: 'SmartTech',
    weight: 1.2,
    featured: true,
    specifications: {
      'Voice Assistant': 'Built-in AI',
      'Connectivity': 'Wi-Fi, Bluetooth',
      'Speaker': '360-degree sound',
      'Compatibility': 'iOS, Android'
    },
    tags: ['smart-home', 'voice-control', 'speaker', 'ai-assistant']
  },
  {
    name: 'JavaScript Programming Guide',
    description: 'Complete guide to modern JavaScript programming with practical examples, exercises, and real-world projects. Perfect for beginners and intermediate developers.',
    price: 49.99,
    stock: 30,
    category: 'Books',
    images: [
      'https://via.placeholder.com/400x400?text=JavaScript+Book+1',
      'https://via.placeholder.com/400x400?text=JavaScript+Book+2'
    ],
    brand: 'TechBooks',
    weight: 0.8,
    specifications: {
      'Pages': '450',
      'Language': 'English',
      'Level': 'Beginner to Intermediate',
      'Format': 'Paperback'
    },
    tags: ['javascript', 'programming', 'coding', 'web-development', 'tutorial']
  },
  {
    name: 'Premium Yoga Mat',
    description: 'Premium non-slip yoga mat made from eco-friendly materials. Perfect for yoga, pilates, and fitness exercises. Includes carrying strap.',
    price: 39.99,
    stock: 60,
    category: 'Sports',
    images: [
      'https://via.placeholder.com/400x400?text=Yoga+Mat+1',
      'https://via.placeholder.com/400x400?text=Yoga+Mat+2'
    ],
    brand: 'FitLife',
    weight: 1.0,
    dimensions: {
      length: 183,
      width: 61,
      height: 0.6
    },
    specifications: {
      'Material': 'Natural Rubber',
      'Thickness': '6mm',
      'Non-slip': 'Yes',
      'Eco-friendly': 'Yes'
    },
    tags: ['yoga', 'fitness', 'exercise', 'mat', 'eco-friendly']
  },
  {
    name: 'Indoor Plant Pot Set',
    description: 'Set of 3 beautiful ceramic plant pots with drainage holes and saucers. Perfect for herbs, succulents, and small indoor plants.',
    price: 24.99,
    stock: 40,
    category: 'Home & Garden',
    images: [
      'https://via.placeholder.com/400x400?text=Plant+Pots+1',
      'https://via.placeholder.com/400x400?text=Plant+Pots+2'
    ],
    brand: 'GreenHome',
    weight: 2.5,
    specifications: {
      'Material': 'Ceramic',
      'Drainage': 'Yes',
      'Set Size': '3 pots',
      'Size Range': 'Small to Medium'
    },
    tags: ['plants', 'pots', 'ceramic', 'indoor', 'gardening', 'home-decor']
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/aglu_ecommerce');
    console.log('📦 Connected to MongoDB');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});

    // Seed users
    console.log('👥 Creating users...');
    const createdUsers = await User.insertMany(sampleUsers);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Seed products
    console.log('📦 Creating products...');
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ Created ${createdProducts.length} products`);

    console.log('🎉 Database seeding completed successfully!');
    console.log('📧 Admin credentials: admin@aglu.com / admin123');
    console.log('📧 Test user: john@example.com / password123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the seeder
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase, sampleUsers, sampleProducts };