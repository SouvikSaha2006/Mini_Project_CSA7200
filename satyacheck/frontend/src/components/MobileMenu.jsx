import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { 
  X, Phone, Globe, Sun, Moon, LogOut, Shield, ChevronRight, User
} from 'lucide-react'
import clsx from 'clsx'
import { useTheme } from '../context/ThemeContext'

export default function MobileMenu({ 
  isOpen, 
  onClose, 
  navItems = [], 
  lang = 'EN', 
  setLang, 
  textSize = 'md', 
  setTextSize, 
  user, 
  logout 
}) {
  const { isDark, toggleTheme } = useTheme()

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isHi = lang === 'HI'

  return (
    <div className="fixed inset-0 z-50 md:hidden flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-xs bg-white dark:bg-[#07111E] text-slate-900 dark:text-slate-100 h-full shadow-2xl flex flex-col z-10 border-l border-slate-200 dark:border-slate-800 animate-slide-up">
        
        {/* Tricolor Ribbon on Top */}
        <div className="h-1 w-full flex flex-shrink-0">
          <div className="h-full w-1/3 bg-[#FF671F]" />
          <div className="h-full w-1/3 bg-[#FFFFFF]" />
          <div className="h-full w-1/3 bg-[#046A38]" />
        </div>

        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0B2545] dark:bg-[#133E72] text-[#FF671F] flex items-center justify-center font-bold text-sm">
              SC
            </div>
            <div>
              <div className="font-extrabold text-sm text-[#0B2545] dark:text-white">
                Satya<span className="text-[#FF671F]">Check</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono">ECI Mobile Portal</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Card if logged in */}
        {user && (
          <div className="p-3 mx-3 my-2 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-[#0B2545] text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
                {user?.avatar || (user?.name ? user.name.slice(0, 2).toUpperCase() : 'U')}
              </div>
              <div className="truncate">
                <div className="text-xs font-bold text-[#0B2545] dark:text-white truncate">
                  {user?.name || 'Officer'}
                </div>
                <div className="text-[10px] text-slate-400 uppercase font-mono">
                  {user?.role || 'OFFICER'}
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                logout?.()
                onClose()
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
              title="Sign out"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}

        {/* Quick Utilities: Dark mode & Language */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between gap-2">
          {/* Dark Mode toggle */}
          <button
            onClick={toggleTheme}
            className="flex-1 py-1.5 px-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? (
              <>
                <Sun size={14} className="text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon size={14} className="text-[#0B2545]" />
                <span>Dark</span>
              </>
            )}
          </button>

          {/* Language Switch */}
          <button
            onClick={() => setLang(l => (l === 'EN' ? 'HI' : 'EN'))}
            className="flex-1 py-1.5 px-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <Globe size={14} className="text-amber-500" />
            <span>{isHi ? 'English' : 'हिन्दी'}</span>
          </button>

          {/* Text size selector */}
          <div className="flex items-center gap-0.5 border border-slate-200 dark:border-slate-700 rounded-xl p-0.5">
            {['sm', 'md', 'lg'].map((s) => (
              <button
                key={s}
                onClick={() => setTextSize(s)}
                className={clsx(
                  'px-1.5 py-0.5 text-[10px] font-mono rounded-lg transition-colors',
                  textSize === s ? 'bg-[#FF671F] text-white font-bold' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                )}
              >
                {s === 'sm' ? 'A-' : s === 'md' ? 'A' : 'A+'}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <p className="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-mono">
            {isHi ? 'नेविगेशन पोर्टल' : 'Command Portals'}
          </p>

          {navItems.map(({ to, icon: Icon, label, hiLabel, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) => clsx(
                'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all',
                isActive
                  ? 'bg-[#0B2545] text-white dark:bg-[#133E72] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              <div className="flex items-center gap-2.5">
                <Icon size={16} className="text-[#FF671F]" />
                <span>{isHi ? hiLabel : label}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {badge && (
                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-red-600 text-white animate-pulse">
                    {badge}
                  </span>
                )}
                <ChevronRight size={14} className="opacity-40" />
              </div>
            </NavLink>
          ))}
        </div>

        {/* Footer with Helpline */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
          <a
            href="tel:1950"
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-bold transition-colors"
          >
            <Phone size={14} />
            <span>ECI National Voter Helpline: 1950</span>
          </a>
        </div>
      </div>
    </div>
  )
}
