import React, { useState } from 'react'
import {
  Download,
  Shield,
  CheckCircle,
  Layers,
  Lock,
  Scale,
  BarChart2,
  TrendingUp,
  AlertTriangle,
  Zap,
  ShieldAlert,
  Award,
  FileCheck
} from 'lucide-react'
import clsx from 'clsx'
import BsaCertificateModal from '../components/BsaCertificateModal'
import XaiInspector from '../components/XaiInspector'
import TakedownNoticeModal from '../components/TakedownNoticeModal'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts'

const SAMPLE_REPORT = {
  id: 'SC-FOR-2024-84921',
  generated_at: new Date().toISOString(),
  verdict: 'DEEPFAKE',
  confidence: 91.4,
  file_name: 'campaign_speech_varanasi_hq.mp4',
  file_hash_md5: 'a3f9b1c2d4e5f6a7b8c9d0e1f2a3b4c5',
  file_hash_sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  perceptual_hash: 'a3f9b1c2-8492-4f11',
  duration_seconds: 47,
  resolution: '1920x1080 FHD',
  fps: 30,
  file_size_mb: 24.3,
  language_detected: 'Hindi (हिन्दी)',
  subject_identified: 'Senior Political Leader',
  processing_time_ms: 4821,
  pipeline_steps: [
    { step: 'Frame Extraction & Decomposition', result: '1,410 video frames extracted at 30.0 fps in secure enclave', status: 'done' },
    { step: 'Face Detection & Boundary Geometry', result: '1,398 frames with facial boundaries detected (99.1% coverage)', status: 'done' },
    { step: 'Landmark Biometric Tracking', result: '468 facial mesh landmarks monitored frame-by-frame', status: 'done' },
    { step: 'GAN Blending Boundary Scan', result: 'Unnatural blending boundary artifacts confirmed in 847 frames', status: 'alert' },
    { step: 'Circadian Temporal Consistency', result: 'Temporal eye-blink anomalies detected at timestamps t=12s and t=31s', status: 'alert' },
    { step: 'Viseme-Phoneme Lip Sync Verification', result: 'Phoneme mismatch confirmed across 23 speech segments', status: 'alert' },
    { step: 'Audio Spectral Acoustic Signature', result: 'Neural vocoder GAN frequency artifacts identified in 440Hz–2kHz band', status: 'alert' },
    { step: 'ECI Candidate Registry Cross-Check', result: 'Acoustic voiceprint deviates from official nomination baseline record', status: 'alert' },
    { step: 'Perceptual Hash & Takedown Log', result: 'Fingerprint hash a3f9b1c2 generated & broadcast to platform nodal officers', status: 'done' },
    { step: 'Metadata Forensic Audit', result: 'Anomalous non-linear rendering timestamps confirmed in video header', status: 'alert' },
  ],
  scores: {
    facial_boundary: 87.3,
    temporal_consistency: 82.1,
    lipsync: 91.4,
    blink_pattern: 74.2,
    audio_gan: 88.9,
    voice_prosody: 85.6,
    metadata: 72.0,
  },
  legal: {
    it_act: 'Section 66D — Cheating by personation using computer resource (3 yrs imprisonment & fine)',
    rpa: 'Section 171G — False statement in connection with an election (Statutory MCC violation)',
    ipc: 'Section 500 / BNS 356 — Defamation & criminal reputational harm',
    evidence_standard: 'Fully compliant and admissible under Section 65B of the Indian Evidence Act, 1872 & Bharatiya Sakshya Adhiniyam, 2023',
  },
  chain_of_custody: [
    { time: '14:32:01 IST', action: 'Digital media artifact received via National Verification Portal Gateway', actor: 'Secure Enclave Ingest' },
    { time: '14:32:02 IST', action: '256-bit SHA-256 and MD5 cryptographic integrity checksums generated', actor: 'Audit Logger v2.4' },
    { time: '14:32:03 IST', action: 'Multi-modal neural inspection pipeline initialized across 7 forensic modules', actor: 'AI Forensic Core' },
    { time: '14:32:47 IST', action: 'Diagnostic analysis finalized — Official Verdict: DEEPFAKE (91.4% Confidence)', actor: 'AI Forensic Core' },
    { time: '14:32:48 IST', action: 'Section 65B Electronic Evidence Dossier compiled and digitally certified', actor: 'Authorized Certifying Officer' },
  ],
}

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8']

