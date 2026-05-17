import { prisma } from '@/lib/prisma'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const authHeader = req.headers.authorization

  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET || 'admin-secret-placeholder'}`) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    const purchases = await prisma.purchase.findMany({
      include: { product: true },
      orderBy: { createdAt: 'desc' }
    })

    const totalRevenue = purchases.reduce((sum, p) => sum + p.amount, 0) / 100
    const totalSales = purchases.length
    const totalDownloads = purchases.reduce((sum, p) => sum + p.downloadCount, 0)
    const uniqueBuyers = [...new Set(purchases.map(p => p.email))].length

    res.status(200).json({
      stats: {
        totalRevenue,
        totalSales,
        totalDownloads,
        uniqueBuyers
      },
      recentPurchases: purchases.slice(0, 20).map(p => ({
        email: p.email,
        product: p.product.name,
        amount: p.amount / 100,
        downloads: p.downloadCount,
        date: p.createdAt
      }))
    })
  } catch (error) {
    console.error('Admin stats error:', error)
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
}