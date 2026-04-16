const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- AUTH LOGIC --- //
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  
  if (user && user.password === password) { // In production, use bcrypt!
    res.json({ id: user.id, name: user.name, email: user.email });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const user = await prisma.user.create({
      data: { name, email, password }
    });
    // Initialize empty wishlist
    await prisma.wishlist.create({ data: { userId: user.id } });
    res.json({ id: user.id, name: user.name, email: user.email });
  } catch (err) {
    res.status(400).json({ error: 'Email already exists' });
  }
});

// Middleware to get current user ID (for demo, we look for 'x-user-id' header or fallback to default)
// Helper to get a stable user ID for this "No Auth" experience
const getUserId = async (req) => {
  const headerId = req.headers['x-user-id'];
  if (headerId) return parseInt(headerId);
  
  // Failsafe: return the first user in the system
  const firstUser = await prisma.user.findFirst();
  return firstUser ? firstUser.id : 1;
};

// --- PRODUCTS --- //
app.get('/api/products', async (req, res) => {
  const { search, category, minPrice, maxPrice, brand, page = 1, limit = 8 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);
  
  let where = {};
  
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { description: { contains: search } },
      { brand: { contains: search } },
      { category: { contains: search } }
    ];
  }
  
  if (category) where.category = category;
  if (brand) where.brand = brand;
  
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = parseFloat(minPrice);
    if (maxPrice) where.price.lte = parseFloat(maxPrice);
  }

  try {
    const totalCount = await prisma.product.count({ where });
    const products = await prisma.product.findMany({ 
      where,
      orderBy: { rating: 'desc' },
      skip: skip,
      take: parseInt(limit)
    });
    
    res.json({
      products,
      totalCount,
      page: parseInt(page),
      totalPages: Math.ceil(totalCount / parseInt(limit))
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(req.params.id) }
  });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

app.get('/api/categories', async (req, res) => {
  const products = await prisma.product.findMany({
    select: { category: true },
    distinct: ['category']
  });
  res.json(products.map(p => p.category));
});

// --- CART --- //
app.get('/api/cart', async (req, res) => {
  const userId = await getUserId(req);
  let cart = await prisma.cart.findFirst({
    where: { userId },
    include: { cartItems: { include: { product: true } } }
  });
  if (!cart) cart = await prisma.cart.create({ data: { userId }, include: { cartItems: { include: { product: true } } } });
  res.json(cart);
});

app.post('/api/cart/items', async (req, res) => {
  const userId = await getUserId(req);
  const { productId, quantity } = req.body;

  let cart = await prisma.cart.findFirst({ where: { userId } });
  if (!cart) cart = await prisma.cart.create({ data: { userId } });

  const existingItem = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId }
  });

  if (existingItem) {
    const updated = await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + (quantity || 1) },
      include: { product: true }
    });
    res.json(updated);
  } else {
    const newItem = await prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity: quantity || 1 },
      include: { product: true }
    });
    res.json(newItem);
  }
});

app.put('/api/cart/items/:id', async (req, res) => {
  const { quantity } = req.body;
  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: parseInt(req.params.id) } });
    return res.json({ message: 'Deleted' });
  }
  const updatedItem = await prisma.cartItem.update({
    where: { id: parseInt(req.params.id) },
    data: { quantity },
    include: { product: true }
  });
  res.json(updatedItem);
});

app.delete('/api/cart/items/:id', async (req, res) => {
  await prisma.cartItem.delete({ where: { id: parseInt(req.params.id) } });
  res.json({ message: 'Deleted' });
});

// --- WISHLIST --- //
app.get('/api/wishlist', async (req, res) => {
  const userId = await getUserId(req);
  let wishlist = await prisma.wishlist.findUnique({
    where: { userId },
    include: { items: { include: { product: true } } }
  });
  if (!wishlist) wishlist = await prisma.wishlist.create({ data: { userId }, include: { items: { include: { product: true } } } });
  res.json(wishlist);
});

app.post('/api/wishlist/items', async (req, res) => {
  const userId = await getUserId(req);
  const { productId } = req.body;
  let wishlist = await prisma.wishlist.findUnique({ where: { userId } });
  if (!wishlist) wishlist = await prisma.wishlist.create({ data: { userId } });

  const existing = await prisma.wishlistItem.findFirst({
    where: { wishlistId: wishlist.id, productId }
  });
  if (existing) return res.json(existing);

  const item = await prisma.wishlistItem.create({
    data: { wishlistId: wishlist.id, productId },
    include: { product: true }
  });
  res.json(item);
});

app.delete('/api/wishlist/items/:id', async (req, res) => {
  await prisma.wishlistItem.delete({ where: { id: parseInt(req.params.id) } });
  res.json({ message: 'Deleted' });
});

// --- ORDERS --- //
app.post('/api/orders', async (req, res) => {
  const userId = await getUserId(req);
  const { shippingAddress, items: directItems } = req.body;

  let orderItemsData = [];
  let totalAmount = 0;

  if (directItems) {
    // "Buy Now" flow
    for (const item of directItems) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      orderItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price
      });
      totalAmount += product.price * item.quantity;
    }
  } else {
    // Normal cart flow
    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: { cartItems: { include: { product: true } } }
    });
    if (!cart || cart.cartItems.length === 0) return res.status(400).json({ error: 'Cart is empty' });
    
    orderItemsData = cart.cartItems.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
      price: item.product.price
    }));
    totalAmount = cart.cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    
    // Clear cart
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  }

  const order = await prisma.order.create({
    data: {
      userId,
      shippingAddress,
      totalAmount,
      status: 'Placed',
      orderItems: { create: orderItemsData }
    }
  });

  res.json(order);
});

app.get('/api/orders', async (req, res) => {
  const userId = await getUserId(req);
  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: { orderItems: { include: { product: true } } }
  });
  res.json(orders);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

module.exports = app;
