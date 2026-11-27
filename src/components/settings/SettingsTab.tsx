import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  Download,
  FileCheck2,
  RotateCcw,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { AppGuideModal } from '../common/AppGuideModal';

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
          checked ? 'bg-[#2563EB]' : 'bg-slate-200'
        }`}
      >
        <div
          className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsTab() {
  const {
    state,
    allExams,
    dataStats,
    updateSettings,
    exportBackupJson,
    importBackupJson,
    resetAllProgress,
  } = useAppState();
  const [confirmReset, setConfirmReset] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanflow-topik-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Backup JSON exported.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = importBackupJson(text);
      setStatusMessage(
        res.ok ? 'Backup imported successfully.' : res.error || 'Import failed.'
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    resetAllProgress();
    setConfirmReset(false);
    setStatusMessage('All study progress reset to starter defaults.');
  };

  return (
    <div className="px-4 pt-5 space-y-4">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
          Preferences & Data
        </span>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
          Settings
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          100% offline local persistence · customize study behavior
        </p>
      </div>

      {statusMessage && (
        <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] px-4 py-2.5 text-xs font-semibold text-[#059669]">
          {statusMessage}
        </div>
      )}

      {/* Study Preferences */}
      <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] divide-y divide-slate-100">
        <ToggleRow
          label="Show Romanization"
          description="Display pronunciation hints in Vocabulary & Quizzes"
          checked={state.settings.showRomanization}
          onChange={(v) => updateSettings({ showRomanization: v })}
        />
        <ToggleRow
          label="Auto-play Korean Audio"
          description="Automatically speak Korean words in Flashcard sessions"
          checked={state.settings.autoPlayAudio}
          onChange={(v) => updateSettings({ autoPlayAudio: v })}
        />
        <ToggleRow
          label="Instant Exam Feedback"
          description="Show right/wrong status immediately upon picking an answer"
          checked={state.settings.instantFeedbackDefault}
          onChange={(v) => updateSettings({ instantFeedbackDefault: v })}
        />
      </div>

      {/* Default Daily Limits */}
      <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Default Daily Deck Limits
          </h2>
          <p className="text-xs text-slate-500">
            Applied to newly created or imported decks
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">
              New cards / day
            </span>
            <input
              type="number"
              min={1}
              max={200}
              value={state.settings.defaultNewLimit}
              onChange={(e) =>
                updateSettings({
                  defaultNewLimit: Math.max(1, Number(e.target.value) || 20),
                })
              }
              className="mt-1 w-full rounded-xl border border-[#EAEDF3] bg-[#F5F6FA] px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:border-[#2563EB]"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">
              Max reviews / day
            </span>
            <input
              type="number"
              min={1}
              max={500}
              value={state.settings.defaultReviewLimit}
              onChange={(e) =>
                updateSettings({
                  defaultReviewLimit: Math.max(1, Number(e.target.value) || 100),
                })
              }
              className="mt-1 w-full rounded-xl border border-[#EAEDF3] bg-[#F5F6FA] px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:border-[#2563EB]"
            />
          </label>
        </div>
      </div>

      {/* Backup & Reset */}
      <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
          <h2 className="text-sm font-bold text-slate-900">Backup & Storage</h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="py-2.5 px-3 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export Backup
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="py-2.5 px-3 rounded-full bg-slate-100 border border-[#EAEDF3] text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" /> Import Backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full py-2.5 px-4 rounded-full bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset All Study Progress
          </button>
        ) : (
          <div className="rounded-2xl bg-[#FEF2F2] border border-[#FCA5A5] p-3 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#DC2626]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Erase exam history & reset SRS progress?</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="py-2 rounded-full bg-white border border-[#EAEDF3] text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="py-2 rounded-full bg-[#DC2626] text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        )}
      </div>

      {/* About HanFlow TOPIK & Privacy Policy */}
      <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#F5F6FA] border border-[#EAEDF3] p-1 flex items-center justify-center shrink-0 overflow-hidden">
            <img
              src="/logo.png"
              alt="HanFlow TOPIK Logo"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-slate-900">HanFlow TOPIK</h2>
            <p className="text-[11px] text-slate-500">
              v1.0.0 · com.hanflow.topik
            </p>
            <p className="text-[11px] text-[#2563EB] font-medium mt-0.5">
              {allExams.length} Exams · {dataStats.ankiCardCount.toLocaleString()} Anki Cards ·{' '}
              {dataStats.vocabCount.toLocaleString()} Words
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setShowGuideModal(true)}
            className="py-2.5 px-3 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] hover:bg-blue-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            App Guide
          </button>

          <button
            type="button"
            onClick={() => setShowPrivacyModal(true)}
            className="py-2.5 px-3 rounded-full bg-slate-50 border border-[#EAEDF3] text-slate-700 hover:bg-slate-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#2563EB]" />
            Privacy Policy
          </button>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed pt-1 border-t border-slate-100">
          Independent Study Tool: HanFlow TOPIK is not affiliated with, endorsed by, or
          sponsored by NIIED (국립국제교육원) or the official TOPIK organization.
        </p>
      </div>

      {showGuideModal && (
        <AppGuideModal onClose={() => setShowGuideModal(false)} />
      )}

      {showPrivacyModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowPrivacyModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] max-h-[82dvh] bg-white rounded-t-[28px] p-5 space-y-3 animate-sheet-up overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Privacy Policy
                </h3>
                <p className="text-[11px] text-slate-500">
                  HanFlow TOPIK · com.hanflow.topik
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                aria-label="Close privacy policy"
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
              <p>
                <strong>Zero Data Collection:</strong> HanFlow TOPIK does not collect,
                transmit, sell, or share any personal information, analytics, or
                telemetry.
              </p>
              <p>
                <strong>Local-Only Storage:</strong> All mock exam scores, timers,
                bookmarks, spaced-repetition progress, and custom decks stay strictly on
                your device.
              </p>
              <p>
                <strong>Offline & Ad-Free:</strong> All study materials are bundled
                locally inside the app. Korean audio uses your device&apos;s built-in
                speech synthesis. There are no ads or third-party trackers.
              </p>
              <p>
                <strong>Deletion:</strong> Use &ldquo;Reset All Study Progress&rdquo;
                above or uninstall the app to remove all local data.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowPrivacyModal(false)}
              className="w-full py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
