import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const screens = [
  {
    href: "/sign-in",
    label: "Sign In",
    desc: "Email + password with social options. Light/dark adaptive.",
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    desc: "Sidebar + topbar + 4 metric cards + chart. The kit's headline screen.",
  },
  {
    href: "/users",
    label: "Users Table",
    desc: "Data-dense table — filter chips, row actions, pagination.",
  },
  {
    href: "/settings",
    label: "Settings",
    desc: "Account form using kit input + switch + section patterns.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header style={{ borderBottom: "1px solid rgb(var(--border))" }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              aria-hidden
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                background: "rgb(var(--foreground))",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 4,
                  borderRadius: 3,
                  background: "rgb(var(--background))",
                }}
              />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600 }}>One Design System</span>
            <span style={{ fontSize: 12, color: "rgb(var(--fg-faint))" }}>3.4 · Demo</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://www.spline.one/one"
              target="_blank"
              rel="noopener noreferrer"
              className="kit-btn kit-btn-ghost"
              style={{ fontSize: 12 }}
            >
              Source ↗
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 w-full">
        <div className="max-w-2xl mb-12">
          <h1
            style={{
              fontSize: 36,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Reference implementation
          </h1>
          <p
            style={{
              marginTop: 12,
              fontSize: 15,
              color: "rgb(var(--fg-muted))",
              lineHeight: 1.6,
            }}
          >
            Four screen mockups from the One Design System Figma kit, rebuilt in Next.js + Tailwind. Inter typeface, 4pt grid, light/dark via CSS Variables. Click any tile to view.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {screens.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="kit-card group"
              style={{ padding: 20, display: "block" }}
            >
              <div className="flex items-start justify-between" style={{ marginBottom: 6 }}>
                <h3 style={{ fontSize: 15, fontWeight: 500 }}>{s.label}</h3>
                <span aria-hidden style={{ color: "rgb(var(--fg-faint))", fontSize: 14 }}>
                  →
                </span>
              </div>
              <p style={{ fontSize: 13, color: "rgb(var(--fg-muted))", lineHeight: 1.55 }}>{s.desc}</p>
            </Link>
          ))}
        </div>

        <div
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: "1px solid rgb(var(--border))",
            fontSize: 12,
            color: "rgb(var(--fg-subtle))",
          }}
        >
          <p>
            Built from the 58 screen mockups scraped at{" "}
            <code
              style={{
                color: "rgb(var(--fg-muted))",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                padding: "1px 5px",
                background: "rgb(var(--surface))",
                borderRadius: 4,
                border: "1px solid rgb(var(--border))",
              }}
            >
              ~/My Apps/ui-libraries/one-design-system-3.4/
            </code>
            . Components hand-written; aesthetic faithful to the source.
          </p>
        </div>
      </main>
    </div>
  );
}
