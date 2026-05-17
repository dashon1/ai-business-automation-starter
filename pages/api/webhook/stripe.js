import { prisma } from '@/lib/prisma'
import Stripe from 'stripe'
import crypto from 'crypto'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const sig = req.headers['stripe-signature']
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_placeholder'

  let event

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object

    const productSlug = session.metadata.productSlug
    const product = await prisma.product.findUnique({
      where: { slug: productSlug }
    })

    if (!product) {
      console.error('Product not found for slug:', productSlug)
      return res.status(404).json({ error: 'Product not found' })
    }

    const downloadToken = crypto.randomBytes(32).toString('hex')
    const tokenExpiresAt = new Date(Date.now() + 72 * 60 * 60 * 1000)

    await prisma.purchase.create({
      data: {
        email: session.customer_details?.email || 'unknown@example.com',
        amount: session.amount_total,
        currency: session.currency,
        stripePaymentId: session.payment_intent,
        stripeSessionId: session.id,
        downloadToken,
        tokenExpiresAt,
        productId: product.id
      }
    })

    console.log('Purchase created successfully for:', session.customer_details?.email)
  }

  res.status(200).json({ received: true })
}