import { AppShell } from "../components/app-shell";

const metrics = [
  { label: "Monthly active users", value: "12,847", delta: "+8.2%", trend: "up" as const },
  { label: "New signups", value: "284", delta: "+12.4%", trend: "up" as const },
  { label: "Conversion rate", value: "4.7%", delta: "-0.3%", trend: "down" as const },
  { label: "Avg. session", value: "6m 12s", delta: "+1.1%", trend: "up" as const },
];

const recent = [
  { name: "Sarah Chen", action: "upgraded to Pro", time: "2m ago", avatar: "SC" },
  { name: "Marcus Reid", action: "created an organization", time: "14m ago", avatar: "MR" },
  { name: "Priya Patel", action: "invited 3 teammates", time: "1h ago", avatar: "PP" },
  { name: "Jordan Lee", action: "completed onboarding", time: "2h ago", avatar: "JL" },
  { name: "Yuki Tanaka", action: "exported report.csv", time: "3h ago", avatar: "YT" },
];

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <p style={{ fontSize: 13, color: "rgb(var(--fg-muted))", marginBottom: 4 }}>
            Welcome back. Here&apos;s what&apos;s happening in your workspace today.
          </p>
        </div>

        {/* Metric cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
          {metrics.map((m) => (
            <div key={m.label} className="kit-card" style={{ padding: 16 }}>
              <div style={{ fontSize: 12, color: "rgb(var(--fg-muted))", marginBottom: 6 }}>{m.label}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em" }}>{m.value}</div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: m.trend === "up" ? "rgb(var(--success))" : "rgb(var(--danger))",
                  }}
                >
                  {m.delta}
                </div>
              </div>
              <Sparkline trend={m.trend} />
            </div>
          ))}
        </div>

        {/* Chart + recent activity */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
          <div className="kit-card" style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: 14, fontWeight: 600 }}>Active users</h3>
                <p style={{ fontSize: 12, color: "rgb(var(--fg-muted))", marginTop: 2 }}>Last 30 days</p>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                {["7d", "30d", "90d"].map((p, i) => (
                  <button
                    key={p}
                    className={i === 1 ? "kit-btn kit-btn-secondary" : "kit-btn kit-btn-ghost"}
                    style={{ fontSize: 12, padding: "4px 10px" }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <AreaChart />
          </div>

          <div className="kit-card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Recent activity</h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: 12, margin: 0, padding: 0, listStyle: "none" }}>
              {recent.map((r) => (
                <li key={r.name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "rgb(var(--surface-2))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      fontWeight: 600,
                      color: "rgb(var(--fg-muted))",
                      flexShrink: 0,
                    }}
                  >
                    {r.avatar}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, color: "rgb(var(--foreground))" }}>
                      <span style={{ fontWeight: 500 }}>{r.name}</span>{" "}
                      <span style={{ color: "rgb(var(--fg-muted))" }}>{r.action}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "rgb(var(--fg-subtle))", marginTop: 1 }}>{r.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Sparkline({ trend }: { trend: "up" | "down" }) {
  const points = trend === "up"
    ? "0,28 20,22 40,24 60,16 80,18 100,8"
    : "0,8 20,14 40,12 60,18 80,16 100,24";
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" style={{ width: "100%", height: 32, marginTop: 10 }}>
      <polyline
        points={points}
        fill="none"
        stroke={trend === "up" ? "rgb(var(--success))" : "rgb(var(--danger))"}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function AreaChart() {
  const points = [
    [0, 60], [25, 50], [50, 55], [75, 40], [100, 45], [125, 35], [150, 38],
    [175, 28], [200, 32], [225, 22], [250, 28], [275, 18], [300, 22], [325, 12], [350, 18], [380, 10],
  ];
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  const areaPath = `${path} L 380 100 L 0 100 Z`;
  return (
    <div style={{ width: "100%", height: 200 }}>
      <svg viewBox="0 0 380 100" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.18" />
            <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* grid lines */}
        {[20, 40, 60, 80].map((y) => (
          <line key={y} x1="0" y1={y} x2="380" y2={y} stroke="rgb(var(--border))" strokeWidth="1" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={areaPath} fill="url(#grad)" />
        <path d={path} fill="none" stroke="rgb(var(--accent))" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
