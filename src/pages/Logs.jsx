import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Clock3,
  LoaderCircle,
  Lock,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { apiRequest, getAuth } from "../utils/api";
import { useToast } from "../components/ToastContext";
import Skeleton from "../components/Skeleton";

const initialComposerState = {
  action: "",
  mode: "pending",
  plannedTime: "",
  actualTime: "",
};

const initialResolutionState = {
  id: null,
  outcome: "completed",
  actualTime: "",
  reason: "",
};

const initialEditorState = {
  id: null,
  action: "",
  status: "pending",
  plannedTime: "",
  actualTime: "",
  reason: "",
};

const statusTheme = {
  pending: "bg-amber-500/10 text-amber-200 border-amber-400/15",
  completed: "bg-emerald-500/10 text-emerald-200 border-emerald-400/15",
  failed: "bg-rose-500/10 text-rose-200 border-rose-400/15",
};

const formatRelativeTime = (value) => {
  const diffInMinutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000));

  if (diffInMinutes < 1) return "just now";
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

  const hours = Math.floor(diffInMinutes / 60);
  if (hours < 24) return `${hours}h ago`;

  return `${Math.floor(hours / 24)}d ago`;
};

const Logs = () => {
  const auth = getAuth();
  const isAuthenticated = Boolean(auth?.token);
  const [composer, setComposer] = useState(initialComposerState);
  const [resolution, setResolution] = useState(initialResolutionState);
  const [editor, setEditor] = useState(initialEditorState);
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(isAuthenticated);
  const [isSaving, setIsSaving] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeletingId, setIsDeletingId] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    const fetchLogs = async () => {
      try {
        setIsLoading(true);
        setError("");
        const response = await apiRequest("/api/logs");
        setLogs(Array.isArray(response.data) ? response.data : []);
      } catch (fetchError) {
        setLogs([]);
        setError(fetchError.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLogs();
  }, [isAuthenticated]);

  const pendingLogs = useMemo(() => logs.filter((log) => log.status === "pending"), [logs]);
  const resolvedLogs = useMemo(() => logs.filter((log) => log.status !== "pending"), [logs]);

  const metrics = useMemo(() => {
    const completed = logs.filter((log) => log.status === "completed").length;
    const failed = logs.filter((log) => log.status === "failed").length;
    const totalResolved = completed + failed;

    return [
      { label: "Open loops", value: pendingLogs.length, tone: "text-amber-200" },
      { label: "Completed", value: completed, tone: "text-emerald-200" },
      { label: "Failed", value: failed, tone: "text-rose-200" },
      {
        label: "Completion rate",
        value: totalResolved ? `${Math.round((completed / totalResolved) * 100)}%` : "0%",
        tone: "text-text-primary",
      },
    ];
  }, [logs, pendingLogs.length]);

  if (!isAuthenticated) {
    return (
      <div className="page-shell pb-20 pt-28">
        <div className="absolute left-[-10rem] top-[9rem] h-[26rem] w-[26rem] rounded-full bg-accent-violet/10 blur-[150px]" />
        <div className="absolute right-[-8rem] top-[18rem] h-[24rem] w-[24rem] rounded-full bg-accent-gold/10 blur-[150px]" />

        <div className="content-shell relative space-y-10">
          <section className="grid gap-8 xl:grid-cols-[1fr_1fr] xl:items-center">
            <div className="space-y-5">
              <p className="eyebrow">Logs Preview</p>
              <h1 className="hero-title">
                Record what happened, then resolve it clearly.
              </h1>
              <p className="hero-copy max-w-xl">
                Guests can preview the structure, but only signed-in members can write, resolve, edit, and shape the
                behavioral record.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/signup" className="btn-primary">
                  Start Tracking
                </Link>
                <Link to="/login" className="btn-secondary">
                  Sign In
                </Link>
              </div>
            </div>

            <div className="panel-preview p-7 sm:p-8">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0.04),rgba(5,7,13,0.34))]" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">Quick Capture</p>
                    <h2 className="mt-3 text-2xl font-semibold">Add a clean entry</h2>
                  </div>
                  <div className="rounded-full border border-accent-gold/20 bg-accent-gold/10 px-3 py-1 text-xs text-accent-gold">
                    preview
                  </div>
                </div>

                <div className="mt-6 space-y-5 opacity-70">
                  <div className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5">
                    <p className="text-sm leading-7 text-text-secondary">
                      Studied operating systems for 45 minutes without checking my phone.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="rounded-full bg-[#7dd3c8] px-4 py-2 text-xs font-medium text-slate-950">Still in progress</div>
                    <div className="rounded-full border border-white/8 px-4 py-2 text-xs text-text-secondary">
                      Already completed
                    </div>
                  </div>
                  <div className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5 text-sm text-text-secondary">
                    Planned time or next step
                  </div>
                </div>

                <div className="relative mt-8 overflow-hidden rounded-[26px] border border-border-subtle/90 bg-bg-base/70 px-5 py-6">
                  <div className="absolute inset-0 bg-bg-overlay/90 backdrop-blur-sm" />
                  <div className="relative flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-gold/12 text-accent-gold">
                      <Lock size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-text-primary">Sign in to unlock the behavioral record.</p>
                      <p className="mt-1 text-sm text-text-secondary">
                        Recording, resolving, editing, and history management activate after authentication.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-2">
            <div className="panel-preview p-7 sm:p-8">
              <div className="absolute inset-0 bg-bg-overlay/20" />
              <div className="relative">
                <p className="eyebrow">In Progress</p>
                <h2 className="mt-3 text-2xl">Resolve with intention</h2>
                <div className="mt-6 rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5 opacity-75">
                  <p className="text-base text-text-primary">Prepare interview notes for the system design round</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full border border-amber-400/15 bg-amber-500/10 px-3 py-1 text-amber-200">
                      In progress
                    </span>
                    <span className="rounded-full border border-border-subtle px-3 py-1 text-text-secondary">1h tonight</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-preview p-7 sm:p-8">
              <div className="absolute inset-0 bg-bg-overlay/20" />
              <div className="relative">
                <p className="eyebrow">History</p>
                <h2 className="mt-3 text-2xl">Keep outcomes editable</h2>
                <div className="mt-6 rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5 opacity-75">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full border border-emerald-400/15 bg-emerald-500/10 px-3 py-1 text-emerald-200">
                      completed
                    </span>
                    <span className="rounded-full border border-border-subtle px-3 py-1 text-text-secondary">
                      45m focused sprint
                    </span>
                  </div>
                  <p className="mt-3 text-base text-text-primary">Finished rewriting the landing narrative.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  const updateComposer = (field, value) => {
    setComposer((current) => ({ ...current, [field]: value }));
  };

  const updateResolution = (field, value) => {
    setResolution((current) => ({ ...current, [field]: value }));
  };

  const updateEditor = (field, value) => {
    setEditor((current) => ({ ...current, [field]: value }));
  };

  const resetComposer = () => setComposer(initialComposerState);
  const closeResolution = () => setResolution(initialResolutionState);
  const closeEditor = () => setEditor(initialEditorState);

  const isCompletedDraft = composer.mode === "completed";
  const canSave = composer.action.trim() && (!isCompletedDraft || composer.actualTime.trim());

  const handleCreateLog = async () => {
    if (!canSave) {
      setError(
        isCompletedDraft
          ? "Add the completion details before recording the entry."
          : "Describe the action before recording the entry."
      );
      return;
    }

    try {
      setIsSaving(true);
      setError("");

      const response = await apiRequest("/api/logs", {
        method: "POST",
        body: JSON.stringify({
          action: composer.action.trim(),
          plannedTime: isCompletedDraft ? "" : composer.plannedTime.trim(),
          actualTime: isCompletedDraft ? composer.actualTime.trim() : "",
          status: isCompletedDraft ? "completed" : "pending",
          reason: "",
        }),
      });

      setLogs((current) => [response.data, ...current]);
      resetComposer();
      addToast(isCompletedDraft ? "Completed action recorded." : "Open action added.", "success");
    } catch (saveError) {
      setError(saveError.message);
      addToast(saveError.message, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const openResolution = (log) => {
    setResolution({
      id: log._id,
      outcome: "completed",
      actualTime: log.plannedTime || "",
      reason: "",
    });
    closeEditor();
  };

  const openEditor = (log) => {
    setEditor({
      id: log._id,
      action: log.action || "",
      status: log.status || "pending",
      plannedTime: log.plannedTime || "",
      actualTime: log.actualTime || "",
      reason: log.reason || "",
    });
    closeResolution();
  };

  const resolveLog = async () => {
    if (!resolution.id) return;

    if (resolution.outcome === "completed" && !resolution.actualTime.trim()) {
      setError("Add the completed task note before marking it complete.");
      return;
    }

    if (resolution.outcome === "failed" && !resolution.reason.trim()) {
      setError("Add the reason before marking it failed.");
      return;
    }

    try {
      setIsUpdating(true);
      setError("");

      const response = await apiRequest(`/api/logs/${resolution.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: resolution.outcome,
          actualTime: resolution.outcome === "completed" ? resolution.actualTime.trim() : "",
          reason: resolution.outcome === "failed" ? resolution.reason.trim() : "",
        }),
      });

      setLogs((current) => current.map((log) => (log._id === resolution.id ? response.data : log)));
      closeResolution();
      addToast(
        resolution.outcome === "completed" ? "Log marked complete." : "Log marked failed.",
        "success"
      );
    } catch (updateError) {
      setError(updateError.message);
      addToast(updateError.message, "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const saveEdit = async () => {
    if (!editor.id) return;
    if (!editor.action.trim()) {
      setError("Action is required.");
      return;
    }

    if (editor.status === "completed" && !editor.actualTime.trim()) {
      setError("Completed history needs a completion note.");
      return;
    }

    if (editor.status === "failed" && !editor.reason.trim()) {
      setError("Failed history needs a reason.");
      return;
    }

    try {
      setIsUpdating(true);
      setError("");

      const response = await apiRequest(`/api/logs/${editor.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          action: editor.action.trim(),
          status: editor.status,
          plannedTime: editor.status === "pending" ? editor.plannedTime.trim() : "",
          actualTime: editor.status === "completed" ? editor.actualTime.trim() : "",
          reason: editor.status === "failed" ? editor.reason.trim() : "",
        }),
      });

      setLogs((current) => current.map((log) => (log._id === editor.id ? response.data : log)));
      closeEditor();
      addToast("History updated successfully.", "success");
    } catch (updateError) {
      setError(updateError.message);
      addToast(updateError.message, "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setIsDeletingId(id);
      setError("");

      await apiRequest(`/api/logs/${id}`, {
        method: "DELETE",
      });

      setLogs((current) => current.filter((log) => log._id !== id));
      if (editor.id === id) closeEditor();
      if (resolution.id === id) closeResolution();
      addToast("Log deleted successfully.", "success");
    } catch (deleteError) {
      setError(deleteError.message);
      addToast(deleteError.message, "error");
    } finally {
      setIsDeletingId(null);
    }
  };

  return (
      <div className="page-shell pb-20 pt-28">
      <div className="absolute left-[-10rem] top-[9rem] h-[26rem] w-[26rem] rounded-full bg-accent-violet/10 blur-[150px]" />
      <div className="absolute right-[-8rem] top-[18rem] h-[24rem] w-[24rem] rounded-full bg-accent-blue/10 blur-[150px]" />

      <div className="content-shell relative space-y-10">
        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
          <div className="space-y-5">
            <p className="eyebrow">Daily Behavior Log</p>
            <h1 className="max-w-2xl w-full text-4xl leading-[0.96] tracking-tight sm:text-5xl">
              Record behavior, then resolve it with clarity.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-text-secondary">
              Capture fast, resolve intentionally, and keep your history editable so the log stays useful instead of rigid.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] px-4 py-4">
                  <p className="text-[11px] uppercase tracking-luxe text-text-muted">{metric.label}</p>
                  <p className={`mt-3 text-2xl ${metric.tone}`}>{metric.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Quick Capture</p>
                <h2 className="mt-3 text-2xl">Add a clean entry</h2>
              </div>
              <div className="rounded-full border border-accent-gold/20 bg-accent-gold/10 px-3 py-1 text-xs text-accent-gold">
                smooth flow
              </div>
            </div>

            {error ? (
              <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            ) : null}

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">What happened</label>
                <div className="input-shell items-start">
                  <Sparkles size={18} className="mt-1 text-text-dim" />
                  <textarea
                    value={composer.action}
                    onChange={(event) => updateComposer("action", event.target.value)}
                    placeholder="Studied operating systems for 45 minutes without checking my phone."
                    rows={3}
                    className="min-h-[90px] w-full resize-none bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { value: "pending", label: "Still in progress" },
                  { value: "completed", label: "Already completed" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateComposer("mode", option.value)}
                    className={`rounded-full px-4 py-2 text-xs ${
                      composer.mode === option.value
                        ? "bg-accent-gold text-slate-950 shadow-glow"
                        : "border border-border-subtle bg-white/[0.03] text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {composer.mode === "pending" ? (
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Planned time or next step</label>
                  <div className="input-shell">
                    <Clock3 size={18} className="text-text-dim" />
                    <input
                      type="text"
                      value={composer.plannedTime}
                      onChange={(event) => updateComposer("plannedTime", event.target.value)}
                      placeholder="45m, before dinner, after meeting..."
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Completion note</label>
                  <div className="input-shell">
                    <CheckCircle2 size={18} className="text-text-dim" />
                    <input
                      type="text"
                      value={composer.actualTime}
                      onChange={(event) => updateComposer("actualTime", event.target.value)}
                      placeholder="50m focused, shipped first draft, resolved bug..."
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>
              )}

              <button type="button" onClick={handleCreateLog} disabled={!canSave || isSaving} className="btn-primary w-full">
                {isSaving ? <LoaderCircle size={16} className="animate-spin" /> : <Plus size={16} />}
                {isSaving ? "Recording..." : "Record Entry"}
              </button>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="panel-card p-7 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Open Logs</p>
                <h2 className="mt-2 text-2xl">Choose how each in-progress task ended</h2>
              </div>
              <span className="rounded-full border border-border-subtle bg-white/[0.03] px-3 py-1 text-xs text-text-secondary">
                {pendingLogs.length} active
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {isLoading ? (
                <>
                  <Skeleton className="h-28 w-full rounded-3xl" />
                  <Skeleton className="h-28 w-full rounded-3xl" />
                </>
              ) : null}

              {!isLoading && pendingLogs.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-border-subtle bg-white/[0.02] px-6 py-10 text-center">
                  <p className="text-base text-text-primary">No open loops right now.</p>
                  <p className="mt-2 text-sm text-text-secondary">Record a task in progress, or log a finished action on the right.</p>
                </div>
              ) : null}

              {pendingLogs.map((log) => (
                <article key={log._id} className="rounded-3xl border border-border-subtle bg-white/[0.02] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-base leading-7 text-text-primary">{log.action}</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        <span className={`rounded-full border px-3 py-1 ${statusTheme.pending}`}>In progress</span>
                        <span className="rounded-full border border-border-subtle px-3 py-1 text-text-secondary">
                          {log.plannedTime || "No time note"}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs text-text-dim">{formatRelativeTime(log.createdAt)}</span>
                  </div>

                  {resolution.id === log._id ? (
                    <div className="mt-5 space-y-4 rounded-2xl border border-border-subtle bg-bg-base/60 p-4">
                      <div>
                        <p className="mb-2 text-xs uppercase tracking-luxe text-text-muted">Select outcome</p>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { value: "completed", label: "Completed task" },
                            { value: "failed", label: "Failed task" },
                          ].map((option) => (
                  <button
                            key={option.value}
                              type="button"
                              onClick={() => updateResolution("outcome", option.value)}
                              className={`rounded-full px-4 py-2 text-xs ${
                                resolution.outcome === option.value
                                  ? option.value === "completed"
                                    ? "bg-emerald-500/90 text-white"
                                    : "bg-rose-500/90 text-white"
                                  : "border border-border-subtle bg-white/[0.03] text-text-secondary hover:text-text-primary"
                              }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {resolution.outcome === "completed" ? (
                        <div>
                          <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Completed task note</label>
                          <div className="input-shell">
                            <CheckCircle2 size={18} className="text-text-dim" />
                            <input
                              type="text"
                              value={resolution.actualTime}
                              onChange={(event) => updateResolution("actualTime", event.target.value)}
                              placeholder="How did it finish?"
                              className="w-full bg-transparent text-sm outline-none"
                            />
                          </div>
                        </div>
                      ) : (
                        <div>
                          <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Reason</label>
                          <div className="input-shell">
                            <CircleAlert size={18} className="text-text-dim" />
                            <input
                              type="text"
                              value={resolution.reason}
                              onChange={(event) => updateResolution("reason", event.target.value)}
                              placeholder="What blocked it?"
                              className="w-full bg-transparent text-sm outline-none"
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-3">
                        <button type="button" onClick={resolveLog} disabled={isUpdating} className="btn-primary flex-1">
                          {isUpdating ? <LoaderCircle size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                          Save Resolution
                        </button>
                        <button type="button" onClick={closeResolution} className="btn-secondary flex-1">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" onClick={() => openResolution(log)} className="btn-secondary">
                        Resolve Log
                      </button>
                      <button type="button" onClick={() => openEditor(log)} className="btn-secondary">
                        <Pencil size={14} />
                        Edit
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div className="panel-card p-7 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Resolved History</p>
                <h2 className="mt-2 text-2xl">Change or delete previous outcomes</h2>
              </div>
              <span className="rounded-full border border-border-subtle bg-white/[0.03] px-3 py-1 text-xs text-text-secondary">
                {resolvedLogs.length} resolved
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {isLoading ? (
                <>
                  <Skeleton className="h-24 w-full rounded-3xl" />
                  <Skeleton className="h-24 w-full rounded-3xl" />
                </>
              ) : null}

              {!isLoading && resolvedLogs.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-border-subtle bg-white/[0.02] px-6 py-10 text-center">
                  <p className="text-base text-text-primary">No resolved outcomes yet.</p>
                  <p className="mt-2 text-sm text-text-secondary">Completed and failed results will start building your pattern history here.</p>
                </div>
              ) : null}

              {resolvedLogs.map((log) => {
                const isEditing = editor.id === log._id;
                return (
                  <article key={log._id} className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5">
                    {!isEditing ? (
                      <>
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-3">
                            <p className="text-base leading-7 text-text-primary">{log.action}</p>
                            <div className="flex flex-wrap gap-2 text-xs">
                              <span className={`rounded-full border px-3 py-1 ${statusTheme[log.status]}`}>{log.status}</span>
                              <span className="rounded-full border border-border-subtle px-3 py-1 text-text-secondary">
                                {log.actualTime || log.plannedTime || "No note"}
                              </span>
                            </div>
                            {log.reason ? <p className="text-sm italic text-text-muted">{log.reason}</p> : null}
                          </div>
                          <span className="shrink-0 text-xs text-text-dim">{formatRelativeTime(log.createdAt)}</span>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-3">
                          <button type="button" onClick={() => openEditor(log)} className="btn-secondary">
                            <Pencil size={14} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(log._id)}
                            disabled={isDeletingId === log._id}
                            className="btn-secondary"
                          >
                            {isDeletingId === log._id ? <LoaderCircle size={14} className="animate-spin" /> : <Trash2 size={14} />}
                            Delete
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Action</label>
                          <div className="input-shell items-start">
                            <Sparkles size={18} className="mt-1 text-text-dim" />
                            <textarea
                              rows={3}
                              value={editor.action}
                              onChange={(event) => updateEditor("action", event.target.value)}
                              className="min-h-[84px] w-full resize-none bg-transparent text-sm outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <p className="mb-2 text-xs uppercase tracking-luxe text-text-muted">Status</p>
                          <div className="flex flex-wrap gap-2">
                            {["pending", "completed", "failed"].map((status) => (
                              <button
                                key={status}
                                type="button"
                                onClick={() => updateEditor("status", status)}
                                className={`rounded-full px-4 py-2 text-xs ${
                                  editor.status === status
                                    ? status === "completed"
                                      ? "bg-emerald-500/90 text-white"
                                      : status === "failed"
                                        ? "bg-rose-500/90 text-white"
                                        : "bg-amber-400 text-slate-950"
                                    : "border border-border-subtle bg-white/[0.03] text-text-secondary hover:text-text-primary"
                                }`}
                              >
                                {status}
                              </button>
                            ))}
                          </div>
                        </div>

                        {editor.status === "pending" ? (
                          <div>
                            <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Planned time</label>
                            <div className="input-shell">
                              <Clock3 size={18} className="text-text-dim" />
                              <input
                                type="text"
                                value={editor.plannedTime}
                                onChange={(event) => updateEditor("plannedTime", event.target.value)}
                                className="w-full bg-transparent text-sm outline-none"
                              />
                            </div>
                          </div>
                        ) : null}

                        {editor.status === "completed" ? (
                          <div>
                            <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Completed task note</label>
                            <div className="input-shell">
                              <CheckCircle2 size={18} className="text-text-dim" />
                              <input
                                type="text"
                                value={editor.actualTime}
                                onChange={(event) => updateEditor("actualTime", event.target.value)}
                                className="w-full bg-transparent text-sm outline-none"
                              />
                            </div>
                          </div>
                        ) : null}

                        {editor.status === "failed" ? (
                          <div>
                            <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">Reason</label>
                            <div className="input-shell">
                              <CircleAlert size={18} className="text-text-dim" />
                              <input
                                type="text"
                                value={editor.reason}
                                onChange={(event) => updateEditor("reason", event.target.value)}
                                className="w-full bg-transparent text-sm outline-none"
                              />
                            </div>
                          </div>
                        ) : null}

                        <div className="flex flex-wrap gap-3">
                          <button type="button" onClick={saveEdit} disabled={isUpdating} className="btn-primary flex-1">
                            {isUpdating ? <LoaderCircle size={16} className="animate-spin" /> : <Pencil size={16} />}
                            Save Changes
                          </button>
                          <button type="button" onClick={closeEditor} className="btn-secondary flex-1">
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(log._id)}
                            disabled={isDeletingId === log._id}
                            className="btn-secondary w-full"
                          >
                            {isDeletingId === log._id ? <LoaderCircle size={14} className="animate-spin" /> : <Trash2 size={14} />}
                            Delete Entry
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Logs;