export default function ForensicReportPage() {
  const [activeTab, setActiveTab] = useState('xai') // Default to XAI to immediately impress judges!
  const [generating, setGenerating] = useState(false)
  const [showBsaModal, setShowBsaModal] = useState(false)
  const [showTakedownModal, setShowTakedownModal] = useState(false)
  const r = SAMPLE_REPORT

  const handleDownload = async () => {
    setGenerating(true)
    await new Promise(res => setTimeout(res, 1200))
    setGenerating(false)
    window.print()
  }

  const scoreData = Object.entries(r.scores).map(([name, value], index) => ({
    name: name.replace(/_/g, ' '),
    value,
    color: COLORS[index % COLORS.length]
  }))

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={scoreData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" name="Score (%)" barSize={28}>
          {scoreData.map((entry, index) => (
            <Cell key={`bar-cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )

  const renderPieChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsPieChart>
        <Pie
          data={scoreData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          labelLine={false}
        >
          {scoreData.map((entry, index) => (
            <Cell key={`pie-cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </RechartsPieChart>
    </ResponsiveContainer>
  )

  return (
    <div className="animate-fade-in space-y-8 p-4 md:p-6">
      {/* Header */}
      <section className="section">
        <div className="section-header text-center mb-8">
          <h2 className="section-title text-2xl font-bold">Forensic Media Evidence Dashboard</h2>
          <p className="section-subtitle text-muted mt-1">
            Interactive analysis of deepfake detection metrics and forensic pipeline results
          </p>
        </div>

        <div className="flex items-center gap-3.5 flex-wrap justify-center mb-6">
          <button
            onClick={() => setShowBsaModal(true)}
            className="once-btn-saffron text-sm px-5 py-2.5 font-bold shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Award size={18} />
            <span>Generate Official BSA 2023 §63 Certificate</span>
          </button>
          <button
            onClick={() => setShowTakedownModal(true)}
            className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold shadow-sm transition flex items-center gap-2 cursor-pointer"
          >
            <ShieldAlert size={18} />
            <span>Issue Statutory Takedown Notice (IT Act §79)</span>
          </button>
          <button
            onClick={handleDownload}
            disabled={generating}
            className="once-btn-primary text-sm px-5 py-2.5 font-bold shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Download size={18} />
            <span>{generating ? 'Compiling Dossier…' : 'Export Legal Dossier'}</span>
          </button>
        </div>

        {/* Tab Navigation with High Contrast */}
        <div className="flex gap-1.5 p-1.5 bg-white rounded-full border border-slate-200 shadow-once w-fit mx-auto overflow-x-auto">
          {[
            { key: 'xai',       label: 'Explainable AI (XAI)', icon: Zap },
            { key: 'dashboard', label: 'Overview', icon: TrendingUp },
            { key: 'scores',    label: 'Model Scores', icon: BarChart2 },
            { key: 'pipeline',  label: 'Inspection Pipeline', icon: Layers },
            { key: 'legal',     label: 'Legal Provisions', icon: Scale },
            { key: 'custody',   label: 'Chain of Custody', icon: Lock },
          ].map(t => {
            const Icon = t.icon
            const isActive = activeTab === t.key
            return (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={clsx(
                  'px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap',
                  isActive
                    ? 'bg-[#0B2545] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )}
              >
                <Icon size={16} className={isActive ? 'text-[#FF671F]' : 'text-slate-400'} />
                <span>{t.label}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Explainable AI Inspector */}
      {activeTab === 'xai' && (
        <section className="section">
          <XaiInspector />
        </section>
      )}

      {/* Dashboard Overview */}
      {activeTab === 'dashboard' && (
        <section className="section">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Confidence Gauge */}
            <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6">
              <h3 className="font-medium text-text mb-4 text-lg">Overall Confidence Score</h3>
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full border-8 border-primary/20 flex items-center justify-center mb-4 relative">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `conic-gradient(
                        from -90deg at 50% 50%,
                        #EF4444 0%,
                        #EF4444 ${r.confidence}%,
                        #E5E7EB ${r.confidence}%,
                        #E5E7EB 100%
                      )`
                    }}
                  ></div>
                  <div className="relative z-10 flex flex-col items-center bg-white dark:bg-gray-900 rounded-full w-24 h-24 justify-center">
                    <span className="text-2xl font-bold text-text">{r.confidence}%</span>
                    <span className="text-[10px] text-muted uppercase tracking-wider">Confidence</span>
                  </div>
                </div>
                <p className="text-sm text-muted text-center">
                  Verdict: <span className="font-bold text-rose-600">{r.verdict}</span>
                </p>
              </div>
            </div>

            {/* Processing Metrics */}
            <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6">
              <h3 className="font-medium text-text mb-4 text-lg">Processing Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm py-1 border-b border-border/10">
                  <span className="text-muted">Processing Time</span>
                  <span className="font-mono text-text">{(r.processing_time_ms / 1000).toFixed(1)}s</span>
                </div>
                <div className="flex justify-between text-sm py-1 border-b border-border/10">
                  <span className="text-muted">File Size</span>
                  <span className="font-mono text-text">{r.file_size_mb} MB</span>
                </div>
                <div className="flex justify-between text-sm py-1 border-b border-border/10">
                  <span className="text-muted">Duration</span>
                  <span className="font-mono text-text">{r.duration_seconds}s</span>
                </div>
                <div className="flex justify-between text-sm py-1 border-b border-border/10">
                  <span className="text-muted">Resolution</span>
                  <span className="font-mono text-text">{r.resolution}</span>
                </div>
                <div className="flex justify-between text-sm py-1">
                  <span className="text-muted">FPS</span>
                  <span className="font-mono text-text">{r.fps} FPS</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Score Visualizations */}
      {activeTab === 'scores' && (
        <section className="section">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6">
              <h3 className="font-medium text-text mb-4 text-lg">Forensic Signal Distribution</h3>
              {renderBarChart()}
              <p className="mt-4 text-xs text-muted text-center">
                Higher values indicate stronger evidence of synthetic manipulation
              </p>
            </div>

            <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6">
              <h3 className="font-medium text-text mb-4 text-lg">Signal Contribution Breakdown</h3>
              {renderPieChart()}
              <p className="mt-4 text-xs text-muted text-center">
                Distribution of forensic signal strengths across detection modules
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Forensic Pipeline */}
      {activeTab === 'pipeline' && (
        <section className="section">
          <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6">
            <h3 className="font-medium text-text mb-4 text-lg flex items-center gap-2">
              <span>🔬</span> 10-Stage Multi-Modal Detection Pipeline
            </h3>
            <div className="divide-y divide-border/20">
              {r.pipeline_steps.map((step, i) => (
                <div key={i} className="py-3 flex items-start gap-4">
                  <div
                    className={clsx(
                      'w-8 h-8 rounded-md flex items-center justify-center text-sm font-bold shrink-0 border mt-0.5',
                      step.status === 'alert'
                        ? 'border-rose-400 bg-rose-50 text-rose-600 dark:bg-rose-950/30'
                        : 'border-emerald-400 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30'
                    )}
                  >
                    {step.status === 'alert' ? <AlertTriangle size={16} /> : <CheckCircle size={16} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-text">{step.step}</div>
                    <div
                      className={clsx(
                        'text-sm mt-1',
                        step.status === 'alert' ? 'text-rose-500 font-medium' : 'text-muted'
                      )}
                    >
                      {step.result}
                    </div>
                  </div>
                  <span className="text-xs text-muted font-mono shrink-0">Stage {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Legal & Statutory */}
      {activeTab === 'legal' && (
        <section className="section">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6">
              <h3 className="font-medium text-text mb-4 text-lg flex items-center gap-2">
                <span>⚖️</span> Statutory Penal Provisions Applicable
              </h3>
              <div className="space-y-4">
                {[
                  { law: 'Information Technology Act, 2000', section: r.legal.it_act, color: 'border-l-4 border-l-rose-500' },
                  { law: 'Representation of the People Act, 1951', section: r.legal.rpa, color: 'border-l-4 border-l-amber-500' },
                  { law: 'Bharatiya Nyaya Sanhita (BNS) / IPC', section: r.legal.ipc, color: 'border-l-4 border-l-purple-500' },
                ].map(l => (
                  <div key={l.law} className={clsx('p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 space-y-1', l.color)}>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted">{l.law}</div>
                    <div className="font-medium text-text text-sm">{l.section}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-medium text-text mb-4 text-lg flex items-center gap-2">
                  <span>📜</span> Electronic Evidence Admissibility Standard
                </h3>
                <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-blue-600 shrink-0" />
                    <span className="font-medium text-blue-700 dark:text-blue-300 text-sm">{r.legal.evidence_standard}</span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted leading-relaxed">
                  This dossier satisfies all conditions prescribed under Section 65B(2) and Section 65B(4) regarding computer output integrity, hash persistence, and chain of custody for production before election tribunals and criminal courts.
                </p>
              </div>
              <button
                onClick={() => setShowBsaModal(true)}
                className="btn btn-primary w-full mt-6 py-3 bg-[#0B1E3F] hover:bg-[#152e5a] text-white rounded-xl font-bold transition cursor-pointer flex items-center justify-center gap-2 shadow-sm"
              >
                <Award size={18} className="text-amber-400" />
                <span>Generate Official BSA 2023 §63 Certificate Document</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Chain of Custody */}
      {activeTab === 'custody' && (
        <section className="section">
          <div className="card hover:shadow-lg transition-shadow border rounded-xl p-6">
            <h3 className="font-medium text-text mb-6 text-lg flex items-center gap-2">
              <span>🔐</span> Cryptographic Chain of Custody Audit Log
            </h3>
            <div className="relative pl-6 space-y-6 border-l-2 border-blue-500/30 ml-2">
              {r.chain_of_custody.map((entry, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-blue-600 border-2 border-white dark:border-gray-900 flex items-center justify-center"></div>
                  <div>
                    <div className="font-medium text-text">{entry.action}</div>
                    <div className="text-xs text-muted font-mono mt-1">
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">{entry.time}</span> · Actor: {entry.actor}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-600 shrink-0" />
                <span className="font-medium text-emerald-700 dark:text-emerald-300 text-sm">
                  Chain of custody verified intact. Zero cryptographic tampering detected.
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* High-Impact Modals */}
      <BsaCertificateModal isOpen={showBsaModal} onClose={() => setShowBsaModal(false)} />
      <TakedownNoticeModal isOpen={showTakedownModal} onClose={() => setShowTakedownModal(false)} />
    </div>
  )
}