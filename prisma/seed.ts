import 'dotenv/config' // ← ÖNEMLİ: En üste ekle
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const connectionString = process.env.DATABASE_URL!

if (!connectionString) {
  throw new Error('DATABASE_URL bulunamadı!')
}

const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Seeding başladı...')
  console.log('📡 Database:', connectionString.substring(0, 30) + '...')

  // T-Shirt oluştur
  const tshirt = await prisma.product.create({
    data: {
      name: 'T-Shirt',
      slug: 'tshirt',
      price: 299.99,
      stock: 100,
      soldCount: 0,
      isActive: true,
    },
  })
  console.log('✅ T-Shirt oluşturuldu:', tshirt.name)

  // Sweatshirt oluştur
  const sweatshirt = await prisma.product.create({
    data: {
      name: 'Sweatshirt',
      slug: 'sweatshirt',
      price: 449.99,
      stock: 75,
      soldCount: 0,
      isActive: true,
    },
  })
  console.log('✅ Sweatshirt oluşturuldu:', sweatshirt.name)

  // Bez Çanta oluştur
  const bag = await prisma.product.create({
    data: {
      name: 'Bez Çanta',
      slug: 'canta',
      price: 149.99,
      stock: 50,
      soldCount: 0,
      isActive: true,
    },
  })
  console.log('✅ Bez Çanta oluşturuldu:', bag.name)

  console.log('🎉 Seed tamamlandı!')
}

main()
  .catch((e) => {
    console.error('❌ Seed hatası:', e)
    process.exit(1)
  })
  .finally(async () => {
    await pool.end()
    await prisma.$disconnect()
  })