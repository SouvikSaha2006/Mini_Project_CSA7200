import React from 'react'
import clsx from 'clsx'

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-lg bg-slate-200/80 dark:bg-slate-800/80',
        'before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.8s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/30 dark:before:via-white/10 before:to-transparent',
        className
      )}
      {...props}
    />
  )
}

export function StatSkeleton() {
  return (
    <div className="bg-white dark:bg-[#0B1728] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-8 rounded-xl" />
      </div>
      <Skeleton className="h-7 w-20" />
      <Skeleton className="h-3 w-32" />
    </div>
  )
}

export function CardSkeleton({ rows = 4, className }) {
  return (
    <div className={clsx('bg-white dark:bg-[#0B1728] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3.5 shadow-xs', className)}>
      <div className="flex items-center gap-3 mb-2">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton 
          key={i} 
          className="h-3.5" 
          style={{ width: `${85 - (i % 3) * 15}%` }} 
        />
      ))}
    </div>
  )
}

export function TableSkeleton({ rows = 5, cols = 4 }) {
  return (
    <div className="bg-white dark:bg-[#0B1728] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
      {/* Table Header */}
      <div className="grid grid-cols-4 gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-3/4" />
        ))}
      </div>
      {/* Table Rows */}
      {Array.from({ length: rows }).map((_, rIdx) => (
        <div key={rIdx} className="grid grid-cols-4 gap-4 py-2 border-b border-slate-50 dark:border-slate-800/50 items-center">
          {Array.from({ length: cols }).map((_, cIdx) => (
            <Skeleton 
              key={cIdx} 
              className={clsx('h-4', cIdx === 0 ? 'w-4/5' : cIdx === 1 ? 'w-2/3' : 'w-1/2')} 
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-28 rounded-xl" />
          <Skeleton className="h-9 w-28 rounded-xl" />
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatSkeleton />
        <StatSkeleton />
        <StatSkeleton />
        <StatSkeleton />
      </div>

      {/* Main Charts & Feed Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-[#0B1728] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 shadow-xs">
            <div className="flex justify-between items-center">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-6 w-24 rounded-lg" />
            </div>
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
        <div className="space-y-4">
          <CardSkeleton rows={5} />
        </div>
      </div>
    </div>
  )
}

export function PageSkeleton() {
  return <DashboardSkeleton />
}
