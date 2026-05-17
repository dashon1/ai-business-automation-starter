import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [recentPurchases, setRecentPurchases] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/admin/stats', {
        headers: { 'Authorization': `Bearer ${password}` }
      })

      if (response.ok) {
        setIsAuthenticated(true)
        loadStats(password)
      } else {
        setError('Invalid password')
      }
    } catch (err) {
      setError('Login failed')
    }
  }

  const loadStats = async (authPassword) => {
    try {
      const response = await fetch('/api/admin/stats', {
        headers: { 'Authorization': `Bearer ${authPassword || password}` }
      })

      const data = await response.json()
      setStats(data.stats)
      setRecentPurchases(data.recentPurchases)
    } catch (err) {
      setError('Failed to load stats')
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    setLoading(true)
    loadStats()
  }

  const handleSignOut = () => {
    setIsAuthenticated(false)
    setPassword('')
    setStats(null)
    setRecentPurchases([])
  }

  if (!isAuthenticated) {
    return (
      <>
        <Head>
          <title>Admin Login - AI Business Automation Starter</title>
        </Head>
        <div className="min-h-screen bg-dark text-white flex items-center justify-center p-4">
          <div className="max-w-sm w-full">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold">Admin Login</h1>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="bg-red-500/20 border border-red-500 rounded-lg p-3 text-red-400 text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary"
                  placeholder="Enter admin password"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary rounded-xl font-semibold hover:opacity-90 transition"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard - AI Business Automation Starter</title>
      </Head>
      <div className="min-h-screen bg-dark text-white">
        <header className="bg-white/5 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <span className="font-bold">Admin Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleRefresh}
                className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition text-sm"
              >
                Refresh
              </button>
              <button
                onClick={handleSignOut}
                className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white/10 transition text-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          {loading ? (
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-white/5 rounded-xl skeleton"></div>
              ))}
            </div>
          ) : stats ? (
            <>
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <p className="text-sm text-gray-400 mb-2">Total Revenue</p>
                  <p className="text-3xl font-bold gradient-text">${stats.totalRevenue.toFixed(2)}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <p className="text-sm text-gray-400 mb-2">Total Sales</p>
                  <p className="text-3xl font-bold">{stats.totalSales}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <p className="text-sm text-gray-400 mb-2">Total Downloads</p>
                  <p className="text-3xl font-bold">{stats.totalDownloads}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <p className="text-sm text-gray-400 mb-2">Unique Buyers</p>
                  <p className="text-3xl font-bold">{stats.uniqueBuyers}</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/10">
                  <h2 className="font-semibold">Recent Purchases</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10 text-left text-sm text-gray-400">
                        <th className="px-6 py-3">Email</th>
                        <th className="px-6 py-3">Product</th>
                        <th className="px-6 py-3">Amount</th>
                        <th className="px-6 py-3">Downloads</th>
                        <th className="px-6 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentPurchases.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-8 text-center text-gray-400">
                            No purchases yet
                          </td>
                        </tr>
                      ) : (
                        recentPurchases.map((purchase, index) => (
                          <tr key={index} className="border-b border-white/10 hover:bg-white/5">
                            <td className="px-6 py-4 text-sm">{purchase.email}</td>
                            <td className="px-6 py-4 text-sm">{purchase.product}</td>
                            <td className="px-6 py-4 text-sm">${purchase.amount}</td>
                            <td className="px-6 py-4 text-sm">{purchase.downloads}</td>
                            <td className="px-6 py-4 text-sm text-gray-400">
                              {new Date(purchase.date).toLocaleDateString()}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">Failed to load dashboard data</p>
              <button onClick={handleRefresh} className="mt-4 px-4 py-2 bg-primary rounded-lg">
                Try Again
              </button>
            </div>
          )}
        </main>
      </div>
    </>
  )
}