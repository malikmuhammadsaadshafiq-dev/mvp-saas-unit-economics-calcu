'use client'

import { cn } from '@/lib/utils'

interface BenchmarkComparisonProps {
  ltvCacRatio: number
  paybackMonths: number
  type: 'B2B' | 'B2C'
}

export function BenchmarkComparison({ ltvCacRatio, paybackMonths, type }: BenchmarkComparisonProps) {
  const benchmarks = {
    B2B: { ltvCac: 3.0, payback: 12 },
    B2C: { ltvCac: 1.5, payback: 6 }
  }
  
  const current = benchmarks[type]
  const ltvCacHealthy = ltvCacRatio >= current.ltvCac
  const paybackHealthy = paybackMonths <= current.payback
  
  return (
    <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4">
      <h3 className="text-xs font-medium text-cyan-400/70 uppercase tracking-wider mb-3">
        Industry Benchmarks ({type})
      </h3>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-cyan-100">LTV:CAC Ratio</span>
          <div className="flex items-center gap-2">
            <span className={cn(
              'text-sm font-bold tabular-nums',
              ltvCacHealthy ? 'text-emerald-400' : 'text-rose-400'
            )}>
              {ltvCacRatio.toFixed(2)}x
            </span>
            <span className="text-xs text-cyan-500/50">/</span>
            <span className="text-xs text-cyan-400/60 tabular-nums">{current.ltvCac}x target</span>
          </div>
        </div>
        
        <div className="w-full bg-black/50 rounded-full h-1.5">
          <div 
            className={cn(
              'h-full rounded-full transition-all duration-500',
              ltvCacHealthy ? 'bg-emerald-400' : 'bg-rose-500'
            )}
            style={{ width: `${Math.min((ltvCacRatio / current.ltvCac) * 50, 100)}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-cyan-100">Payback Period</span>
          <div className="flex items-center gap-2">
            <span className={cn(
              'text-sm font-bold tabular-nums',
              paybackHealthy ? 'text-emerald-400' : 'text-rose-400'
            )}>
              {paybackMonths.toFixed(1)}mo
            </span>
            <span className="text-xs text-cyan-500/50">/</span>
            <span className="text-xs text-cyan-400/60 tabular-nums">{current.payback}mo target</span>
          </div>
        </div>
        
        <div className="w-full bg-black/50 rounded-full h-1.5">
          <div 
            className={cn(
              'h-full rounded-full transition-all duration-500',
              paybackHealthy ? 'bg-emerald-400' : 'bg-rose-500'
            )}
            style={{ width: `${Math.min((current.payback / paybackMonths) * 50, 100)}%` }}
          />
        </div>
      </div>
      
      <div className="mt-4 pt-3 border-t border-cyan-500/20">
        <div className={cn(
          'text-xs font-medium px-2 py-1 rounded inline-block',
          ltvCacHealthy && paybackHealthy 
            ? 'bg-emerald-400/10 text-emerald-400' 
            : 'bg-rose-400/10 text-rose-400'
        )}>
          {ltvCacHealthy && paybackHealthy 
            ? '✓ Healthy Unit Economics' 
            : '⚠ Review Required'}
        </div>
      </div>
    </div>
  )
}