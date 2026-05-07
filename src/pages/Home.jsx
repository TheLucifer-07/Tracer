import {
  Activity,
  ArrowRight,
  Brain,
  Compass,
  Eye,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth } from "../utils/api";

const guestFeatures = [
  {
    icon: Brain,
    title: "Behavior-Based Intelligence",
    desc: "Measure what compounds over time instead of relying on self-narrative and intention alone.",
  },
  {
    icon: Eye,
    title: "Clarity Over Motivation",
    desc: "Reduce emotional noise and expose the patterns that keep repeating underneath it.",
  },
  {
    icon: TrendingUp,
    title: "Future Trajectory",
    desc: "See where your current actions are pointing before the outcomes arrive in full.",
  },
];

const guestPreviewCards = [
  {
    title: "Logs Preview",
    desc: "See the recording surface before you create an account.",
    path: "/logs",
  },
  {
    title: "Insights Preview",
    desc: "Understand how the intelligence dashboard is structured.",
    path: "/insights",
  },
];

const guestFlow = [
  { icon: Target, title: "Intent", text: "What you planned to become." },
  { icon: Activity, title: "Action", text: "What actually happened." },
  { icon: Brain, title: "Pattern", text: "What repeated often enough to matter." },
  { icon: Eye, title: "Identity", text: "What your behavior now proves." },
];

