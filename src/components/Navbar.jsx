import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import { clearAuth, getAuth } from "../utils/api";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Logs", path: "/logs" },
  { label: "Insights", path: "/insights" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const desktopMenuRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [auth, setAuthState] = useState(getAuth());

  const userName = auth?.user?.name || "User";
  const userEmail = auth?.user?.email || "";

  const initials = useMemo(() => {
    return userName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
  }, [userName]);

  useEffect(() => {
    const syncAuth = () => setAuthState(getAuth());

    window.addEventListener("storage", syncAuth);
    window.addEventListener("tracer-auth-changed", syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("tracer-auth-changed", syncAuth);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (desktopMenuRef.current && !desktopMenuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    clearAuth();
    window.dispatchEvent(new Event("tracer-auth-changed"));
    setProfileOpen(false);
    setMobileOpen(false);
    navigate("/login");
  };

  const handleNavigate = (path) => {
    setMobileOpen(false);
    setProfileOpen(false);
    navigate(path);
  };

  const renderNavLink = (item, mobile = false) => (
    <NavLink
      key={item.label}
      to={item.path}
      onClick={() => {
        setMobileOpen(false);
        setProfileOpen(false);
      }}
      className={({ isActive }) =>
        [
          "group relative overflow-hidden transition-all duration-300 ease-premium",
          mobile
            ? "flex items-center justify-between rounded-[22px] px-4 py-3.5 text-base"
            : "rounded-full px-4 py-2.5 text-sm",
          isActive
            ? "bg-white/[0.09] text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            : "text-text-secondary hover:bg-white/[0.04] hover:text-text-primary",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          <span className="relative z-[1]">{item.label}</span>
          {mobile ? (
            <ArrowRight
              size={16}
              className={`relative z-[1] transition-transform duration-300 ${
                isActive ? "translate-x-0 text-accent-gold" : "translate-x-0 group-hover:translate-x-1"
              }`}
            />
          ) : null}
        </>
      )}
    </NavLink>
  );

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 md:px-5 md:pt-4">
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="relative overflow-hidden rounded-[30px] border border-white/6 bg-[rgba(8,12,20,0.86)] shadow-soft backdrop-blur-2xl">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(125,211,200,0.08),transparent_24%,transparent_76%,rgba(115,135,255,0.08)),radial-gradient(circle_at_top_right,rgba(115,135,255,0.08),transparent_26%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="content-shell relative flex min-h-[74px] items-center justify-between gap-4 px-4 sm:px-5 md:px-7">
              <button
                type="button"
                onClick={() => handleNavigate("/")}
                className="group flex min-w-0 items-center rounded-full py-2 text-left"
                aria-label="Go to home"
              >
                <div className="min-w-0">
                  <p className="truncate text-[1rem] font-semibold tracking-[0.28em] text-text-primary sm:text-[1.08rem]">
                    TRACER
                  </p>
                  <p className="mt-1 truncate text-[0.68rem] uppercase tracking-luxe text-text-dim">
                    Behavior tracking
                  </p>
                </div>
              </button>

              <div className="hidden flex-1 items-center justify-center lg:flex">
                <nav className="flex items-center gap-1 rounded-full border border-white/6 bg-white/[0.025] p-1.5">
                  {navItems.map((item) => renderNavLink(item))}
                </nav>
              </div>

              <div className="flex items-center gap-2">
                {auth?.user ? (
                  <>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="hidden items-center gap-2 rounded-full border border-border-subtle/90 bg-white/[0.03] px-4 py-2.5 text-sm text-text-secondary hover:border-accent-gold/30 hover:bg-white/[0.05] hover:text-text-primary lg:inline-flex"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>

                    <div className="relative hidden md:block" ref={desktopMenuRef}>
                      <button
                        type="button"
                        onClick={() => setProfileOpen((prev) => !prev)}
                        className="group flex max-w-[220px] items-center gap-3 rounded-full border border-border-subtle/90 bg-white/[0.03] py-1.5 pl-2 pr-3 hover:border-accent-gold/25 hover:bg-white/[0.05]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-gold text-xs font-semibold text-slate-950 shadow-[0_10px_24px_rgba(125,211,200,0.22)]">
                          {initials || "U"}
                        </span>
                        <div className="min-w-0 text-left">
                          <p className="truncate text-sm text-text-primary">{userName}</p>
                          <p className="truncate text-xs text-text-dim">Account</p>
                        </div>
                        <ChevronDown
                          size={16}
                          className={`shrink-0 text-text-secondary transition-transform duration-300 ${
                            profileOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {profileOpen ? (
                        <div className="absolute right-0 top-[4.4rem] w-[295px] overflow-hidden rounded-[28px] border border-border-subtle bg-bg-panel shadow-soft">
                          <div className="border-b border-border-subtle/80 bg-white/[0.02] p-4">
                            <div className="flex items-center gap-3">
                              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-gold text-sm font-semibold text-slate-950">
                                {initials || "U"}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm text-text-primary">{userName}</p>
                                <p className="truncate text-xs text-text-secondary">{userEmail}</p>
                              </div>
                            </div>
                          </div>

                          <div className="p-2">
                            <div className="mb-2 rounded-2xl border border-border-subtle/80 bg-bg-elevated/70 px-4 py-3">
                              <div className="flex items-center gap-2 text-xs uppercase tracking-luxe text-accent-gold">
                                <Sparkles size={12} />
                                Active Session
                              </div>
                              <p className="mt-2 text-sm leading-6 text-text-secondary">
                                Move between logs and insights without losing your place.
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={handleLogout}
                              className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm text-text-secondary hover:bg-white/[0.04] hover:text-text-primary"
                            >
                              <LogOut size={16} />
                              Logout
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </>
                ) : (
                  <div className="hidden items-center gap-2 md:flex">
                    <button
                      type="button"
                      onClick={() => handleNavigate("/login")}
                      className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-4 py-2.5 text-sm text-text-secondary hover:border-accent-gold/30 hover:bg-white/[0.03] hover:text-text-primary"
                    >
                      <LogIn size={16} />
                      Login
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavigate("/signup")}
                      className="inline-flex items-center gap-2 rounded-full bg-accent-gold px-4 py-2.5 text-sm font-medium text-slate-950 shadow-[0_16px_40px_rgba(125,211,200,0.2)] hover:-translate-y-0.5 hover:shadow-glow"
                    >
                      <UserPlus size={16} />
                      Sign Up
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border-subtle bg-white/[0.03] text-text-secondary hover:border-accent-gold/30 hover:bg-white/[0.05] hover:text-text-primary lg:hidden"
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                >
                  {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-[#02050c]/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`fixed inset-x-3 top-[90px] z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`overflow-hidden rounded-[30px] border border-border-subtle/90 bg-bg-overlay/95 shadow-soft backdrop-blur-2xl transition-all duration-300 ${
            mobileOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          <div className="border-b border-border-subtle/70 px-5 py-4">
            <p className="text-[0.72rem] uppercase tracking-luxe text-text-dim">Navigation</p>
            <p className="mt-1 text-lg text-text-primary">Move through Tracer smoothly</p>
          </div>

          <div className="p-5">
            {auth?.user ? (
              <div className="rounded-[24px] border border-border-subtle/80 bg-white/[0.025] p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-gold text-sm font-semibold text-slate-950">
                    {initials || "U"}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm text-text-primary">{userName}</p>
                    <p className="truncate text-xs text-text-secondary">{userEmail}</p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="mt-4 grid gap-2">{navItems.map((item) => renderNavLink(item, true))}</div>

            <div className="mt-4 border-t border-border-subtle/80 pt-4">
              {!auth?.user ? (
                <div className="grid gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavigate("/login")}
                    className="inline-flex items-center gap-3 rounded-[22px] border border-border-subtle px-4 py-3 text-left text-sm text-text-secondary hover:border-accent-gold/25 hover:bg-white/[0.03] hover:text-text-primary"
                  >
                    <LogIn size={16} />
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate("/signup")}
                    className="inline-flex items-center gap-3 rounded-[22px] bg-accent-gold px-4 py-3 text-left text-sm font-medium text-slate-950"
                  >
                    <UserPlus size={16} />
                    Sign Up
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-[22px] border border-border-subtle/80 bg-white/[0.025] px-4 py-3 text-left text-sm text-text-primary hover:border-accent-gold/25 hover:bg-white/[0.04]"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
