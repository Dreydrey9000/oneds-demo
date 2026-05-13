import { AppShell } from "../components/app-shell";

type User = {
  name: string;
  email: string;
  role: "Admin" | "Member" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  lastActive: string;
};

const users: User[] = [
  { name: "Sarah Chen", email: "sarah.chen@one.app", role: "Admin", status: "Active", lastActive: "Just now" },
  { name: "Marcus Reid", email: "marcus@one.app", role: "Admin", status: "Active", lastActive: "2m ago" },
  { name: "Priya Patel", email: "priya.p@one.app", role: "Member", status: "Active", lastActive: "14m ago" },
  { name: "Jordan Lee", email: "jordan@external.com", role: "Member", status: "Active", lastActive: "1h ago" },
  { name: "Yuki Tanaka", email: "yuki@one.app", role: "Member", status: "Active", lastActive: "3h ago" },
  { name: "David Okonkwo", email: "david.o@one.app", role: "Member", status: "Active", lastActive: "1d ago" },
  { name: "Elena Volkov", email: "elena@external.com", role: "Viewer", status: "Invited", lastActive: "—" },
  { name: "Hiroshi Sato", email: "hiroshi@one.app", role: "Viewer", status: "Active", lastActive: "2d ago" },
  { name: "Amara Diallo", email: "amara@one.app", role: "Member", status: "Active", lastActive: "3d ago" },
  { name: "Felix Bauer", email: "felix.b@one.app", role: "Member", status: "Suspended", lastActive: "5d ago" },
  { name: "Lin Wei", email: "lin.wei@one.app", role: "Member", status: "Active", lastActive: "1w ago" },
  { name: "Camila Reyes", email: "camila@external.com", role: "Viewer", status: "Invited", lastActive: "—" },
];

const filters = [
  { label: "All", count: users.length, active: true },
  { label: "Active", count: users.filter((u) => u.status === "Active").length, active: false },
  { label: "Invited", count: users.filter((u) => u.status === "Invited").length, active: false },
  { label: "Suspended", count: users.filter((u) => u.status === "Suspended").length, active: false },
];

export default function UsersPage() {
  return (
    <AppShell title="Users">
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 13, color: "rgb(var(--fg-muted))" }}>
            Manage everyone with access to your workspace.
          </p>
          <button className="kit-btn kit-btn-primary" style={{ padding: "8px 14px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Invite user
          </button>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          {filters.map((f) => (
            <button
              key={f.label}
              className={f.active ? "kit-btn kit-btn-secondary" : "kit-btn kit-btn-ghost"}
              style={{
                fontSize: 12,
                padding: "5px 10px",
                background: f.active ? "rgb(var(--surface-2))" : "transparent",
              }}
            >
              {f.label}
              <span
                style={{
                  marginLeft: 6,
                  padding: "0 6px",
                  borderRadius: 999,
                  background: f.active ? "rgb(var(--background))" : "rgb(var(--surface))",
                  border: "1px solid rgb(var(--border))",
                  fontSize: 11,
                  color: "rgb(var(--fg-muted))",
                }}
              >
                {f.count}
              </span>
            </button>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "rgb(var(--fg-faint))" }}>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              placeholder="Search users…"
              className="kit-input"
              style={{ paddingLeft: 32, width: 220, fontSize: 13 }}
            />
          </div>
        </div>

        {/* Table */}
        <div className="kit-card" style={{ overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "rgb(var(--surface))", borderBottom: "1px solid rgb(var(--border))" }}>
                <Th>Name</Th>
                <Th>Role</Th>
                <Th>Status</Th>
                <Th>Last active</Th>
                <Th align="right">&nbsp;</Th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr
                  key={u.email}
                  style={{
                    borderBottom: i === users.length - 1 ? "none" : "1px solid rgb(var(--border))",
                  }}
                >
                  <Td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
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
                        }}
                      >
                        {u.name.split(" ").map((p) => p[0]).join("")}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, color: "rgb(var(--foreground))" }}>{u.name}</div>
                        <div style={{ fontSize: 12, color: "rgb(var(--fg-muted))" }}>{u.email}</div>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <span style={{ color: "rgb(var(--fg-muted))" }}>{u.role}</span>
                  </Td>
                  <Td>
                    <StatusBadge status={u.status} />
                  </Td>
                  <Td>
                    <span style={{ color: "rgb(var(--fg-muted))", fontFamily: "var(--font-mono)", fontSize: 12 }}>{u.lastActive}</span>
                  </Td>
                  <Td align="right">
                    <button className="kit-btn kit-btn-ghost" style={{ width: 28, height: 28, padding: 0 }} aria-label="Row actions">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="5" r="1.5" />
                        <circle cx="12" cy="12" r="1.5" />
                        <circle cx="12" cy="19" r="1.5" />
                      </svg>
                    </button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 16px",
              borderTop: "1px solid rgb(var(--border))",
              background: "rgb(var(--surface))",
              fontSize: 12,
              color: "rgb(var(--fg-muted))",
            }}
          >
            <span>Showing 1–12 of 47 users</span>
            <div style={{ display: "flex", gap: 4 }}>
              <button className="kit-btn kit-btn-ghost" style={{ fontSize: 12, padding: "4px 10px" }}>
                ←
              </button>
              <button className="kit-btn kit-btn-secondary" style={{ fontSize: 12, padding: "4px 10px" }}>
                1
              </button>
              <button className="kit-btn kit-btn-ghost" style={{ fontSize: 12, padding: "4px 10px" }}>
                2
              </button>
              <button className="kit-btn kit-btn-ghost" style={{ fontSize: 12, padding: "4px 10px" }}>
                3
              </button>
              <button className="kit-btn kit-btn-ghost" style={{ fontSize: 12, padding: "4px 10px" }}>
                4
              </button>
              <button className="kit-btn kit-btn-ghost" style={{ fontSize: 12, padding: "4px 10px" }}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Th({ children, align = "left" }: { children: React.ReactNode; align?: "left" | "right" }) {
  return (
    <th
      style={{
        padding: "10px 16px",
        textAlign: align,
        fontSize: 11,
        fontWeight: 500,
        color: "rgb(var(--fg-muted))",
        textTransform: "uppercase",
        letterSpacing: "0.04em",
      }}
    >
      {children}
    </th>
  );
}

function Td({ children, align = "left" }: { children: React.ReactNode; align?: "left" | "right" }) {
  return (
    <td style={{ padding: "12px 16px", textAlign: align, verticalAlign: "middle" }}>{children}</td>
  );
}

function StatusBadge({ status }: { status: User["status"] }) {
  const map = {
    Active: { fg: "rgb(var(--success))", bg: "rgb(var(--success) / 0.1)", border: "rgb(var(--success) / 0.3)" },
    Invited: { fg: "rgb(var(--accent))", bg: "rgb(var(--accent-bg))", border: "rgb(var(--accent) / 0.3)" },
    Suspended: { fg: "rgb(var(--fg-muted))", bg: "rgb(var(--surface))", border: "rgb(var(--border))" },
  };
  const s = map[status];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "2px 8px",
        borderRadius: 999,
        background: s.bg,
        border: `1px solid ${s.border}`,
        color: s.fg,
        fontSize: 11,
        fontWeight: 500,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.fg }} />
      {status}
    </span>
  );
}
