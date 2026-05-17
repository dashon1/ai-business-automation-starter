import { useEffect } from 'react'
import Head from 'next/head'

export default function CheckoutRedirect() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const product = params.get('product')
    
    if (product) {
      fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productSlug: product })
      })
        .then(res => res.json())
        .then(data => {
          if (data.url) {
            window.location.href = data.url
          } else {
            window.location.href = '/?error=checkout_failed'
          }
        })
        .catch(() => {
          window.location.href = '/?error=checkout_failed'
        })
    } else {
      window.location.href = '/'
    }
  }, [])

  return (
    <>
      <Head>
        <title>Redirecting to Checkout - AI Business Automation Starter</title>
      </Head>
      <div className="min-h-screen bg-dark text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Redirecting to checkout...</p>
        </div>
      </div>
    </>
  )
}