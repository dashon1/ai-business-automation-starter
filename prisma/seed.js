import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const products = [
    {
      slug: 'starter',
      name: 'Starter',
      description: 'Perfect for getting started with automation',
      price: 4700,
      tier: 'starter',
      featured: false,
      features: JSON.stringify([
        'Workflow Audit Sheet',
        'Automation Scorecard',
        '2 Starter Automation Maps',
        '25 AI Prompts',
        'Basic Support'
      ])
    },
    {
      slug: 'professional',
      name: 'Professional',
      description: 'Everything you need to automate 5 tasks',
      price: 9700,
      tier: 'professional',
      featured: true,
      features: JSON.stringify([
        'All Workflow Templates',
        'Complete Automation Scorecard',
        '5 Starter Automation Maps',
        '50+ AI Prompts',
        'SOP Builder & Tool Checklist',
        '12-Week Implementation Plan',
        'Priority Email Support'
      ])
    },
    {
      slug: 'agency',
      name: 'Agency',
      description: 'For teams implementing automation at scale',
      price: 14900,
      tier: 'agency',
      featured: false,
      features: JSON.stringify([
        'Everything in Professional',
        'Client-Facing Templates',
        'White-Label Rights',
        'Advanced Workflow Templates',
        'Team Training Resources',
        'Lifetime Updates',
        'Priority Support + Calls'
      ])
    }
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product
    })
    console.log(`Upserted product: ${product.name}`)
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })