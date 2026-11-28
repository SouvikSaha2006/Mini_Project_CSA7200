import React from 'react'
import clsx from 'clsx'

export default function VerdictBadge({ verdict, size = 'md' }) {
  const map = {
    DEEPFAKE:   { 
      cls: 'bg-red-50 text-red-700 border-red-300 ring-2 ring-red-500/20 shadow-xs', 
      icon: '🚨',
      label: 'DEEPFAKE DETECTED' 
    },
    AUTHENTIC:  { 
      cls: 'bg-emerald-50 text-emerald-800 border-emerald-300 ring-2 ring-emerald-500/20 shadow-xs', 
      icon: '✓',
      label: 'VERIFIED AUTHENTIC' 
    },
    SUSPICIOUS: { 
      cls: 'bg-amber-50 text-amber-900 border-amber-300 ring-2 ring-amber-500/20 shadow-xs', 
      icon: '⚠',
      label: 'SUSPICIOUS' 
    },
    UNKNOWN:    { 
      cls: 'bg-slate-100 text-slate-800 border-slate-300 ring-2 ring-slate-400/20 shadow-xs', 
      icon: '⏳',
      label: 'UNDER REVIEW' 
    },
  }
  const { cls, icon, label } = map[verdict] || map.UNKNOWN

  return (
    <span className={clsx(
      'inline-flex items-center gap-2 font-black uppercase rounded-full border tracking-wide font-sans shrink-0',
      cls,
      size === 'lg' && 'text-sm sm:text-base px-4 py-1.5',
      size === 'md' && 'text-xs sm:text-[13px] px-3 py-1',
      size === 'sm' && 'text-[11px] sm:text-xs px-2.5 py-0.5',
    )}>
      <span className="shrink-0 text-sm">{icon}</span>
      <span className="tracking-wider">{label}</span>
    </span>
  )
}