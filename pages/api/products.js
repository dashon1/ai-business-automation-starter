import { prisma } from '@/lib/prisma'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const products = await prisma.product.findMany({
      orderBy: { price: 'asc' }
    })

    const formattedProducts = products.map(product => ({
      ...product,
      features: JSON.parse(product.features)
    }))

    res.status(200).json(formattedProducts)
  } catch (error) {
    console.error('Error fetching products:', error)
    res.status(500).json({ error: 'Failed to fetch products' })
  }
}