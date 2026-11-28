import React, { useState, useEffect } from 'react'
import { ShieldCheck, Cookie, X, ChevronRight, Settings, Check } from 'lucide-react'

export default function CookieBanner({ lang = 'EN' }) {
  const [visible, setVisible] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const [preferences, setPreferences] = useState({
    essential: true,
    forensics: true,
    telemetry: false,
  })

  useEffect(() => {
    try {
      const consent = localStorage.getItem('satyacheck_cookie_consent')
      if (!consent) {
        // Show after a brief delay for smooth entrance
        const timer = setTimeout(() => setVisible(true), 800)
        return () => clearTimeout(timer)
      }
    } catch {
      // ignore
    }
  }, [])

  const handleAcceptAll = () => {
    try {
      localStorage.setItem('satyacheck_cookie_consent', JSON.stringify({
        essential: true,
        forensics: true,
        telemetry: true,
        date: new Date().toISOString()
      }))
    } catch {}
    setVisible(false)
  }

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem('satyacheck_cookie_consent', JSON.stringify({
        essential: true,
        forensics: false,
        telemetry: false,
        date: new Date().toISOString()
      }))
    } catch {}
    setVisible(false)
  }

  const handleSavePreferences = () => {
    try {
      localStorage.setItem('satyacheck_cookie_consent', JSON.stringify({
        ...preferences,
        essential: true,
        date: new Date().toISOString()
      }))
    } catch {}
    setVisible(false)
  }

  if (!visible) return null

  const isHi = lang === 'HI'

  return (
    <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-24 sm:bottom-5 sm:max-w-xl z-50 animate-slide-up">
      <div className="bg-white/95 dark:bg-[#0B1728]/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xl text-slate-800 dark:text-slate-100 transition-colors">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center flex-shrink-0">
              <Cookie size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#0B2545] dark:text-white flex items-center gap-1.5">
                {isHi ? 'कुकी और डेटा सुरक्षा सहमति' : 'Cookie & Data Privacy Notice'}
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                  DPDP Act 2023
                </span>
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isHi ? 'भारतीय चुनाव आयोग एवं राष्ट्रीय साइबर सुरक्षा मानक' : 'Election Commission of India · GIGW 3.0 Standard'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setVisible(false)}
            aria-label="Dismiss cookie notice"
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content text */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
          {isHi
            ? 'हम आपकी सुरक्षा, सत्र सत्यापन और भारतीय साक्ष्य अधिनियम (§65B) के अनुसार डिजिटल फ़ॉरेंसिक लॉग बनाए रखने के लिए आवश्यक कुकीज़ का उपयोग करते हैं।'
            : 'SatyaCheck uses essential security cookies and cryptographically signed session tokens to enable deepfake verification and §65B forensic chain-of-custody logging.'}
        </p>

        {/* Expandable Preferences Drawer */}
        {showDetails && (
          <div className="mb-3.5 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5 text-xs animate-fade-in">
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-900/50">
              <div>
                <p className="font-bold text-xs text-[#0B2545] dark:text-slate-200">
                  {isHi ? 'अनिवार्य सुरक्षा कुकीज़' : 'Essential Security Tokens'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {isHi ? 'प्रमाणीकरण व सुरक्षा सत्र' : 'Gov enclave auth & CSRF tokens (Required)'}
                </p>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20">
                Always Active
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-900/50">
              <div>
                <p className="font-bold text-xs text-[#0B2545] dark:text-slate-200">
                  {isHi ? '§65B फ़ॉरेंसिक ऑडिट ट्रेल्स' : '§65B Forensic Integrity Logs'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {isHi ? 'न्यायिक साक्ष्य अखंडता सत्यापन' : 'Preserves cryptographic proof for FIR certificates'}
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.forensics}
                onChange={e => setPreferences(p => ({ ...p, forensics: e.target.checked }))}
                className="w-4 h-4 rounded text-[#0B2545] focus:ring-0 cursor-pointer accent-[#0B2545]"
              />
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-900/50">
              <div>
                <p className="font-bold text-xs text-[#0B2545] dark:text-slate-200">
                  {isHi ? 'वायरल ट्रेंड और सिस्टम टेलीमेट्री' : 'Spread Radar & Performance'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {isHi ? 'सिस्टम में सुधार और लेटेंसी विश्लेषण' : 'Anonymous performance metrics to improve response times'}
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.telemetry}
                onChange={e => setPreferences(p => ({ ...p, telemetry: e.target.checked }))}
                className="w-4 h-4 rounded text-[#0B2545] focus:ring-0 cursor-pointer accent-[#0B2545]"
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0B2545] dark:hover:text-white flex items-center gap-1 transition-colors py-1"
          >
            <Settings size={13} />
            <span>{showDetails ? (isHi ? 'कम दिखाएं' : 'Hide Preferences') : (isHi ? 'सहमति अनुकूलित करें' : 'Customize Preferences')}</span>
          </button>

          <div className="flex items-center gap-2">
            {showDetails ? (
              <button
                onClick={handleSavePreferences}
                className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700 transition-all flex items-center gap-1"
              >
                <Check size={14} />
                <span>{isHi ? 'पसंद सहेजें' : 'Save Choices'}</span>
              </button>
            ) : (
              <button
                onClick={handleAcceptEssential}
                className="px-3 py-1.5 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all"
              >
                {isHi ? 'केवल आवश्यक' : 'Essential Only'}
              </button>
            )}

            <button
              onClick={handleAcceptAll}
              className="px-4 py-1.5 text-xs font-bold rounded-xl bg-[#0B2545] hover:bg-[#133E72] dark:bg-[#FF671F] dark:hover:bg-[#D9530F] text-white shadow-sm hover:shadow transition-all"
            >
              {isHi ? 'सभी स्वीकार करें' : 'Accept All'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
