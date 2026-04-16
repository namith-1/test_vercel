const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.wishlistItem.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Create Namith as User 1 consistently
  const user = await prisma.user.create({
    data: {
      id: 1,
      name: 'Namith',
      email: 'namith@amazon.com',
      password: 'password123',
    },
  })

  const products = [
    // --- LAPTOPS ---
    { name: "MacBook Pro 16", brand: "Apple", price: 2499, category: "Laptops", rating: 4.9, stock: 10, imageUrl: "/assets/laptop.png", images: "[]", specifications: "{}" },
    { name: "Dell XPS 15", brand: "Dell", price: 1899, category: "Laptops", rating: 4.7, stock: 15, imageUrl: "/assets/laptop.png", images: "[]", specifications: "{}" },
    { name: "HP Spectre x360", brand: "HP", price: 1399, category: "Laptops", rating: 4.6, stock: 20, imageUrl: "/assets/laptop.png", images: "[]", specifications: "{}" },
    { name: "Lenovo ThinkPad X1", brand: "Lenovo", price: 1599, category: "Laptops", rating: 4.8, stock: 12, imageUrl: "/assets/laptop.png", images: "[]", specifications: "{}" },
    { name: "Razer Blade 15", brand: "Razer", price: 2299, category: "Laptops", rating: 4.5, stock: 8, imageUrl: "/assets/laptop.png", images: "[]", specifications: "{}" },

    // --- PHONES ---
    { name: "iPhone 15 Pro Max", brand: "Apple", price: 1199, category: "Phones", rating: 4.9, stock: 50, imageUrl: "https://m.media-amazon.com/images/I/81zBxsTdz6L._AC_UY327_FMwebp_QL65_.jpg", images: "[]", specifications: "{}" },
    { name: "Samsung Galaxy S24 Ultra", brand: "Samsung", price: 1299, category: "Phones", rating: 4.8, stock: 40, imageUrl: "https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SX679_.jpg", images: "[]", specifications: "{}" },
    { name: "Google Pixel 8 Pro", brand: "Google", price: 999, category: "Phones", rating: 4.7, stock: 30, imageUrl: "https://m.media-amazon.com/images/I/51aXvjzcukL._AC_SX679_.jpg", images: "[]", specifications: "{}" },
    { name: "OnePlus 12", brand: "OnePlus", price: 799, category: "Phones", rating: 4.6, stock: 25, imageUrl: "https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SX679_.jpg", images: "[]", specifications: "{}" },
    { name: "Nothing Phone 2", brand: "Nothing", price: 599, category: "Phones", rating: 4.4, stock: 20, imageUrl: "https://m.media-amazon.com/images/I/81zBxsTdz6L._AC_UY327_FMwebp_QL65_.jpg", images: "[]", specifications: "{}" },

    // --- AUDIO ---
    { name: "Sony WH-1000XM5", brand: "Sony", price: 348, category: "Audio", rating: 4.8, stock: 100, imageUrl: "/assets/headphones.png", images: "[]", specifications: "{}" },
    { name: "Bose QuietComfort 45", brand: "Bose", price: 329, category: "Audio", rating: 4.7, stock: 80, imageUrl: "/assets/headphones.png", images: "[]", specifications: "{}" },
    { name: "AirPods Max", brand: "Apple", price: 549, category: "Audio", rating: 4.5, stock: 40, imageUrl: "/assets/headphones.png", images: "[]", specifications: "{}" },
    { name: "Sennheiser Momentum 4", brand: "Sennheiser", price: 379, category: "Audio", rating: 4.6, stock: 60, imageUrl: "/assets/headphones.png", images: "[]", specifications: "{}" },
    { name: "JBL Flip 6", brand: "JBL", price: 129, category: "Audio", rating: 4.8, stock: 200, imageUrl: "https://m.media-amazon.com/images/I/61sJ-5V8-8L._AC_UY575_.jpg", images: "[]", specifications: "{}" },

    // --- HOME ---
    { name: "Ninja Air Fryer", brand: "Ninja", price: 99, category: "Home", rating: 4.8, stock: 150, imageUrl: "https://m.media-amazon.com/images/I/71oM0M5V65L._AC_SX679_.jpg", images: "[]", specifications: "{}" },
    { name: "Dyson V11", brand: "Dyson", price: 599, category: "Home", rating: 4.7, stock: 30, imageUrl: "https://m.media-amazon.com/images/I/31I1O9+6KjL._AC_SX679_.jpg", images: "[]", specifications: "{}" },
    { name: "Instant Pot Duo", brand: "Instant Pot", price: 89, category: "Home", rating: 4.7, stock: 100, imageUrl: "https://m.media-amazon.com/images/I/71oM0M5V65L._AC_SX679_.jpg", images: "[]", specifications: "{}" },
    { name: "Kindle Paperwhite", brand: "Amazon", price: 149, category: "Others", rating: 4.8, stock: 200, imageUrl: "https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SX679_.jpg", images: "[]", specifications: "{}" },
    { name: "Atomic Habits", brand: "James Clear", price: 14, category: "Others", rating: 4.9, stock: 1000, imageUrl: "https://m.media-amazon.com/images/I/81bGKUa1e0L._AC_UY327_FMwebp_QL65_.jpg", images: "[]", specifications: "{}" }
  ];

  for (const p of products) {
    await prisma.product.create({
      data: {
        ...p,
        description: `This high-quality ${p.name} from ${p.brand} is perfect for your ${p.category} needs. Highly rated with ${p.rating} stars.`,
        numReviews: Math.floor(Math.random() * 10000) + 500
      }
    });
  }

  console.log("Deep seeding finished successfully.");
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
