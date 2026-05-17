import { prisma } from '@/lib/prisma'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { sessionId } = req.body

    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID is required' })
    }

    const purchase = await prisma.purchase.findUnique({
      where: { stripeSessionId: sessionId },
      include: { product: true }
    })

    if (!purchase) {
      return res.status(404).json({ 
        verified: false, 
        error: 'Purchase not found. Please wait a moment and try again.' 
      })
    }

    const isValid = new Date() <= purchase.tokenExpiresAt && 
                    purchase.downloadCount < purchase.maxDownloads

    res.status(200).json({
      verified: true,
      purchase: {
        email: purchase.email,
        productName: purchase.product.name,
        downloadToken: purchase.downloadToken,
        downloadUrl: `/api/download/${purchase.downloadToken}`,
        downloadCount: purchase.downloadCount,
        maxDownloads: purchase.maxDownloads,
        tokenExpiresAt: purchase.tokenExpiresAt,
        isValid
      }
    })
  } catch (error) {
    console.error('Verification error:', error)
    res.status(500).json({ error: 'Failed to verify purchase' })
  }
}