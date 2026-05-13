import { AppShell } from "../components/app-shell";

export default function SettingsPage() {
  return (
    <AppShell title="Settings">
      <div style={{ maxWidth: 720, display: "flex", flexDirection: "column", gap: 24 }}>
        <Section
          title="Profile"
          desc="How your account appears across One workspaces."
        >
          <Field label="Display name">
            <input type="text" defaultValue="Drey Thomas" className="kit-input" style={{ width: "100%" }} />
          </Field>
          <Field label="Email">
            <input type="email" defaultValue="drey@one.app" className="kit-input" style={{ width: "100%" }} />
          </Field>
          <Field label="Time zone">
            <select className="kit-input" style={{ width: "100%" }}>
              <option>America/Chicago — Central Time</option>
              <option>America/Los_Angeles — Pacific Time</option>
              <option>America/New_York — Eastern Time</option>
              <option>Europe/London — GMT</option>
              <option>Asia/Tokyo — JST</option>
            </select>
          </Field>
        </Section>

        <Section
          title="Notifications"
          desc="Choose what gets sent to your inbox."
        >
          <Toggle
            label="Product updates"
            desc="New features, changelog highlights, and release notes."
            defaultChecked
          />
          <Toggle
            label="Weekly digest"
            desc="Summary of your workspace activity every Monday."
            defaultChecked
          />
          <Toggle
            label="Mentions"
            desc="When someone @-mentions you in a comment or document."
          />
          <Toggle
            label="Marketing"
            desc="Tips, case studies, and customer stories."
          />
        </Section>

        <Section title="Danger zone" desc="Irreversible actions." danger>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <div>
              <div style={{ fontWeight: 500, fontSize: 14 }}>Delete account</div>
              <div style={{ fontSize: 13, color: "rgb(var(--fg-muted))", marginTop: 2 }}>
                Permanently remove your account and all associated data.
              </div>
            </div>
            <button
              className="kit-btn"
              style={{
                background: "rgb(var(--danger) / 0.1)",
                color: "rgb(var(--danger))",
                border: "1px solid rgb(var(--danger) / 0.3)",
                padding: "8px 14px",
              }}
            >
              Delete account
            </button>
          </div>
        </Section>
      </div>
    </AppShell>
  );
}

function Section({
  title,
  desc,
  danger,
  children,
}: {
  title: string;
  desc: string;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="kit-card"
      style={{
        padding: 24,
        ...(danger ? { borderColor: "rgb(var(--danger) / 0.3)" } : {}),
      }}
    >
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600 }}>{title}</h2>
        <p style={{ fontSize: 13, color: "rgb(var(--fg-muted))", marginTop: 4 }}>{desc}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  );
}

function Toggle({
  label,
  desc,
  defaultChecked,
}: {
  label: string;
  desc: string;
  defaultChecked?: boolean;
}) {
  return (
    <label
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: 13, color: "rgb(var(--fg-muted))", marginTop: 2 }}>{desc}</div>
      </div>
      <ToggleSwitch defaultChecked={defaultChecked} />
    </label>
  );
}

function ToggleSwitch({ defaultChecked }: { defaultChecked?: boolean }) {
  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        width: 36,
        height: 20,
        flexShrink: 0,
      }}
    >
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        style={{ opacity: 0, width: 0, height: 0, position: "absolute" }}
      />
      <span
        aria-hidden
        className="toggle-track"
        style={{
          position: "absolute",
          inset: 0,
          background: defaultChecked ? "rgb(var(--accent))" : "rgb(var(--surface-2))",
          borderRadius: 999,
          transition: "background 0.15s",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 2,
            left: defaultChecked ? 18 : 2,
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: "#fff",
            boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
            transition: "left 0.15s",
          }}
        />
      </span>
    </span>
  );
}
