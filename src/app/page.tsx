'use client'

import { useState, useEffect } from 'react'
import { MetricCard } from '@/components/MetricCard'
import { Timeline } from '@/components/Timeline'
import { BenchmarkComparison } from '@/components/BenchmarkComparison'
import { cn } from '@/lib/utils'

interface Scenario {
  id: string
  name: string
  cac: number
  ltv: number
  arpu: number
  churnRate: number
  type: 'B2B' | 'B2C'
  industry: string
  createdAt: string
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [scenarios, setScenarios] = useState<Scenario[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    cac: '',
    ltv: '',
    arpu: '',
    churnRate: '',
    type: 'B2B' as 'B2B' | 'B2C',
    industry: 'SaaS'
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Founder')
  
  const [currentResult, setCurrentResult] = useState<{
    ltvCacRatio: number
    paybackMonths: number
    annualChurn: number
    health: 'healthy' | 'warning' | 'critical'
  } | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setScenarios([
        { id: '1', name: 'Enterprise Workflow Platform', cac: 2500, ltv: 12500, arpu: 450, churnRate: 1.2, type: 'B2B', industry: 'Developer Tools', createdAt: '2024-03-15' },
        { id: '2', name: 'Mobile Meditation App', cac: 35, ltv: 140, arpu: 12, churnRate: 7.5, type: 'B2C', industry: 'Health & Wellness', createdAt: '2024-03-14' },
        { id: '3', name: 'Team Collaboration Suite', cac: 1800, ltv: 7200, arpu: 300, churnRate: 2.1, type: 'B2B', industry: 'Productivity', createdAt: '2024-03-13' },
        { id: '4', name: 'Personal Finance Tracker', cac: 85, ltv: 340, arpu: 25, churnRate: 6.2, type: 'B2C', industry: 'Fintech', createdAt: '2024-03-12' },
        { id: '5', name: 'API Management Platform', cac: 3200, ltv: 16000, arpu: 800, churnRate: 0.8, type: 'B2B', industry: 'Infrastructure', createdAt: '2024-03-11' },
        { id: '6', name: 'Social Media Scheduler', cac: 120, ltv: 480, arpu: 40, churnRate: 5.0, type: 'B2C', industry: 'Marketing', createdAt: '2024-03-10' },
        { id: '7', name: 'Cybersecurity Scanner', cac: 4500, ltv: 22500, arpu: 1200, churnRate: 1.5, type: 'B2B', industry: 'Security', createdAt: '2024-03-09' },
        { id: '8', name: 'Language Learning App', cac: 65, ltv: 195, arpu: 15, churnRate: 8.3, type: 'B2C', industry: 'Education', createdAt: '2024-03-08' },
        { id: '9', name: 'Data Analytics Dashboard', cac: 2100, ltv: 8400, arpu: 350, churnRate: 1.8, type: 'B2B', industry: 'Analytics', createdAt: '2024-03-07' },
        { id: '10', name: 'Meal Planning Service', cac: 45, ltv: 135, arpu: 12, churnRate: 9.1, type: 'B2C', industry: 'Food & Nutrition', createdAt: '2024-03-06' },
        { id: '11', name: 'HR Management System', cac: 2800, ltv: 11200, arpu: 500, churnRate: 2.0, type: 'B2B', industry: 'HR Tech', createdAt: '2024-03-05' },
        { id: '12', name: 'Habit Tracker Pro', cac: 25, ltv: 100, arpu: 8, churnRate: 10.4, type: 'B2C', industry: 'Productivity', createdAt: '2024-03-04' }
      ])
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('saas-scenarios')
    const savedUser = localStorage.getItem('saas-user')
    const savedMode = localStorage.getItem('saas-dark-mode')
    
    if (saved) {
      try { setScenarios(JSON.parse(saved)) } catch (e) {}
    }
    if (savedUser) setUserName(savedUser)
    if (savedMode) setDarkMode(savedMode === 'true')
  }, [])

  useEffect(() => {
    if (!loading) localStorage.setItem('saas-scenarios', JSON.stringify(scenarios))
  }, [scenarios, loading])

  useEffect(() => {
    localStorage.setItem('saas-user', userName)
  }, [userName])

  useEffect(() => {
    localStorage.setItem('saas-dark-mode', String(darkMode))
  }, [darkMode])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Scenario name is required'
    if (!formData.cac || Number(formData.cac) <= 0) newErrors.cac = 'CAC must be greater than 0'
    if (!formData.ltv || Number(formData.ltv) <= 0) newErrors.ltv = 'LTV must be greater than 0'
    if (!formData.arpu || Number(formData.arpu) <= 0) newErrors.arpu = 'ARPU must be greater than 0'
    if (!formData.churnRate || Number(formData.churnRate) <= 0 || Number(formData.churnRate) > 100) {
      newErrors.churnRate = 'Churn rate must be between 0.1 and 100'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) {
      setToast({ message: 'Please fix form errors', type: 'error' })
      return
    }
    
    const cac = Number(formData.cac)
    const ltv = Number(formData.ltv)
    const arpu = Number(formData.arpu)
    const churn = Number(formData.churnRate)
    
    const ltvCacRatio = ltv / cac
    const paybackMonths = cac / arpu
    const annualChurn = (1 - Math.pow(1 - churn / 100, 12)) * 100
    
    let health: 'healthy' | 'warning' | 'critical' = 'critical'
    if (formData.type === 'B2B') {
      if (ltvCacRatio >= 3 && paybackMonths <= 12) health = 'healthy'
      else if (ltvCacRatio >= 2 && paybackMonths <= 18) health = 'warning'
    } else {
      if (ltvCacRatio >= 1.5 && paybackMonths <= 6) health = 'healthy'
      else if (ltvCacRatio >= 1 && paybackMonths <= 12) health = 'warning'
    }
    
    setCurrentResult({ ltvCacRatio, paybackMonths, annualChurn, health })
    setToast({ message: 'Calculations updated', type: 'success' })
  }

  const handleSaveScenario = () => {
    if (!currentResult) {
      setToast({ message: 'Calculate first before saving', type: 'error' })
      return
    }
    const newScenario: Scenario = {
      id: Date.now().toString(),
      name: formData.name,
      cac: Number(formData.cac),
      ltv: Number(formData.ltv),
      arpu: Number(formData.arpu),
      churnRate: Number(formData.churnRate),
      type: formData.type,
      industry: formData.industry,
      createdAt: new Date().toISOString().split('T')[0]
    }
    setScenarios([newScenario, ...scenarios])
    setToast({ message: 'Scenario saved successfully', type: 'success' })
  }

  const handleDeleteScenario = (id: string) => {
    setScenarios(scenarios.filter(s => s.id !== id))
    setToast({ message: 'Scenario deleted', type: 'success' })
  }

  const handleShare = () => {
    const data = btoa(JSON.stringify(formData))
    const url = `${window.location.origin}?data=${data}`
    navigator.clipboard.writeText(url)
    setToast({ message: 'Share link copied to clipboard', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify(scenarios, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data exported to clipboard', type: 'success' })
  }

  const filteredScenarios = scenarios
    .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.industry.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      if (sortBy === 'ltv') return b.ltv - a.ltv
      if (sortBy === 'cac') return b.cac - a.cac
      if (sortBy === 'ratio') return (b.ltv / b.cac) - (a.ltv / a.cac)
      return 0
    })

  const stats = {
    total: scenarios.length,
    avgRatio: scenarios.length > 0 ? scenarios.reduce((acc, s) => acc + (s.ltv / s.cac), 0) / scenarios.length : 0,
    b2bCount: scenarios.filter(s => s.type === 'B2B').length,
    b2cCount: scenarios.filter(s => s.type === 'B2C').length,
    healthyCount: scenarios.filter(s => {
      const ratio = s.ltv / s.cac
      const payback = s.cac / s.arpu
      if (s.type === 'B2B') return ratio >= 3 && payback <= 12
      return ratio >= 1.5 && payback <= 6
    }).length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="space-y-4 w-64">
          <div className="h-8 bg-cyan-900/20 rounded animate-pulse" />
          <div className="h-32 bg-cyan-900/20 rounded animate-pulse" />
          <div className="h-32 bg-cyan-900/20 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/30">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span className="font-bold text-cyan-50 text-sm tracking-tight">SaaS Economics</span>
          </div>
          <div className="flex gap-1">
            {(['home', 'dashboard', 'settings'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150',
                  activeTab === tab 
                    ? 'bg-cyan-400/10 text-cyan-400' 
                    : 'text-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/5'
                )}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-cyan-50 tracking-tight">Unit Economics Calculator</h1>
                <p className="text-xs text-cyan-400/60 mt-1">Validate your SaaS metrics before scaling</p>
              </div>
              <button
                onClick={handleShare}
                className="px-3 py-1.5 bg-gradient-to-r from-cyan-400 to-pink-500 text-black text-xs font-bold rounded-md hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95 transition-all duration-150"
              >
                Share Report
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <form onSubmit={handleCalculate} className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">Scenario Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g., Q1 Marketing Campaign"
                      className={cn(
                        'w-full h-8 px-3 bg-black/50 border rounded-md text-xs text-cyan-50 placeholder:text-cyan-700',
                        'focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30',
                        errors.name ? 'border-rose-500' : 'border-cyan-500/30'
                      )}
                    />
                    {errors.name && <span className="text-[10px] text-rose-400 mt-1">{errors.name}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">CAC ($)</label>
                    <input
                      type="number"
                      value={formData.cac}
                      onChange={(e) => setFormData({...formData, cac: e.target.value})}
                      placeholder="e.g., 1200"
                      className={cn(
                        'w-full h-8 px-3 bg-black/50 border rounded-md text-xs text-cyan-50 placeholder:text-cyan-700 tabular-nums',
                        'focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30',
                        errors.cac ? 'border-rose-500' : 'border-cyan-500/30'
                      )}
                    />
                    {errors.cac && <span className="text-[10px] text-rose-400 mt-1">{errors.cac}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">LTV ($)</label>
                    <input
                      type="number"
                      value={formData.ltv}
                      onChange={(e) => setFormData({...formData, ltv: e.target.value})}
                      placeholder="e.g., 4800"
                      className={cn(
                        'w-full h-8 px-3 bg-black/50 border rounded-md text-xs text-cyan-50 placeholder:text-cyan-700 tabular-nums',
                        'focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30',
                        errors.ltv ? 'border-rose-500' : 'border-cyan-500/30'
                      )}
                    />
                    {errors.ltv && <span className="text-[10px] text-rose-400 mt-1">{errors.ltv}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">ARPU ($/mo)</label>
                    <input
                      type="number"
                      value={formData.arpu}
                      onChange={(e) => setFormData({...formData, arpu: e.target.value})}
                      placeholder="e.g., 200"
                      className={cn(
                        'w-full h-8 px-3 bg-black/50 border rounded-md text-xs text-cyan-50 placeholder:text-cyan-700 tabular-nums',
                        'focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30',
                        errors.arpu ? 'border-rose-500' : 'border-cyan-500/30'
                      )}
                    />
                    {errors.arpu && <span className="text-[10px] text-rose-400 mt-1">{errors.arpu}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">Churn Rate (%)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.churnRate}
                      onChange={(e) => setFormData({...formData, churnRate: e.target.value})}
                      placeholder="e.g., 2.5"
                      className={cn(
                        'w-full h-8 px-3 bg-black/50 border rounded-md text-xs text-cyan-50 placeholder:text-cyan-700 tabular-nums',
                        'focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30',
                        errors.churnRate ? 'border-rose-500' : 'border-cyan-500/30'
                      )}
                    />
                    {errors.churnRate && <span className="text-[10px] text-rose-400 mt-1">{errors.churnRate}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">Business Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value as 'B2B' | 'B2C'})}
                      className="w-full h-8 px-3 bg-black/50 border border-cyan-500/30 rounded-md text-xs text-cyan-50 focus:outline-none focus:border-cyan-400"
                    >
                      <option value="B2B">B2B SaaS</option>
                      <option value="B2C">B2C SaaS</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">Industry</label>
                    <input
                      type="text"
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
                      placeholder="e.g., Fintech"
                      className="w-full h-8 px-3 bg-black/50 border border-cyan-500/30 rounded-md text-xs text-cyan-50 placeholder:text-cyan-700 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 h-8 bg-gradient-to-r from-cyan-400 to-pink-500 text-black text-xs font-bold rounded-md hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95 transition-all duration-150"
                  >
                    Calculate Metrics
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveScenario}
                    disabled={!currentResult}
                    className="px-4 h-8 border border-cyan-500/50 text-cyan-400 text-xs font-medium rounded-md hover:bg-cyan-400/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
                  >
                    Save
                  </button>
                </div>
              </form>

              {currentResult && (
                <div className="space-y-4 animate-slide-up">
                  <div className="grid grid-cols-2 gap-3">
                    <MetricCard
                      title="LTV:CAC Ratio"
                      value={currentResult.ltvCacRatio.toFixed(2)}
                      subtitle={currentResult.ltvCacRatio >= (formData.type === 'B2B' ? 3 : 1.5) ? 'Above benchmark' : 'Below benchmark'}
                      trend={currentResult.ltvCacRatio >= (formData.type === 'B2B' ? 3 : 1.5) ? 'up' : 'down'}
                    />
                    <MetricCard
                      title="Payback Period"
                      value={`${currentResult.paybackMonths.toFixed(1)}mo`}
                      subtitle={currentResult.paybackMonths <= (formData.type === 'B2B' ? 12 : 6) ? 'Healthy' : 'Too long'}
                      trend={currentResult.paybackMonths <= (formData.type === 'B2B' ? 12 : 6) ? 'up' : 'down'}
                    />
                    <MetricCard
                      title="Annual Churn"
                      value={`${currentResult.annualChurn.toFixed(1)}%`}
                      subtitle="Effective annual rate"
                    />
                    <MetricCard
                      title="Health Score"
                      value={currentResult.health === 'healthy' ? 'A' : currentResult.health === 'warning' ? 'B' : 'C'}
                      subtitle={currentResult.health === 'healthy' ? 'Ready to scale' : 'Needs optimization'}
                      trend={currentResult.health === 'healthy' ? 'up' : 'neutral'}
                    />
                  </div>

                  <Timeline paybackMonths={currentResult.paybackMonths} type={formData.type} />
                  <BenchmarkComparison ltvCacRatio={currentResult.ltvCacRatio} paybackMonths={currentResult.paybackMonths} type={formData.type} />
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-cyan-50 tracking-tight">Saved Scenarios</h1>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search scenarios..."
                  className="h-8 px-3 bg-black/50 border border-cyan-500/30 rounded-md text-xs text-cyan-50 placeholder:text-cyan-700 w-48 focus:outline-none focus:border-cyan-400"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-8 px-3 bg-black/50 border border-cyan-500/30 rounded-md text-xs text-cyan-50 focus:outline-none focus:border-cyan-400"
                >
                  <option value="date">Sort by Date</option>
                  <option value="ltv">Sort by LTV</option>
                  <option value="cac">Sort by CAC</option>
                  <option value="ratio">Sort by Ratio</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <MetricCard title="Total Scenarios" value={stats.total} />
              <MetricCard title="Avg LTV:CAC" value={stats.avgRatio.toFixed(2)} />
              <MetricCard title="B2B / B2C Split" value={`${stats.b2bCount} / ${stats.b2cCount}`} />
              <MetricCard title="Healthy Metrics" value={stats.healthyCount} subtitle={`${Math.round((stats.healthyCount / stats.total) * 100) || 0}% pass rate`} trend="up" />
            </div>

            {filteredScenarios.length === 0 ? (
              <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-12 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-cyan-400/10 flex items-center justify-center">
                  <span className="text-cyan-400 text-xl">📊</span>
                </div>
                <h3 className="text-sm font-medium text-cyan-50 mb-1">No scenarios found</h3>
                <p className="text-xs text-cyan-400/60 mb-4">Save your first calculation to start tracking</p>
                <button
                  onClick={() => setActiveTab('home')}
                  className="px-4 py-2 bg-cyan-400/10 text-cyan-400 text-xs font-medium rounded-md hover:bg-cyan-400/20 transition-all duration-150"
                >
                  Create your first scenario
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredScenarios.map((scenario) => {
                  const ratio = scenario.ltv / scenario.cac
                  const payback = scenario.cac / scenario.arpu
                  const isHealthy = scenario.type === 'B2B' ? ratio >= 3 && payback <= 12 : ratio >= 1.5 && payback <= 6
                  
                  return (
                    <div key={scenario.id} className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4 hover:border-cyan-500/60 transition-all duration-150 group">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-sm font-medium text-cyan-50">{scenario.name}</h3>
                          <p className="text-xs text-cyan-400/60">{scenario.industry} • {scenario.type}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteScenario(scenario.id)}
                          className="text-cyan-400/40 hover:text-rose-400 transition-colors duration-150"
                        >
                          ×
                        </button>
                      </div>
                      
                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-cyan-400/60">LTV:CAC</span>
                          <span className={cn('tabular-nums font-medium', ratio >= (scenario.type === 'B2B' ? 3 : 1.5) ? 'text-emerald-400' : 'text-rose-400')}>
                            {ratio.toFixed(2)}x
                          </span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-cyan-400/60">Payback</span>
                          <span className="tabular-nums text-cyan-100">{payback.toFixed(1)}mo</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-cyan-400/60">CAC</span>
                          <span className="tabular-nums text-cyan-100">${scenario.cac.toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-cyan-500/20">
                        <span className={cn(
                          'text-[10px] px-2 py-0.5 rounded-full font-medium',
                          isHealthy ? 'bg-emerald-400/10 text-emerald-400' : 'bg-rose-400/10 text-rose-400'
                        )}>
                          {isHealthy ? 'Healthy' : 'Review'}
                        </span>
                        <span className="text-[10px] text-cyan-400/40">{scenario.createdAt}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
            <h1 className="text-xl font-bold text-cyan-50 tracking-tight">Settings</h1>
            
            <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-cyan-400/70 mb-1.5">Display Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full h-8 px-3 bg-black/50 border border-cyan-500/30 rounded-md text-xs text-cyan-50 focus:outline-none focus:border-cyan-400"
                />
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="block text-sm font-medium text-cyan-50">Dark Mode</span>
                  <span className="text-xs text-cyan-400/60">Toggle interface theme</span>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    'w-11 h-6 rounded-full transition-colors duration-150 relative',
                    darkMode ? 'bg-cyan-400' : 'bg-gray-700'
                  )}
                >
                  <span className={cn(
                    'absolute top-1 left-1 w-4 h-4 rounded-full bg-black transition-transform duration-150',
                    darkMode ? 'translate-x-5' : 'translate-x-0'
                  )} />
                </button>
              </div>
              
              <div className="pt-4 border-t border-cyan-500/20">
                <button
                  onClick={handleExport}
                  className="w-full h-8 border border-cyan-500/50 text-cyan-400 text-xs font-medium rounded-md hover:bg-cyan-400/10 transition-all duration-150"
                >
                  Export All Data (JSON)
                </button>
              </div>
            </div>

            <div className="bg-gray-900/40 border border-cyan-500/20 rounded-lg p-4">
              <p className="text-xs text-cyan-400/60 text-center">
                Inspired by community feedback from r/SaaS • Built for indie hackers and founders
              </p>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <div className={cn(
          'fixed bottom-4 right-4 px-4 py-2 rounded-md text-xs font-medium shadow-lg animate-slide-up z-50',
          toast.type === 'success' ? 'bg-emerald-400/90 text-black' : 'bg-rose-400/90 text-black'
        )}>
          {toast.message}
        </div>
      )}
    </div>
  )
}