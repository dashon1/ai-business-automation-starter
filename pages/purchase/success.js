import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function PurchaseSuccess() {
  const [purchaseData, setPurchaseData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const verifyPurchase = async () => {
      const params = new URLSearchParams(window.location.search)
      const sessionId = params.get('session_id')

      if (!sessionId) {
        setError('No session ID found')
        setLoading(false)
        return
      }

      try {
        const response = await fetch('/api/purchase/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId })
        })

        const data = await response.json()

        if (data.verified) {
          setPurchaseData(data.purchase)
        } else {
          setError(data.error || 'Purchase verification failed')
        }
      } catch (err) {
        setError('Failed to verify purchase')
      } finally {
        setLoading(false)
      }
    }

    verifyPurchase()
  }, [])

  return (
    <>
      <Head>
        <title>Purchase Successful - AI Business Automation Starter</title>
      </Head>
      <div className="min-h-screen bg-dark text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          {loading && (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">Verifying your purchase...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-500/20 border border-red-500 rounded-xl p-6 text-center">
              <svg className="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h1 className="text-xl font-bold mb-2">Verification Issue</h1>
              <p className="text-gray-400">{error}</p>
              <p className="text-gray-500 text-sm mt-4">Please contact support with your order details.</p>
            </div>
          )}

          {purchaseData && (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold mb-2">Purchase Successful!</h1>
              <p className="text-gray-400 mb-6">Thank you for your purchase. Your product is ready to download.</p>
              
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-6">
                <p className="text-sm text-gray-400 mb-2">Product</p>
                <p className="font-semibold text-lg mb-4">{purchaseData.productName}</p>
                <p className="text-sm text-gray-400 mb-2">Download Link</p>
                <p className="text-xs text-gray-500 mb-4">
                  Expires: {new Date(purchaseData.tokenExpiresAt).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-500 mb-4">
                  Downloads remaining: {purchaseData.maxDownloads - purchaseData.downloadCount} of {purchaseData.maxDownloads}
                </p>
                <a
                  href={purchaseData.downloadUrl}
                  className="inline-block w-full py-3 bg-gradient-to-r from-primary to-secondary rounded-xl font-semibold hover:opacity-90 transition"
                >
                  Download Your Product
                </a>
              </div>

              <p className="text-sm text-gray-500">
                A confirmation email has been sent to {purchaseData.email}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}