import { prisma } from '@/lib/prisma'
import path from 'path'
import fs from 'fs'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { token } = req.query

  if (!token) {
    return res.status(400).json({ error: 'Token is required' })
  }

  try {
    const purchase = await prisma.purchase.findUnique({
      where: { downloadToken: token },
      include: { product: true }
    })

    if (!purchase) {
      return res.status(404).json({ error: 'Invalid download token' })
    }

    if (new Date() > purchase.tokenExpiresAt) {
      return res.status(410).json({ error: 'Download link has expired' })
    }

    if (purchase.downloadCount >= purchase.maxDownloads) {
      return res.status(410).json({ error: 'Maximum download limit reached' })
    }

    const pdfPath = path.join(process.cwd(), 'public', 'products', 'ai-business-automation-starter.pdf')

    if (!fs.existsSync(pdfPath)) {
      return res.status(404).json({ error: 'Product file not found' })
    }

    await prisma.purchase.update({
      where: { id: purchase.id },
      data: { downloadCount: purchase.downloadCount + 1 }
    })

    const fileName = `${purchase.product.name.replace(/\s+/g, '-')}-AI-Business-Automation-Starter.pdf`
    
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`)
    
    const fileStream = fs.createReadStream(pdfPath)
    fileStream.pipe(res)
  } catch (error) {
    console.error('Download error:', error)
    res.status(500).json({ error: 'Failed to process download' })
  }
}