'use client'

import { cn } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: 'up' | 'down' | 'neutral'
  className?: string
}

export function MetricCard({ title, value, subtitle, trend, className }: MetricCardProps) {
  return (
    <div className={cn(
      'bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4 transition-all duration-150',
      'hover:border-cyan-500/60 hover:bg-cyan-900/10',
      className
    )}>
      <div className="text-xs font-medium text-cyan-400/70 uppercase tracking-wider mb-1">
        {title}
      </div>
      <div className="text-2xl font-bold text-cyan-50 tabular-nums">
        {value}
      </div>
      {subtitle && (
        <div className={cn(
          'text-xs mt-1 tabular-nums',
          trend === 'up' && 'text-emerald-400',
          trend === 'down' && 'text-rose-400',
          trend === 'neutral' && 'text-cyan-400/60'
        )}>
          {subtitle}
        </div>
      )}
    </div>
  )
}