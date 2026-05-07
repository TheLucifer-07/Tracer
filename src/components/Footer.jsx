
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="relative mt-20 border-t border-border-subtle bg-gradient-to-b from-transparent to-bg-elevated/70">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-accent-gold/5 to-accent-violet/5 blur-[120px]" />
      <div className="content-shell relative py-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.9fr]">
          <div className="glass-card p-6 sm:p-7">
            <p className="text-sm uppercase tracking-brand text-text-primary">TRACER</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-text-muted">
              You don’t become who you intend to be.
              <br />
              You become what your behavior proves.
            </p>
            <p className="mt-5 text-xs uppercase tracking-luxe text-text-dim">Built for behavioral truth.</p>
          </div>

          <div className="glass-card p-6 sm:p-7">
            <h4 className="text-sm uppercase tracking-luxe text-text-secondary">Navigation</h4>
            <div className="mt-4 flex flex-col gap-2 text-sm text-text-muted">
              {[
                ["Home", "/"],
                ["Logs", "/logs"],
                ["Insights", "/insights"],
              ].map(([label, path]) => (
                <button
                  key={path}
                  type="button"
                  onClick={() => navigate(path)}
                  className="w-fit text-left hover:text-text-primary"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 sm:p-7">
            <h4 className="text-sm uppercase tracking-luxe text-text-secondary">Start</h4>
            <p className="mt-4 max-w-xs text-sm leading-6 text-text-muted">
              Start tracking your behavior and see who you are actually becoming.
            </p>

            <button className="btn-primary mt-6" onClick={() => navigate("/signup")}>
              Start Tracking
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-dim md:flex-row">
          <p>© {new Date().getFullYear()} TRACER. All rights reserved.</p>
          <p>Built for behavioral truth.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
