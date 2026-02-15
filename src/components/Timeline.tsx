'use client'

import { cn } from '@/lib/utils'

interface TimelineProps {
  paybackMonths: number
  type: 'B2B' | 'B2C'
}

export function Timeline({ paybackMonths, type }: TimelineProps) {
  const benchmark = type === 'B2B' ? 12 : 6
  const maxMonths = Math.max(paybackMonths, benchmark) * 1.2
  const percentage = Math.min((paybackMonths / maxMonths) * 100, 100)
  const benchmarkPercentage = Math.min((benchmark / maxMonths) * 100, 100)
  
  const isHealthy = paybackMonths <= benchmark

  return (
    <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-medium text-cyan-400/70 uppercase tracking-wider">
          Payback Period Timeline
        </span>
        <span className={cn(
          'text-xs font-bold tabular-nums',
          isHealthy ? 'text-emerald-400' : 'text-rose-400'
        )}>
          {paybackMonths.toFixed(1)} months
        </span>
      </div>
      
      <div className="relative h-8 bg-black/50 rounded overflow-hidden">
        <div 
          className={cn(
            'absolute top-0 left-0 h-full transition-all duration-500 ease-out',
            isHealthy ? 'bg-gradient-to-r from-cyan-400 to-emerald-400' : 'bg-gradient-to-r from-cyan-400 to-rose-500'
          )}
          style={{ width: `${percentage}%` }}
        />
        
        <div 
          className="absolute top-0 h-full w-0.5 bg-white/80"
          style={{ left: `${benchmarkPercentage}%` }}
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 text-[10px] text-white/80 whitespace-nowrap">
            {type} Benchmark
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mt-2 text-xs text-cyan-400/50 tabular-nums">
        <span>0m</span>
        <span>{Math.round(maxMonths)}m</span>
      </div>
    </div>
  )
}