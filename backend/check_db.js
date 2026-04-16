const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const users = await prisma.user.findMany();
  console.log('Users in DB:', users);
  const products = await prisma.product.count();
  console.log('Product count:', products);
  process.exit(0);
}

check();
