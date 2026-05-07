import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Mail, Lock, Eye, EyeOff, ShieldCheck, Sparkles, ScanSearch } from "lucide-react";
import { apiRequest, setAuth } from "../utils/api";
import { useToast } from "../components/ToastContext";

const initialFormState = {
  email: "",
  password: "",
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState(initialFormState);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addToast } = useToast();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      email: form.email.trim().toLowerCase(),
      password: form.password,
    };

    if (!payload.email || !payload.password) {
      setError("Email and password are required.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setAuth(response.data);
      setForm(initialFormState);
      window.dispatchEvent(new Event("tracer-auth-changed"));
      addToast("Login successful", "success");
      navigate(location.state?.from || "/");
    } catch (submitError) {
      setError(submitError.message);
      addToast(submitError.message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="absolute left-[-8rem] top-[5rem] h-[24rem] w-[24rem] rounded-full bg-accent-violet/8 blur-[150px]" />
      <div className="absolute bottom-[-7rem] right-[-7rem] h-[24rem] w-[24rem] rounded-full bg-accent-gold/8 blur-[155px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.025),transparent_36%)]" />

      <div className="content-shell relative py-8 md:py-12">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)] xl:items-start">
          <div className="max-w-2xl pt-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle/80 bg-white/[0.03] px-3 py-2 text-[11px] uppercase tracking-luxe text-text-secondary">
              <Sparkles size={12} className="text-accent-gold" />
              Member Access
            </div>
            <h1 className="mt-6 max-w-[12ch] text-4xl font-semibold leading-[1.02] tracking-tight text-text-primary sm:text-5xl xl:text-[4.2rem]">
              Sign back in and keep your momentum intact.
            </h1>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-8 text-text-secondary">
              Tracer should feel calm and clear the moment you arrive. Jump back into your logs, review what matters,
              and continue without friction.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Private", value: "Secure access" },
                { label: "Focused", value: "Less noise" },
                { label: "Fast", value: "Back to work" },
              ].map((item) => (
                <div key={item.label} className="rounded-[24px] border border-border-subtle/70 bg-white/[0.03] px-4 py-4">
                  <p className="text-[11px] uppercase tracking-luxe text-text-dim">{item.label}</p>
                  <p className="mt-2 text-sm font-medium text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Secure continuity",
                  desc: "Re-enter the system without losing the thread of your recorded behavior.",
                },
                {
                  icon: ScanSearch,
                  title: "Sharper review",
                  desc: "Move back into logs and insights with less noise and stronger focus.",
                },
              ].map((item) => (
                <div key={item.title} className="glass-card bg-white/[0.02] p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border-subtle/80 bg-bg-base/70 text-accent-gold">
                    <item.icon size={18} />
                  </div>
                  <h2 className="mt-5 text-base font-medium text-text-primary">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card mx-auto w-full max-w-[480px] overflow-hidden border-white/5 bg-[linear-gradient(180deg,rgba(30,36,53,0.96),rgba(17,24,38,0.98))] p-7 sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,211,200,0.08),transparent_24%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="relative text-left">
              <p className="eyebrow">Welcome Back</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-[2rem]">
                Sign in to Tracer
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-text-secondary">
                Your workspace is ready. Pick up where you left off.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {error ? (
                <div className="rounded-3xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              ) : null}

              <div>
                <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">
                  Email Address
                </label>
                <div className="input-shell rounded-[20px] bg-[#0a0f1a]">
                  <Mail size={18} className="text-text-dim" />
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">
                  Password
                </label>
                <div className="input-shell rounded-[20px] bg-[#0a0f1a]">
                  <Lock size={18} className="text-text-dim" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="w-full bg-transparent text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-text-dim hover:text-text-primary"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="rounded-[22px] border border-border-subtle/70 bg-white/[0.035] px-4 py-4 text-sm text-text-muted">
                <p className="leading-6">
                  Use the account you created during signup. Once inside, your logs and insights are exactly where you
                  left them.
                </p>
              </div>

              <button type="submit" className="btn-primary mt-2 w-full rounded-[20px] py-3.5 text-base" disabled={isSubmitting}>
                {isSubmitting ? "Signing In..." : "Sign In"}
                {!isSubmitting ? <ArrowRight size={16} /> : null}
              </button>
            </form>

            <div className="my-7 flex items-center gap-4 text-[11px] uppercase tracking-luxe text-text-dim">
              <div className="h-px flex-1 bg-border-subtle" />
              New to Tracer
              <div className="h-px flex-1 bg-border-subtle" />
            </div>

            <div className="rounded-[22px] border border-border-subtle/70 bg-white/[0.02] p-2.5">
              <button onClick={() => navigate("/signup")} className="btn-secondary w-full rounded-[18px] py-3.5">
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
