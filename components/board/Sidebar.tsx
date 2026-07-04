"use client";

import {
  LayoutDashboard,
  Users,
  BarChart3,
  FileText,
  Settings,
  PieChart,
  LogOut,
} from "lucide-react";

type SidebarModule = {
  id: string;
  label: string;
  icon: React.ElementType;
};

const MODULES: SidebarModule[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "board",     label: "Board",     icon: Users           },
  { id: "captable",  label: "Cap Table", icon: PieChart        },
  { id: "metrics",   label: "Metrics",   icon: BarChart3       },
  { id: "docs",      label: "Docs",      icon: FileText        },
];

type SidebarProps = {
  activeModule?: string;
  onModuleChange?: (id: string) => void;
};

export default function Sidebar({ activeModule = "board", onModuleChange }: SidebarProps) {
  return (
    <aside
      className="flex flex-col w-[240px] min-h-screen shrink-0"
      style={{ backgroundColor: "var(--sidebar)", borderRight: "1px solid var(--sidebar-border)" }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-6 h-16"
        style={{ borderBottom: "1px solid var(--sidebar-border)" }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: "var(--sidebar-primary)" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" fill="white" />
          </svg>
        </div>
        <span
          className="text-base font-bold tracking-tight"
          style={{ color: "var(--sidebar-foreground)", opacity: 0.95 }}
        >
          Meridian
        </span>
      </div>

      {/* Module nav */}
      <nav
        className="flex flex-col gap-1 px-3 pt-6 flex-1"
        aria-label="Module navigation"
      >
        <p
          className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest"
          style={{ color: "var(--sidebar-foreground)", opacity: 0.4 }}
        >
          Workspace
        </p>
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          const isActive = mod.id === activeModule;
          return (
            <button
              key={mod.id}
              title={mod.label}
              aria-label={mod.label}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onModuleChange?.(mod.id)}
              className="group relative flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 text-left"
              style={
                isActive
                  ? {
                      backgroundColor: "var(--sidebar-accent)",
                      color: "var(--sidebar-primary)",
                    }
                  : {
                      color: "var(--sidebar-foreground)",
                      opacity: 0.7,
                    }
              }
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.opacity = "1";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.06)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.opacity = "0.7";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                }
              }}
            >
              <Icon
                className="w-4 h-4 shrink-0"
                strokeWidth={isActive ? 2.2 : 1.8}
                style={isActive ? { color: "var(--sidebar-primary)" } : {}}
              />
              <span>{mod.label}</span>
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
                  style={{ backgroundColor: "var(--sidebar-primary)" }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom: Settings + profile */}
      <div className="px-3 pb-4 flex flex-col gap-1" style={{ borderTop: "1px solid var(--sidebar-border)" }}>
        <button
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all mt-3"
          style={{ color: "var(--sidebar-foreground)", opacity: 0.6 }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.06)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.6"; (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}
        >
          <Settings className="w-4 h-4 shrink-0" strokeWidth={1.8} />
          Settings
        </button>

        {/* Founder profile card */}
        <div
          className="flex items-center gap-3 px-3 py-3 rounded-lg mt-1"
          style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ backgroundColor: "var(--sidebar-primary)" }}
          >
            SC
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: "var(--sidebar-foreground)" }}>
              Sarah Chen
            </p>
            <p className="text-xs truncate" style={{ color: "var(--sidebar-foreground)", opacity: 0.5 }}>
              Founder &amp; CEO
            </p>
          </div>
          <button
            className="w-6 h-6 flex items-center justify-center rounded transition-colors"
            style={{ color: "var(--sidebar-foreground)", opacity: 0.4 }}
            aria-label="Log out"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
