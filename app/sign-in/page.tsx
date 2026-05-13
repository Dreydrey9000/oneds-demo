import Link from "next/link";
import { ThemeToggle } from "../theme-toggle";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header style={{ borderBottom: "1px solid rgb(var(--border))" }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="kit-btn kit-btn-ghost" style={{ fontSize: 12 }}>
            ← All screens
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div style={{ width: "100%", maxWidth: 400 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div
              aria-hidden
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "rgb(var(--foreground))",
                margin: "0 auto 20px",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 8,
                  borderRadius: 5,
                  background: "rgb(var(--background))",
                }}
              />
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em" }}>Welcome back</h1>
            <p style={{ fontSize: 14, color: "rgb(var(--fg-muted))", marginTop: 8 }}>
              Sign in to your One workspace
            </p>
          </div>

          <form style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Field label="Email">
              <input type="email" className="kit-input" placeholder="you@company.com" style={{ width: "100%" }} />
            </Field>

            <Field
              label="Password"
              hint={
                <a href="#" style={{ fontSize: 12, color: "rgb(var(--accent))" }}>
                  Forgot?
                </a>
              }
            >
              <input type="password" className="kit-input" placeholder="••••••••" style={{ width: "100%" }} />
            </Field>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "rgb(var(--fg-muted))",
                cursor: "pointer",
                userSelect: "none",
                marginTop: 4,
              }}
            >
              <input type="checkbox" style={{ accentColor: "rgb(var(--accent))" }} />
              Keep me signed in for 30 days
            </label>

            <button type="submit" className="kit-btn kit-btn-primary" style={{ marginTop: 8, padding: "10px 14px" }}>
              Sign in
            </button>
          </form>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              margin: "24px 0",
              fontSize: 11,
              color: "rgb(var(--fg-faint))",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            <span style={{ flex: 1, height: 1, background: "rgb(var(--border))" }} />
            or continue with
            <span style={{ flex: 1, height: 1, background: "rgb(var(--border))" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <button className="kit-btn kit-btn-secondary" style={{ padding: "10px 14px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.06 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.65c-.24 1.31-.99 2.42-2.11 3.16v2.63h3.41c2-1.84 3.15-4.55 3.15-7.8z"/><path d="M12 22c2.85 0 5.24-.95 6.99-2.55l-3.41-2.63c-.95.64-2.16 1.01-3.58 1.01-2.75 0-5.08-1.86-5.91-4.36H2.55v2.73C4.29 19.61 7.91 22 12 22z"/><path d="M6.09 13.47A6.04 6.04 0 0 1 5.78 12c0-.5.09-.99.22-1.46V7.81H2.55A9.99 9.99 0 0 0 2 12c0 1.6.38 3.12 1.05 4.46l3.04-2.73z"/><path d="M12 5.62c1.55 0 2.94.53 4.04 1.58l3.03-3.03C17.24 2.55 14.85 1.5 12 1.5 7.91 1.5 4.29 3.89 2.55 7.81l3.04 2.73C6.42 8.04 8.75 5.62 12 5.62z"/></svg>
              Google
            </button>
            <button className="kit-btn kit-btn-secondary" style={{ padding: "10px 14px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              GitHub
            </button>
          </div>

          <p
            style={{
              fontSize: 13,
              color: "rgb(var(--fg-muted))",
              textAlign: "center",
              marginTop: 24,
            }}
          >
            Don&apos;t have an account?{" "}
            <a href="#" style={{ color: "rgb(var(--foreground))", fontWeight: 500 }}>
              Create one
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 6,
        }}
      >
        <label style={{ fontSize: 13, fontWeight: 500, color: "rgb(var(--foreground))" }}>{label}</label>
        {hint}
      </div>
      {children}
    </div>
  );
}
