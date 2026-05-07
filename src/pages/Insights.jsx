import { useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  CircleAlert,
  Clock3,
  Lock,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import { apiRequest, getAuth } from "../utils/api";
import Skeleton from "../components/Skeleton";

const fallbackMetrics = {
  completionRate: 0,
  failureRate: 0,
  averageMinutes: 0,
  consistency: "Low",
  pending: 0,
};

const Insights = () => {
  const auth = getAuth();
  const isAuthenticated = Boolean(auth?.token);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasRequested, setHasRequested] = useState(false);

  const loadAnalysis = async () => {
    try {
      setIsLoading(true);
      setError("");
      setHasRequested(true);
      const response = await apiRequest("/api/analysis");
      setAnalysis(response.data);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setIsLoading(false);
    }
  };

  const metrics = analysis?.metrics || fallbackMetrics;
  const aiInsights = analysis?.aiInsights || {
    summary: "Generate your behavioral insight to turn your history into guidance.",
    focusAreas: [],
    suggestions: [],
    confidence: "Low",
    source: "fallback",
  };
  const recentLogs = analysis?.recentLogs || [];

  const metricCards = useMemo(
    () => [
      {
        label: "Completion Rate",
        value: `${metrics.completionRate}%`,
        icon: TrendingUp,
        detail: "Follow-through based on resolved work",
      },
      {
        label: "Failure Rate",
        value: `${metrics.failureRate}%`,
        icon: TrendingDown,
        detail: "How often work broke down",
      },
      {
        label: "Average Effort",
        value: `${metrics.averageMinutes}m`,
        icon: Clock3,
        detail: "Mean time on completed work",
      },
      {
        label: "Consistency",
        value: metrics.consistency,
        icon: ShieldCheck,
        detail: `${metrics.pending} open loop${metrics.pending === 1 ? "" : "s"} still unresolved`,
      },
    ],
    [metrics]
  );

  if (!isAuthenticated) {
    return (
      <div className="page-shell pb-20 pt-28">
        <div className="absolute left-[-8rem] top-[10rem] h-[26rem] w-[26rem] rounded-full bg-accent-violet/10 blur-[160px]" />
        <div className="absolute right-[-8rem] top-[14rem] h-[24rem] w-[24rem] rounded-full bg-accent-gold/10 blur-[155px]" />

        <div className="content-shell relative space-y-10">
          <section className="grid gap-8 xl:grid-cols-[1fr_1fr] xl:items-center">
            <div className="space-y-5">
              <p className="eyebrow">Insights Preview</p>
              <h1 className="hero-title">
                Turn your history into guidance when you&apos;re ready.
              </h1>
              <p className="hero-copy max-w-xl">
                Insights remain history-based and intentional. Guests can preview the dashboard structure, while real
                analysis activates only after sign-in and real behavioral data exist.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/signup" className="btn-primary">
                  Create Account
                </Link>
                <Link to="/login" className="btn-secondary">
                  Sign In
                </Link>
              </div>
            </div>

            <div className="panel-preview p-8 sm:p-10">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0.03),rgba(5,7,13,0.34))]" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">AI Analysis</p>
                    <h2 className="mt-3 text-3xl font-semibold">Generate your insight</h2>
                  </div>
                  <div className="rounded-full border border-accent-gold/20 bg-accent-gold/10 px-3 py-1 text-xs text-accent-gold">
                    preview
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Completion Rate", "--"],
                    ["Failure Rate", "--"],
                    ["Average Effort", "--"],
                    ["Consistency", "--"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-3xl border border-white/6 bg-white/[0.03] p-5 opacity-80">
                      <p className="text-[11px] uppercase tracking-luxe text-text-muted">{label}</p>
                      <p className="mt-4 text-3xl text-text-primary">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="relative mt-8 overflow-hidden rounded-[26px] border border-border-subtle/90 bg-bg-base/70 px-5 py-6">
                  <div className="absolute inset-0 bg-bg-overlay/90 backdrop-blur-sm" />
                  <div className="relative flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-gold/12 text-accent-gold">
                      <Lock size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-text-primary">Sign in to generate history-based guidance.</p>
                      <p className="mt-1 text-sm text-text-secondary">
                        Gemini analysis and real behavioral suggestions appear only after your log history exists.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="panel-preview p-7 sm:p-8">
              <div className="absolute inset-0 bg-bg-overlay/20" />
              <div className="relative">
                <p className="eyebrow">AI Summary</p>
                <h2 className="mt-3 text-2xl">What the dashboard will surface</h2>
                <div className="mt-6 rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5 opacity-75">
                  <p className="text-sm leading-7 text-text-secondary">
                    Behavior quietly constructs identity. This system waits until there is enough evidence before it
                    speaks with conviction.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel-preview p-7 sm:p-8">
              <div className="absolute inset-0 bg-bg-overlay/20" />
              <div className="relative">
                <p className="eyebrow">Suggestions</p>
                <h2 className="mt-3 text-2xl">How guidance will feel</h2>
                <div className="mt-6 space-y-3 opacity-75">
                  {[
                    "Reduce open loops before adding more commitments.",
                    "Protect the time block where completion already seems natural.",
                    "Name failure reasons clearly so the system can detect real friction.",
                  ].map((item) => (
                    <div key={item} className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5">
                      <p className="text-sm leading-7 text-text-secondary">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell pb-20 pt-28">
      <div className="absolute left-[-8rem] top-[10rem] h-[26rem] w-[26rem] rounded-full bg-accent-violet/10 blur-[160px]" />
      <div className="absolute right-[-8rem] top-[14rem] h-[24rem] w-[24rem] rounded-full bg-accent-blue/10 blur-[155px]" />

      <div className="content-shell relative space-y-10">
        <section className="grid gap-8 xl:grid-cols-[1fr_1fr] xl:items-center">
          <div className="space-y-5">
            <p className="eyebrow">Behavioral Insights</p>
            <h1 className="hero-title">
              Ask for the truth your history is already showing.
            </h1>
            <p className="hero-copy max-w-xl">
              This dashboard reads your real log history, sends the pattern to Gemini, and turns it into direct
              guidance. It is meant to be requested intentionally, not shown as noise.
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                "Based only on your recorded history",
                "Focused on friction, momentum, and repeatable patterns",
                "Structured to guide action, not just describe data",
              ].map((item) => (
                <div key={item} className="soft-stat text-sm leading-6 text-text-secondary">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card p-8 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">AI Analysis</p>
                <h2 className="mt-3 text-3xl font-semibold">Generate your insight</h2>
              </div>
              <div className="rounded-full border border-[#a9e7df]/20 bg-[#7dd3c8]/10 px-3 py-1 text-xs text-[#7dd3c8]">
                Gemini powered
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-text-secondary">
              The analysis is grounded in completed, failed, and pending logs. The more honest your history is, the
              sharper the guidance becomes.
            </p>

            {error ? (
              <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-4">
              <button type="button" onClick={loadAnalysis} disabled={isLoading} className="btn-primary">
                {isLoading ? <LoaderCircle size={16} className="animate-spin" /> : <Sparkles size={16} />}
                {isLoading ? "Generating insight..." : hasRequested ? "Refresh insight" : "Generate insight"}
              </button>
              <div className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] px-4 py-3 text-sm text-text-secondary">
                Confidence: <span className="text-text-primary">{aiInsights.confidence}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {metricCards.map((card) => (
            <div key={card.label} className="panel-card p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-luxe text-text-muted">{card.label}</p>
                <card.icon size={16} className="text-accent-gold" />
              </div>
              <h3 className="mt-5 text-3xl">{isLoading && !analysis ? "--" : card.value}</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">{card.detail}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="panel-card p-7 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">AI Summary</p>
                <h2 className="mt-2 text-2xl">What your history most likely means</h2>
              </div>
              <Brain size={20} className="text-accent-gold" />
            </div>

            <div className="mt-6">
              {isLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-6 w-3/4 rounded-xl" />
                  <Skeleton className="h-6 w-full rounded-xl" />
                  <Skeleton className="h-6 w-5/6 rounded-xl" />
                </div>
              ) : (
                <p className="text-base leading-8 text-text-secondary">
                  {aiInsights.summary}
                </p>
              )}
            </div>

            <div className="mt-8 grid gap-4">
              {isLoading
                ? [1, 2, 3].map((item) => <Skeleton key={item} className="h-28 w-full rounded-3xl" />)
                : aiInsights.focusAreas.map((item) => (
                    <div key={item.title} className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5">
                      <p className="text-xs uppercase tracking-luxe text-accent-gold">{item.title}</p>
                      <p className="mt-3 text-sm leading-7 text-text-secondary">{item.insight}</p>
                    </div>
                  ))}

              {!isLoading && !aiInsights.focusAreas.length ? (
                <div className="rounded-3xl border border-dashed border-border-subtle bg-white/[0.02] p-6 text-sm text-text-secondary">
                  Generate an insight to see the strongest themes Gemini finds in your history.
                </div>
              ) : null}
            </div>
          </div>

          <div className="space-y-8">
            <div className="panel-card p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Suggestions</p>
                  <h2 className="mt-2 text-2xl">What to do next</h2>
                </div>
                <ArrowRight size={18} className="text-accent-gold" />
              </div>

              <div className="mt-6 space-y-4">
                {isLoading
                  ? [1, 2, 3].map((item) => <Skeleton key={item} className="h-24 w-full rounded-3xl" />)
                  : aiInsights.suggestions.map((item) => (
                      <div key={item} className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5">
                        <p className="text-sm leading-7 text-text-secondary">{item}</p>
                      </div>
                    ))}

                {!isLoading && !aiInsights.suggestions.length ? (
                  <div className="rounded-3xl border border-dashed border-border-subtle bg-white/[0.02] p-6 text-sm text-text-secondary">
                    Once you generate an insight, the dashboard will turn it into three concrete next moves.
                  </div>
                ) : null}
              </div>
            </div>

            <div className="panel-card p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Recent Evidence</p>
                  <h2 className="mt-2 text-2xl">The history behind the analysis</h2>
                </div>
                <CircleAlert size={18} className="text-accent-gold" />
              </div>

              <div className="mt-6 space-y-4">
                {isLoading
                  ? [1, 2, 3].map((item) => <Skeleton key={item} className="h-20 w-full rounded-3xl" />)
                  : recentLogs.map((log) => (
                      <div key={log._id} className="rounded-3xl border border-border-subtle/80 bg-white/[0.02] p-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full border border-border-subtle px-3 py-1 text-text-secondary">
                            {log.status}
                          </span>
                          <span className="rounded-full border border-border-subtle px-3 py-1 text-text-secondary">
                            {log.actualTime || log.plannedTime || "No timing note"}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-text-secondary">{log.action}</p>
                        {log.reason ? (
                          <p className="mt-2 text-xs italic text-text-muted">{log.reason}</p>
                        ) : null}
                      </div>
                    ))}

                {!isLoading && !recentLogs.length ? (
                  <div className="rounded-3xl border border-dashed border-border-subtle bg-white/[0.02] p-6 text-sm text-text-secondary">
                    There is not enough recorded history yet. Add logs first, then return here when you want the system
                    to interpret them.
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Insights;
