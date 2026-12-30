import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NAV_GROUPS, MODULES } from "../../../utils/constants";
import { useAuth } from "../../../Features/Auth/AuthContext";
import Icon from "../../UI/Icons";

const ADMIN_NAV_GROUPS = [
  {
    label: "PLATFORM",
    items: [
      "platform-overview",
      "tenants",
      "partners",
      "plans",
      "usage",
      "system",
    ],
  },
];

const ADMIN_ITEMS = {
  "platform-overview": ["Grid2X2", "Overview"],
  tenants: ["Building2", "Tenants"],
  partners: ["Handshake", "Partners"],
  plans: ["CreditCard", "Plans & billing"],
  usage: ["Gauge", "Usage & metering"],
  system: ["ShieldCheck", "System health"],
};

export default function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}) {
  const { user } = useAuth();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/platform");
  const isCompact = collapsed && !mobileOpen;

  const moduleBySlug = useMemo(
    () => Object.fromEntries(MODULES.map((m) => [m.slug, m])),
    [],
  );

  const navGroups = isAdmin ? ADMIN_NAV_GROUPS : NAV_GROUPS;

  const itemPath = (id) => {
    if (id === "dashboard") return "/app";
    if (id === "platform-overview") return "/platform";
    if (id.startsWith("platform-")) {
      return `/platform/${id.replace("platform-", "")}`;
    }
    if (isAdmin) return `/platform/${id}`;
    return moduleBySlug[id]?.path ?? `/app/${id}`;
  };

  const itemInfo = (id) =>
    id === "dashboard"
      ? { icon: "LayoutDashboard", name: "Overview" }
      : id.startsWith("platform") || isAdmin
        ? {
          icon: ADMIN_ITEMS[id]?.[0] || "Circle",
          name: ADMIN_ITEMS[id]?.[1] || id,
        }
        : moduleBySlug[id];

  const userInitial = (user?.name || "A").slice(0, 1).toUpperCase();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-[#f4f5f7] transition-all duration-200 ease-out lg:static lg:translate-x-0 shrink-0 ${mobileOpen
          ? "translate-x-0 shadow-xl w-64 border-r border-slate-200/80"
          : "-translate-x-full lg:shadow-none"
        } ${collapsed ? "lg:w-[80px]" : "lg:w-[252px]"}`}
    >
      {/* Brand header */}
      <div
        className={`h-16 flex items-center gap-2.5 shrink-0 ${isCompact ? "px-2.5 justify-between" : "px-4"
          }`}
      >
        <div className="w-8 h-8 rounded-lg bg-[#142d4e] text-white grid place-items-center shrink-0 shadow-xs">
          <Icon name="Boxes" size={18} />
        </div>
        {!isCompact && (
          <div className="flex flex-col min-w-0">
            <span className="font-display font-extrabold text-[17px] tracking-tight text-slate-900 leading-none">
              ILOS
            </span>
            <small className="text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase mt-1 leading-none">
              {isAdmin ? "Platform Admin" : "Logistics OS"}
            </small>
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="ml-auto hidden lg:inline-flex items-center justify-center rounded-lg border-0 bg-transparent text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
        >
          <Icon
            name={collapsed ? "PanelLeftOpen" : "PanelLeftClose"}
            size={20}
          />
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="ml-auto inline-flex lg:hidden items-center justify-center w-8 h-8 rounded-lg border-0 bg-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 transition-colors"
        >
          <Icon name="X" size={17} />
        </button>
      </div>

      {/* Workspace switcher */}
      <div
        className={`mb-2 flex items-center gap-2.5 rounded-xl bg-white/80 border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${isCompact ? "mx-3 justify-center p-2" : "mx-3 px-2.5 py-2"
          }`}
      >
        <span className="w-7 h-7 rounded-lg bg-[#142d4e]/10 text-[#142d4e] font-bold text-sm grid place-items-center shrink-0">
          A
        </span>
        {!isCompact && (
          <div className="min-w-0 flex-1">
            <b className="block text-[13px] font-semibold text-slate-900 truncate leading-tight">
              {isAdmin ? "ILOS Platform" : user?.company || "Apex Logistics"}
            </b>
            <small className="block text-xs text-slate-500 truncate leading-tight mt-0.5">
              {isAdmin ? "Global workspace" : "Enterprise workspace"}
            </small>
          </div>
        )}
        {!isCompact && (
          <Icon
            name="ChevronsUpDown"
            size={14}
            className="text-slate-400 shrink-0"
          />
        )}
      </div>

      {/* Navigation groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-5 [scrollbar-width:thin] [scrollbar-color:#d3d3d3_transparent]">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!isCompact && (
              <p className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((id) => {
                const info = itemInfo(id);
                if (!info) return null;
                return (
                  <NavLink
                    key={id}
                    to={itemPath(id)}
                    end={id === "dashboard" || id === "platform-overview"}
                    title={isCompact ? info.name : undefined}
                    onClick={() => mobileOpen && onCloseMobile?.()}
                    className={({ isActive }) =>
                      `group flex items-center gap-2.5 rounded-lg text-[14px] transition-all duration-150 ${isCompact
                        ? "justify-center h-10 w-10 mx-auto"
                        : "px-2.5 py-2"
                      } ${isActive
                        ? "bg-white text-slate-900 font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80"
                        : "text-slate-600 font-medium hover:text-slate-900 hover:bg-white/60"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          name={info.icon}
                          size={17}
                          className={`shrink-0 transition-colors ${isActive
                              ? "text-[#142d4e]"
                              : "text-slate-700 group-hover:text-slate-700"
                            }`}
                        />
                        {!isCompact && (
                          <span className="truncate">{info.name}</span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom settings & user card */}
      <div className="p-3 border-t border-slate-200/70 space-y-2 shrink-0">
        <NavLink
          to={isAdmin ? "/platform/system" : "/app/security"}
          title={isCompact ? "Settings & security" : undefined}
          onClick={() => mobileOpen && onCloseMobile?.()}
          className={({ isActive }) =>
            `group flex items-center gap-2.5 rounded-lg text-[14px] transition-all duration-150 ${isCompact ? "justify-center h-10 w-10 mx-auto" : "px-2.5 py-2"
            } ${isActive
              ? "bg-white text-slate-900 font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80"
              : "text-slate-600 font-medium hover:text-slate-900 hover:bg-white/60"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                name="Settings"
                size={17}
                className={`shrink-0 transition-colors ${isActive
                    ? "text-[#142d4e]"
                    : "text-slate-400 group-hover:text-slate-700"
                  }`}
              />
              {!isCompact && (
                <span className="truncate">Settings & security</span>
              )}
            </>
          )}
        </NavLink>

        <div
          className={`flex items-center gap-2.5 rounded-xl bg-white border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${isCompact ? "justify-center p-1.5" : "p-2"
            }`}
        >
          <span className="w-8 h-8 rounded-full bg-[#142d4e] text-white text-sm font-bold grid place-items-center shrink-0">
            {userInitial}
          </span>
          {!isCompact && (
            <div className="min-w-0 flex-1">
              <b className="block text-[13px] font-semibold text-slate-900 truncate leading-tight">
                {user?.name || "Admin User"}
              </b>
              <small className="block text-xs text-slate-500 truncate leading-tight mt-0.5">
                {user?.role || "Platform Owner"}
              </small>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
