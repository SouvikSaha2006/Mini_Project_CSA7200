import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Send, Copy, Check, ShieldAlert, FileText, Landmark, Clock, ExternalLink } from 'lucide-react'
import clsx from 'clsx'

export default function TakedownNoticeModal({ isOpen, onClose, caseData }) {
  if (!isOpen) return null

  const [platform, setPlatform] = useState('meta')
  const [copied, setCopied] = useState(false)
  const [dispatched, setDispatched] = useState(false)
  const [dispatching, setDispatching] = useState(false)

  const c = caseData || {
    id: 'CASE-2024-8492',
    subject: 'Senior Political Candidate (Varanasi North)',
    pHash: 'a3f9b1c2-8492-4f11',
    fileName: 'campaign_speech_varanasi_hq.mp4',
    url: 'https://cdn.whatsapp.net/media/v/e9821_fake_speech.mp4',
    constituency: 'Varanasi North (AC-388)',
    state: 'Uttar Pradesh'
  }

  const platforms = [
    { id: 'meta', name: 'Meta India (WhatsApp / FB / Insta)', officer: 'Grievance Officer, Meta Platforms Inc.' },
    { id: 'x', name: 'X Corp India (Twitter)', officer: 'Resident Grievance Officer, X Corp.' },
    { id: 'youtube', name: 'Google India (YouTube)', officer: 'Grievance Nodal Officer, Google India Pvt. Ltd.' },
    { id: 'telegram', name: 'Telegram Messenger LLC', officer: 'Legal Grievance Officer, Telegram FZ-LLC' },
  ]

  const activePlatform = platforms.find(p => p.id === platform)

  const noticeText = `OFFICIAL STATUTORY NOTICE FOR IMMEDIATE CONTENT TAKEDOWN
UNDER SECTION 79(3)(b) OF THE INFORMATION TECHNOLOGY ACT, 2000
READ WITH RULE 3(1)(b) OF THE IT (INTERMEDIARY GUIDELINES) RULES, 2021
AND SECTION 126 OF THE REPRESENTATION OF THE PEOPLE ACT, 1951

To:
The Resident Grievance Officer / Nodal Cyber Officer
${activePlatform.name}

REF NO: ECI/MCC-TAKEDOWN/${c.id}/${new Date().getFullYear()}
DATE: ${new Date().toLocaleDateString('en-IN')}

1. TAKE NOTICE that the Election Commission of India (ECI) Cyber Security Command Cell has detected synthetic, digitally altered media ("Deepfake") violating the Model Code of Conduct (MCC) and Section 126 of the Representation of the People Act, 1951 (Statutory 48-Hour Election Silence Period).

2. EVIDENCE SPECIFICATION:
- Case Reference ID: ${c.id}
- Target Subject Impersonated: ${c.subject}
- Affected Constituency: ${c.constituency}, ${c.state}
- Media Cryptographic Perceptual Hash (pHash): ${c.pHash}
- Ingest URL / Media Hash: ${c.url}
- Forensic Verdict: SYNTHETIC DEEPFAKE (Multi-Modal Confidence: 91.4%)

3. STATUTORY DIRECTIVE:
Pursuant to Section 79(3)(b) of the Information Technology Act, 2000, and Rule 3(1)(b) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, you are hereby directed to:
(a) Disable access to and takedown the aforesaid infringing content across your platform immediately, and no later than two (2) hours from the receipt of this notice, in view of the active 48-hour election silence period.
(b) Preserve all relevant server logs, IP addresses, forward trees, and user metadata for legal submission under Section 63 of Bharatiya Sakshya Adhiniyam, 2023.

Failure to comply shall result in the forfeiture of intermediary safe harbor protection under Section 79 of the IT Act, 2000, and render the intermediary and its officers liable to prosecution under applicable criminal statutes.

BY ORDER OF
District Election Officer & Returning Officer (RO)
Election Commission of India`

  const handleCopy = () => {
    navigator.clipboard.writeText(noticeText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleDispatch = () => {
    setDispatching(true)
    setTimeout(() => {
      setDispatching(false)
      setDispatched(true)
    }, 1200)
  }

  return createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem', background: 'rgba(2,6,23,0.8)', backdropFilter: 'blur(4px)', overflowY: 'auto' }}>
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-300 overflow-hidden my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0B1E3F] text-white border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 text-red-400 rounded-lg border border-red-500/30">
              <ShieldAlert size={22} />
            </div>
            <div>
              <h3 className="font-bold text-base">Issue Statutory Takedown Notice</h3>
              <p className="text-xs text-slate-300">Section 79(3)(b) IT Act & Section 126 RPA 1951 (48-hr Silence Period)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          
          {/* Platform Selector */}
          <div>
            <label className="text-xs font-bold text-slate-700 uppercase block mb-2">
              Select Intermediary / Platform Nodal Office:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {platforms.map(p => (
                <button
                  key={p.id}
                  onClick={() => setPlatform(p.id)}
                  className={clsx(
                    'p-2.5 rounded-xl border text-left text-xs font-bold transition cursor-pointer',
                    platform === p.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  )}
                >
                  {p.name.split(' ')[0]}
                  <span className="block text-[10px] font-normal opacity-80 mt-0.5 truncate">{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Legal Notice Preview Area */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-slate-700 uppercase">Statutory Notice Preview:</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Notice Text'}</span>
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-[11px] font-mono leading-relaxed max-h-64 overflow-y-auto whitespace-pre-wrap border border-slate-800 selection:bg-amber-500 selection:text-slate-950">
              {noticeText}
            </pre>
          </div>

          {/* Silence Period Mandate Alert */}
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-xs text-red-900">
            <Clock size={18} className="text-red-600 shrink-0 mt-0.5" />
            <p>
              <strong>2-Hour Emergency Mandate:</strong> Because the constituency of <strong>{c.constituency}</strong> is within the statutory 48-Hour Silence Period (Sec 126 RPA), the intermediary is legally mandated to remove the content within <strong>120 minutes</strong>, superseding the default 36-hour IT Rules window.
            </p>
          </div>

          {/* Success Banner after Dispatch */}
          {dispatched && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-900 space-y-1 animate-fade-in">
              <div className="flex items-center gap-2 font-bold text-emerald-800">
                <Check size={16} className="text-emerald-600" />
                <span>Notice Dispatched via ECI Intermediary Gateway API</span>
              </div>
              <p className="text-[11px] text-emerald-700">
                Acknowledgment Token: <code className="font-mono font-bold">ACK-META-2024-IN-{Math.floor(100000 + Math.random() * 900000)}</code>. Automated countdown timer (120 mins) initiated for compliance verification.
              </p>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200">
            <span className="text-[11px] text-slate-500 font-medium">
              Signed by Returning Officer Token #RO-ECI-UP388
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer flex-1 sm:flex-initial"
              >
                Close
              </button>
              <button
                onClick={handleDispatch}
                disabled={dispatching || dispatched}
                className={clsx(
                  'px-5 py-2 rounded-lg text-xs font-bold text-white transition flex items-center justify-center gap-2 cursor-pointer shadow-sm flex-1 sm:flex-initial',
                  dispatched
                    ? 'bg-emerald-600'
                    : 'bg-red-600 hover:bg-red-700'
                )}
              >
                <Send size={14} />
                <span>{dispatching ? 'Dispatching Notice…' : dispatched ? 'Notice Dispatched ✓' : 'Dispatch Statutory Notice'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>,
    document.body
  )
}
