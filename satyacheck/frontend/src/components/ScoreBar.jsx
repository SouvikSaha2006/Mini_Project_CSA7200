import React from 'react'
import clsx from 'clsx'

const COLOR_MAP = {
  accent: 'bg-red-600',
  warn:   'bg-amber-500',
  info:   'bg-sky-600',
  safe:   'bg-emerald-600',
  purple: 'bg-indigo-600',
}

export default function ScoreBar({ label, score, color = 'accent', animated = true }) {
  const pct = typeof score === 'number' ? Math.round(score) : 0
  const colorClass = COLOR_MAP[color] || 'bg-[#FF671F]'

  return (
    <div className="mb-3.5 last:mb-0">
      <div className="flex items-center justify-between text-xs sm:text-sm font-medium mb-1.5">
        <span className="text-slate-700 font-medium">{label}</span>
        <span className={clsx(
          'font-bold font-mono px-2 py-0.5 rounded text-xs',
          score >= 70 ? 'bg-red-100 text-red-800' : 
          score >= 45 ? 'bg-amber-100 text-amber-800' : 
          'bg-emerald-100 text-emerald-800'
        )}>
          {typeof score === 'number' ? `${pct}%` : '—'}
        </span>
      </div>
      <div className="h-2 bg-slate-100 border border-slate-200 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-700', colorClass, animated ? '' : 'transition-none')}
          style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
        />
      </div>
    </div>
  )
}