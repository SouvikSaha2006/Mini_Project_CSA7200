import React from 'react'

export default function SeverityBadge({ severity }) {
  const map = {
    critical: {
      cls: 'bg-red-50 text-red-700 border-red-300 ring-1 ring-red-200',
      dot: 'bg-red-600',
    },
    high: {
      cls: 'bg-amber-50 text-amber-900 border-amber-300 ring-1 ring-amber-200',
      dot: 'bg-amber-600',
    },
    medium: {
      cls: 'bg-blue-50 text-blue-800 border-blue-300 ring-1 ring-blue-200',
      dot: 'bg-blue-600',
    },
    low: {
      cls: 'bg-emerald-50 text-emerald-800 border-emerald-300 ring-1 ring-emerald-200',
      dot: 'bg-emerald-600',
    },
  }
  const item = map[severity] || {
    cls: 'bg-slate-100 text-slate-800 border-slate-300 ring-1 ring-slate-200',
    dot: 'bg-slate-500',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border shadow-2xs ${item.cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${item.dot}`} />
      <span>{severity}</span>
    </span>
  )
}