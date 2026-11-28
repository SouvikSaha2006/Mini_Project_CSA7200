import React from 'react'
import clsx from 'clsx'

export default function StatCard({ value, label, sublabel, delta, deltaUp, color = 'text-[#0B2545]', className, icon: Icon }) {
  return (
    <div className={clsx(
      'bg-white border border-slate-200/90 rounded-2xl p-5 shadow-once hover:shadow-once-md hover:border-slate-300 transition-all duration-200 relative overflow-hidden flex flex-col justify-between',
      className
    )}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 truncate">
            {label}
          </div>
          <div className={clsx('font-black text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight', color)}>
            {value}
          </div>
          {sublabel && (
            <div className="text-xs text-slate-500 mt-1 font-medium">{sublabel}</div>
          )}
        </div>
        {Icon && (
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#0B2545] shrink-0">
            <Icon size={20} />
          </div>
        )}
      </div>

      {delta && (
        <div className={clsx(
          'text-xs font-bold mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 font-mono',
          deltaUp ? 'text-emerald-700' : 'text-red-700'
        )}>
          <span>{deltaUp ? '▲' : '▼'}</span>
          <span>{delta}</span>
        </div>
      )}
    </div>
  )
}