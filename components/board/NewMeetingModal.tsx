"use client";

import { useState } from "react";
import {
  X,
  Plus,
  Trash2,
  Upload,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  GripVertical,
  FileText,
  Bell,
} from "lucide-react";

type AgendaItem = {
  id: string;
  title: string;
  duration: number;
};

type AttachedFile = {
  id: string;
  name: string;
  size: string;
  type: string;
};

const STEP_LABELS = ["Details", "Agenda", "Materials", "Review"];

const TEMPLATE_AGENDA: AgendaItem[] = [
  { id: "t1", title: "Call to Order & Quorum",         duration: 5  },
  { id: "t2", title: "Q3 Financial & KPI Review",      duration: 30 },
  { id: "t3", title: "Strategic Update",               duration: 25 },
  { id: "t4", title: "Budget Discussion",              duration: 20 },
  { id: "t5", title: "Open Discussion & Action Items", duration: 10 },
];

const MOCK_FILES: AttachedFile[] = [
  { id: "f1", name: "Q3_Board_Deck_v1.pptx", size: "4.2 MB", type: "PPTX" },
  { id: "f2", name: "Financials_Q2.xlsx",     size: "980 KB", type: "XLSX" },
];

const inputClass =
  "w-full px-4 py-3.5 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors";
const inputStyle = {
  border: "1px solid var(--border)",
  backgroundColor: "var(--background)",
};