const memberActions = [
  {
    icon: Compass,
    title: "Go to Logs",
    desc: "Capture what is happening right now while it still feels honest.",
    cta: "Open Logs",
    path: "/logs",
  },
  {
    icon: Sparkles,
    title: "Generate Insights",
    desc: "Turn your history into guidance when you are ready to look at it directly.",
    cta: "View Insights",
    path: "/insights",
  },
  {
    icon: ShieldCheck,
    title: "Protect the Signal",
    desc: "Keep entries specific, close open loops, and let the pattern stay clean.",
    cta: "Review Workflow",
    path: "/logs",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const auth = getAuth();
  const userName = auth?.user?.name || "there";

  const initials = useMemo(() => {
    return userName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
  }, [userName]);

  if (auth?.token) {
    return (
      <div className="page-shell overflow-x-hidden">
        <section className="page-hero py-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,120,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(103,198,216,0.08),transparent_30%)]" />

          <div className="content-shell relative grid gap-8 py-10 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
            <div className="space-y-7">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-accent-gold/20 bg-accent-gold/10 text-sm font-semibold text-accent-gold">
                  {initials || "U"}
                </div>
                <div>
                  <p className="eyebrow">Member Home</p>
                  <p className="mt-1 text-sm text-text-secondary">Welcome back, {userName}.</p>
                </div>
              </div>

              <h1 className="hero-title">
                Stay close to what your behavior is actually saying.
              </h1>

              <p className="hero-copy max-w-4xl ">
                You are already inside the system now. Use this page as your calm operating layer: log what happened,
                resolve what is unfinished, and ask for insight only when you want the truth clearly reflected back.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button className="btn-primary" onClick={() => navigate("/logs")}>
                  Continue to Logs <ArrowRight size={16} />
                </button>
                <button className="btn-secondary" onClick={() => navigate("/insights")}>
                  Open Insights
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { value: "Capture", label: "record the action without story inflation" },
                  { value: "Resolve", label: "mark completed or failed with real context" },
                  { value: "Reflect", label: "read guidance only when you want it" },
                ].map((item) => (
                  <div key={item.label} className="soft-stat">
                    <p className="text-base font-medium text-text-primary">{item.value}</p>
                    <p className="mt-1 text-xs leading-5 text-text-muted">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-5">
                <div>
                  <p className="eyebrow">Today&apos;s Orientation</p>
                  <h2 className="mt-2 text-2xl leading-tight sm:text-3xl">Your next best moves</h2>
                </div>
                <span className="rounded-full border border-accent-gold/20 bg-accent-gold/10 px-3 py-1 text-xs text-accent-gold">
                  Active
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {memberActions.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => navigate(item.path)}
                  className="group flex w-full items-start gap-4 rounded-3xl border border-white/6 bg-white/[0.03] p-5 text-left hover:-translate-y-0.5 hover:border-[#a9e7df]/20 hover:bg-white/[0.05]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border-subtle/80 bg-bg-base/70 text-accent-gold">
                      <item.icon size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-base font-semibold text-text-primary">{item.title}</h3>
                        <span className="text-xs tracking-luxe text-text-dim">0{index + 1}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">{item.desc}</p>
                      <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#7dd3c8]">
                        {item.cta}
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell pt-14">
          <div className="panel-card overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="border-b border-border-subtle p-8 sm:p-10 lg:border-b-0 lg:border-r">
                <p className="eyebrow">Home Shift</p>
                <h2 className="mt-4 text-2xl leading-tight sm:text-3xl md:text-4xl">
                  The homepage now behaves like a member control room.
                </h2>
                <p className="mt-5 max-w-md text-base leading-7 text-text-secondary">
                  After login or signup, you should not land back inside marketing language. You should land somewhere
                  that feels useful immediately.
                </p>
              </div>

              <div className="grid gap-0 md:grid-cols-3">
                {[
                  {
                    title: "Continue",
                    desc: "Move straight into Logs when you want to capture or resolve behavior quickly.",
                  },
                  {
                    title: "Interpret",
                    desc: "Open Insights when you want your history translated into direction and suggestions.",
                  },
                  {
                    title: "Stay Honest",
                    desc: "Keep the experience calm, clean, and grounded in what actually happened.",
                  },
                ].map((item, index, array) => (
                  <div
                    key={item.title}
                    className={`p-8 sm:p-10 ${index < array.length - 1 ? "border-b border-border-subtle md:border-b-0 md:border-r" : ""}`}
                  >
                    <p className="text-sm uppercase tracking-luxe text-accent-gold">0{index + 1}</p>
                    <h3 className="mt-5 text-[1.1rem] sm:text-[1.2rem]">{item.title}</h3>
                    <p className="mt-4 text-sm leading-6 text-text-secondary">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-shell overflow-x-hidden">
      <section className="page-hero flex min-h-[calc(100vh-4rem)] items-center py-6">
        <div className="absolute inset-0 bg-hero-grid bg-[size:72px_72px] opacity-[0.06]" />
        <div className="absolute left-[-8%] top-[-5%] h-[26rem] w-[26rem] rounded-full bg-accent-violet/10 blur-[150px]" />
        <div className="absolute right-[-10%] top-[14%] h-[24rem] w-[24rem] rounded-full bg-accent-blue/10 blur-[150px]" />

        <div className="content-shell relative grid w-full items-center gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(30rem,0.85fr)] lg:gap-10 xl:gap-12">
          <div className="max-w-2xl w-full xl:max-w-[46rem]">
            <p className="eyebrow mb-4">Behavioral Intelligence System</p>
            <h1 className="hero-title flex max-w-2xl w-full flex-col gap-3">
              <span>You don&apos;t become who you say you are.</span>
              <span class="text-accent-gold-soft">You become what your behavior repeats.</span>
            </h1>
            <p className="hero-copy mt-5 max-w-[44rem]">
              TRACER is a reflective operating layer for personal behavior. It turns daily actions into evidence,
              then turns that evidence into identity-level clarity.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button className="btn-primary" onClick={() => navigate("/signup")}>
                Start Tracking <ArrowRight size={16} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => document.getElementById("system-flow")?.scrollIntoView({ behavior: "smooth" })}
              >
                See How It Works
              </button>
            </div>

            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
              {[
                { value: "Daily", label: "behavioral logging cadence" },
                { value: "Pattern", label: "detection over motivation" },
                { value: "Truth", label: "feedback designed to stay honest" },
              ].map((item) => (
                <div key={item.label} className="soft-stat">
                  <p className="text-base font-medium text-text-primary lg:text-lg">{item.value}</p>
                  <p className="mt-1 text-xs leading-5 text-text-muted sm:text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card relative w-full max-w-[35rem] overflow-hidden p-6 sm:p-7">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-accent-violet/12 blur-[110px]" />
            <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-accent-blue/10 blur-[110px]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-5">
                <div>
                  <p className="eyebrow">Identity Lens</p>
                  <h2 className="mt-2 max-w-[20ch] text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                    Behavior reveals trajectory.
                  </h2>
                </div>
                <span className="shrink-0 rounded-full border border-[#a9e7df]/20 bg-[#7dd3c8]/10 px-3 py-1 text-xs text-[#7dd3c8]">
                  Live signal
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {guestFlow.map((item, index) => (
                  <div key={item.title} className="group flex items-start gap-3 rounded-3xl border border-white/0 bg-white/[0.02] p-4 hover:border-white/8 hover:bg-white/[0.04]">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border-subtle bg-bg-base/80 text-accent-gold">
                      <item.icon size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-base text-text-primary sm:text-base">{item.title}</h3>
                        <span className="text-xs tracking-luxe text-text-dim">0{index + 1}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-text-secondary">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-[#a9e7df]/15 bg-[#7dd3c8]/8 p-4 sm:p-5">
                <p className="text-sm leading-6 text-text-secondary">
                  Most tools optimize output. TRACER optimizes honesty by comparing intention to repeated evidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="system-flow" className="section-shell pt-12">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">Why It Feels Different</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">Built to feel precise, not loud.</h2>
          <p className="mt-5 text-base leading-7 text-text-secondary">
            The value proposition is stronger when the interface reflects restraint, evidence, and focus instead of
            generic productivity language.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {guestFeatures.map((item) => (
            <div key={item.title} className="panel-card p-7 hover:-translate-y-1 hover:shadow-glow">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-subtle bg-bg-base text-accent-gold">
                <item.icon size={18} />
              </div>
              <h3 className="mt-6 text-[1.18rem] font-semibold leading-tight">{item.title}</h3>
              <p className="mt-4 text-sm leading-6 text-text-secondary">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="panel-card overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-border-subtle p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <p className="eyebrow">Guided Preview</p>
              <h2 className="mt-4 text-2xl leading-tight sm:text-3xl md:text-4xl">
                Explore the product surfaces before you commit.
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-text-secondary">
                Visitors can now preview the structure of Logs and Insights, while real data entry and AI guidance stay
                protected behind authentication.
              </p>
            </div>

            <div className="grid gap-0 md:grid-cols-2">
              {guestPreviewCards.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`group p-8 text-left sm:p-10 ${
                    index === 0 ? "border-b border-border-subtle md:border-b-0 md:border-r" : ""
                  }`}
                >
                  <p className="text-sm uppercase tracking-luxe text-accent-gold">0{index + 1}</p>
                  <h3 className="mt-5 text-[1.18rem] text-text-primary">{item.title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-text-secondary">{item.desc}</p>
                  <p className="mt-6 inline-flex items-center gap-2 text-sm text-accent-gold">
                    Open preview
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
