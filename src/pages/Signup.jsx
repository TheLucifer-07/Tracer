import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Mail, Lock, User, Eye, EyeOff, Sparkles, ShieldCheck, Orbit } from "lucide-react";
import { apiRequest, setAuth } from "../utils/api";
import { useToast } from "../components/ToastContext";

const initialFormState = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  agree: false,
};

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState(initialFormState);

  const { addToast } = useToast();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.agree) {
      setError("You must agree to the terms to continue.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    const payload = {
      name: form.name.trim().replace(/\s+/g, " "),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      confirmPassword: form.confirmPassword,
    };

    if (!payload.name || !payload.email) {
      setError("Name, email, and password are required.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await apiRequest("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setAuth(response.data);
      setForm(initialFormState);
      window.dispatchEvent(new Event("tracer-auth-changed"));
      addToast("Account created successfully", "success");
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
      <div className="absolute left-[-8rem] top-[9rem] h-[24rem] w-[24rem] rounded-full bg-accent-blue/8 blur-[150px]" />
      <div className="absolute bottom-[-8rem] right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-accent-violet/8 blur-[155px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.025),transparent_36%)]" />

      <div className="content-shell relative py-8 md:py-12">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(460px,0.98fr)] xl:items-start">
          <div className="order-2 max-w-2xl pt-4 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle/80 bg-white/[0.03] px-3 py-2 text-[11px] uppercase tracking-luxe text-text-secondary">
              <Sparkles size={12} className="text-accent-gold" />
              New Account
            </div>
            <h1 className="mt-6 max-w-[11ch] text-4xl font-semibold leading-[1.02] tracking-tight text-text-primary sm:text-5xl xl:text-[4.1rem]">
              Create your space and start tracking clearly.
            </h1>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-8 text-text-secondary">
              Tracer is built to help you notice patterns, reduce noise, and stay honest with what your actions are
              showing over time.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Simple", value: "Fast setup" },
                { label: "Useful", value: "Track real behavior" },
                { label: "Personal", value: "Your own history" },
              ].map((item) => (
                <div key={item.label} className="rounded-[24px] border border-border-subtle/70 bg-white/[0.03] px-4 py-4">
                  <p className="text-[11px] uppercase tracking-luxe text-text-dim">{item.label}</p>
                  <p className="mt-2 text-sm font-medium text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Stable entry point",
                  desc: "Create one account and keep every future log, resolution, and insight tied to the same history.",
                },
                {
                  icon: Orbit,
                  title: "Behavior-first system",
                  desc: "The product is designed to observe repetition, not reward performative planning.",
                },
              ].map((item) => (
                <div key={item.title} className="glass-card flex items-start gap-4 bg-white/[0.02] p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border-subtle/80 bg-bg-base/70 text-accent-gold">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-base font-medium text-text-primary">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card order-1 mx-auto w-full max-w-[520px] overflow-hidden border-white/5 bg-[linear-gradient(180deg,rgba(30,36,53,0.96),rgba(17,24,38,0.98))] p-7 sm:p-8 lg:order-2">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(115,135,255,0.09),transparent_28%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="relative text-left">
              <p className="eyebrow">Create Account</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-[2rem]">
                Join Tracer
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-text-secondary">
                Set up your account and begin with a cleaner, calmer workspace.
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
                  Full Name
                </label>
                <div className="input-shell rounded-[20px] bg-[#0a0f1a]">
                  <User size={18} className="text-text-dim" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Chandu Animiredy"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={60}
                    required
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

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

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">
                    Password
                  </label>
                  <div className="input-shell rounded-[20px] bg-[#0a0f1a]">
                    <Lock size={18} className="text-text-dim" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create password"
                      value={form.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={6}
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

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-luxe text-text-muted">
                    Confirm
                  </label>
                  <div className="input-shell rounded-[20px] bg-[#0a0f1a]">
                    <Lock size={18} className="text-text-dim" />
                    <input
                      type={showConfirm ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={6}
                      required
                      className="w-full bg-transparent text-sm outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="text-text-dim hover:text-text-primary"
                      aria-label={showConfirm ? "Hide password" : "Show password"}
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <label className="flex items-start gap-3 rounded-[22px] border border-border-subtle/80 bg-white/[0.035] p-4 text-sm leading-6 text-text-secondary">
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                  className="mt-1 accent-accent-gold"
                />
                <span>
                  I agree to the <span className="text-accent-gold">Terms of Service</span> and{" "}
                  <span className="text-accent-gold">Privacy Policy</span>.
                </span>
              </label>

              <button type="submit" className="btn-primary mt-2 w-full rounded-[20px] py-3.5 text-base" disabled={isSubmitting}>
                {isSubmitting ? "Creating Account..." : "Sign Up"}
                {!isSubmitting ? <ArrowRight size={16} /> : null}
              </button>
            </form>

            <div className="mt-7 rounded-[22px] border border-border-subtle/70 bg-white/[0.02] px-5 py-4 text-center text-sm text-text-muted">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-accent-gold hover:text-text-primary"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