export default function NewMeetingModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);

  const [title, setTitle] = useState("Q3 Board Meeting");
  const [date,  setDate]  = useState("2025-07-18");
  const [time,  setTime]  = useState("10:00");

  const [useTemplate, setUseTemplate] = useState(true);
  const [agenda, setAgenda]           = useState<AgendaItem[]>(TEMPLATE_AGENDA);

  const addAgendaItem = () => {
    setAgenda((prev) => [
      ...prev,
      { id: `item-${Date.now()}`, title: "New Agenda Item", duration: 15 },
    ]);
  };

  const removeAgendaItem = (id: string) => {
    setAgenda((prev) => prev.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof AgendaItem, value: string | number) => {
    setAgenda((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const [files, setFiles]     = useState<AttachedFile[]>(MOCK_FILES);
  const [dragging, setDragging] = useState(false);

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const totalDuration = agenda.reduce((sum, item) => sum + item.duration, 0);
  const hrs  = Math.floor(totalDuration / 60);
  const mins = totalDuration % 60;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[92vh]"
        style={{ border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div
          className="flex items-center justify-between px-8 py-6 shrink-0"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div>
            <h2 className="text-xl font-bold text-foreground">Schedule a Meeting</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Step {step + 1} of {STEP_LABELS.length} &mdash; {STEP_LABELS[step]}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-secondary transition-colors"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Step progress */}
        <div
          className="flex items-center px-8 py-5 gap-0 shrink-0"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          {STEP_LABELS.map((label, i) => (
            <div key={label} className="flex items-center flex-1">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors shrink-0"
                  style={
                    i < step
                      ? { backgroundColor: "var(--primary)", color: "#fff" }
                      : i === step
                      ? { backgroundColor: "var(--primary)", color: "#fff", boxShadow: "0 0 0 4px #FFD4BB" }
                      : { backgroundColor: "var(--secondary)", color: "var(--muted-foreground)" }
                  }
                >
                  {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                </div>
                <span
                  className="text-sm font-medium hidden sm:block"
                  style={{ color: i === step ? "var(--primary)" : "var(--muted-foreground)" }}
                >
                  {label}
                </span>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <div
                  className="flex-1 h-px mx-4"
                  style={{ backgroundColor: i < step ? "var(--primary)" : "var(--border)" }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-8 py-8">

          {/* Step 0: Details */}
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <p className="text-[22px] font-bold text-foreground mb-1">Meeting Details</p>
                <p className="text-sm text-muted-foreground">Set the title, date, and time for your meeting.</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  Meeting Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} style={inputStyle} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Start Time</label>
                  <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={inputClass} style={inputStyle} />
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Agenda */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <p className="text-[22px] font-bold text-foreground mb-1">Build Agenda</p>
                <p className="text-sm text-muted-foreground">Add and arrange agenda items for the meeting.</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { setUseTemplate(true); setAgenda(TEMPLATE_AGENDA); }}
                  className="flex-1 py-3.5 px-4 rounded-xl border text-sm font-semibold transition-colors"
                  style={
                    useTemplate
                      ? { borderColor: "var(--primary)", backgroundColor: "var(--accent)", color: "var(--primary)" }
                      : { borderColor: "var(--border)", color: "var(--muted-foreground)" }
                  }
                >
                  Start from template
                </button>
                <button
                  onClick={() => { setUseTemplate(false); setAgenda([]); }}
                  className="flex-1 py-3.5 px-4 rounded-xl border text-sm font-semibold transition-colors"
                  style={
                    !useTemplate
                      ? { borderColor: "var(--primary)", backgroundColor: "var(--accent)", color: "var(--primary)" }
                      : { borderColor: "var(--border)", color: "var(--muted-foreground)" }
                  }
                >
                  Copy last agenda
                </button>
              </div>

              <div
                className="rounded-xl overflow-hidden"
                style={{ backgroundColor: "var(--secondary)", padding: "4px" }}
              >
                <div className="flex flex-col gap-1">
                  {agenda.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 bg-card rounded-lg px-4 py-3.5 group"
                      style={{ border: "1px solid var(--border)" }}
                    >
                      <GripVertical className="w-4 h-4 text-muted-foreground/40 shrink-0 cursor-grab" />
                      <span
                        className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                        style={{ backgroundColor: "var(--primary)" }}
                      >
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => updateItem(item.id, "title", e.target.value)}
                        className="flex-1 text-sm text-foreground bg-transparent focus:outline-none"
                      />
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          value={item.duration}
                          min={5}
                          max={120}
                          onChange={(e) => updateItem(item.id, "duration", parseInt(e.target.value) || 5)}
                          className="w-12 text-center text-sm text-foreground bg-transparent focus:outline-none rounded-lg px-1 py-0.5"
                          style={{ border: "1px solid var(--border)" }}
                        />
                        <span className="text-xs text-muted-foreground">m</span>
                      </div>
                      <button
                        onClick={() => removeAgendaItem(item.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 flex items-center justify-center rounded hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={addAgendaItem}
                className="flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-70"
                style={{ color: "var(--primary)" }}
              >
                <Plus className="w-4 h-4" /> Add agenda item
              </button>

              <div
                className="flex items-center justify-between pt-4"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <span className="text-sm text-muted-foreground">Total duration</span>
                <span className="text-base font-bold text-foreground">{hrs > 0 ? `${hrs}h ` : ""}{mins}m</span>
              </div>
            </div>
          )}

          {/* Step 2: Materials */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p className="text-[22px] font-bold text-foreground mb-1">Attach Materials</p>
                <p className="text-sm text-muted-foreground">Upload board decks, financials, and supporting documents.</p>
              </div>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); }}
                className="border-2 border-dashed rounded-xl px-8 py-14 text-center transition-colors"
                style={{
                  borderColor: dragging ? "var(--primary)" : "var(--border)",
                  backgroundColor: dragging ? "var(--accent)" : "transparent",
                }}
              >
                <Upload className="w-9 h-9 text-muted-foreground mx-auto mb-4" />
                <p className="text-base font-semibold text-foreground">Drag &amp; drop files here</p>
                <p className="text-sm text-muted-foreground mt-1.5">PDF, PPTX, XLSX, DOCX &mdash; up to 50 MB each</p>
                <button
                  className="mt-4 text-sm font-semibold transition-colors hover:opacity-70"
                  style={{ color: "var(--primary)" }}
                >
                  Browse files
                </button>
              </div>

              {files.length > 0 && (
                <div className="flex flex-col gap-3">
                  {files.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center gap-4 rounded-xl px-5 py-4"
                      style={{ backgroundColor: "var(--secondary)", border: "1px solid var(--border)" }}
                    >
                      <FileText className="w-5 h-5 text-muted-foreground shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{file.type} &middot; {file.size}</p>
                      </div>
                      <button
                        onClick={() => removeFile(file.id)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <p className="text-[22px] font-bold text-foreground mb-1">Review &amp; Publish</p>
                <p className="text-sm text-muted-foreground">Confirm details and notify your board members.</p>
              </div>
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid var(--border)" }}
              >
                {[
                  { label: "Meeting",        value: title },
                  { label: "Date & Time",    value: `${date} at ${time}` },
                  { label: "Agenda Items",   value: `${agenda.length} items (${hrs > 0 ? `${hrs}h ` : ""}${mins}m)` },
                  { label: "Materials",      value: `${files.length} file${files.length !== 1 ? "s" : ""} attached` },
                ].map((row, idx, arr) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between px-7 py-5"
                    style={{
                      backgroundColor: idx % 2 === 0 ? "var(--card)" : "var(--secondary)",
                      borderBottom: idx < arr.length - 1 ? "1px solid var(--border)" : "none",
                    }}
                  >
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">{row.label}</span>
                    <span className="text-sm font-semibold text-foreground">{row.value}</span>
                  </div>
                ))}
              </div>

              <div
                className="rounded-xl px-6 py-5 flex items-start gap-4"
                style={{ backgroundColor: "var(--accent)", border: "1px solid #FFD4BB" }}
              >
                <Bell className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--primary)" }} />
                <div>
                  <p className="text-sm font-bold text-foreground">Ready to notify board members</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    5 board members will receive an email with the agenda and materials.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div
          className="px-8 py-5 flex items-center justify-between shrink-0"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <button
            onClick={step === 0 ? onClose : () => setStep((s) => s - 1)}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl border text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            style={{ borderColor: "var(--border)" }}
          >
            <ChevronLeft className="w-4 h-4" />
            {step === 0 ? "Cancel" : "Back"}
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
            >
              <Bell className="w-4 h-4" />
              Publish &amp; Notify Board
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
