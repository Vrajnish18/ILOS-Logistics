import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MODULES } from "../../../utils/constants";
import { useAuth } from "../../../Features/Auth/AuthContext";
import Icon from "../../UI/Icons";
import StatusBadge from "../../UI/StatusBadge";

export default function Topbar({ onToggleMobile }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [profile, setProfile] = useState(false);
  const [notifications, setNotifications] = useState(false);

  const page = MODULES.find((m) =>
    location.pathname.includes(`/app/${m.slug}`),
  );
  const isAdmin = location.pathname.startsWith("/platform");
  const title = page?.short || (isAdmin ? "Platform overview" : "Overview");
  const userInitial = (user?.name || "A").slice(0, 1).toUpperCase();

  const doLogout = () => {
    setProfile(false);
    logout();
    navigate("/login");
  };

  const toggleNotifications = () => {
    setNotifications((v) => !v);
    setProfile(false);
  };

  const toggleProfile = () => {
    setProfile((v) => !v);
    setNotifications(false);
  };

  return (
    <header className="h-16 px-4 sm:px-6 border-b border-slate-200/80 bg-white flex items-center justify-between gap-3 shrink-0 relative z-20">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleMobile}
          aria-label="Open navigation menu"
          className="inline-flex lg:hidden items-center justify-center w-9 h-9 rounded-lg border border-slate-200/90 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shrink-0"
        >
          <Icon name="Menu" size={18} />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-slate-400 font-medium">
            {isAdmin ? "Platform Admin" : "Workspace"}
          </span>
          <Icon
            name="ChevronRight"
            size={14}
            className="hidden sm:inline text-slate-300 shrink-0"
          />
          <h2 className="text-[15px] font-semibold text-slate-900 truncate m-0">
            {title}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        <label className="hidden sm:flex items-center gap-2 h-9 w-48 md:w-64 px-3 rounded-lg border border-slate-200/90 bg-slate-50/70 focus-within:bg-white focus-within:border-slate-300 focus-within:ring-2 focus-within:ring-slate-900/5 transition-all">
          <Icon name="Search" size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-[14px] text-slate-800 placeholder:text-slate-400 outline-none border-0"
          />
          <kbd className="hidden md:inline-flex items-center px-1 py-0.5 text-[14px] font-medium text-slate-400 bg-white border border-slate-200 rounded shrink-0">
            ⌘ K
          </kbd>
        </label>

        <button
          type="button"
          onClick={toggleNotifications}
          aria-label="Notifications"
          className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200/90 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
        >
          <Icon name="Bell" size={17} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        <button
          type="button"
          onClick={toggleProfile}
          className="inline-flex items-center gap-2 h-9 pl-1.5 pr-2 sm:pr-2.5 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-700 text-[14px] font-semibold transition-colors"
        >
          <span className="w-6 h-6 rounded-full bg-[#142d4e] text-white text-[11px] font-bold grid place-items-center shrink-0">
            {userInitial}
          </span>
          <span className="hidden sm:inline max-w-[120px] truncate">
            {user?.name || "Admin"}
          </span>
          <Icon
            name="ChevronDown"
            size={14}
            className="hidden sm:inline text-slate-400 shrink-0"
          />
        </button>

        {notifications && (
          <div className="absolute right-4 sm:right-6 top-14 w-72 bg-white border border-slate-200/90 rounded-xl shadow-lg shadow-slate-900/10 p-4 z-30 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <b className="text-sm font-semibold text-slate-900">
                Notifications
              </b>
              <span className="text-sm font-medium text-slate-400">
                3 unread
              </span>
            </div>
            <div className="flex flex-col gap-2 text-[14px] text-slate-600">
              <p className="m-0 flex items-center gap-2">
                <StatusBadge status="Delayed" />
                <span>SHP-24080 needs attention</span>
              </p>
              <p className="m-0 flex items-center gap-2">
                <StatusBadge status="New" />
                <span>4 new orders received</span>
              </p>
              <p className="m-0 flex items-center gap-2">
                <StatusBadge status="Success" />
                <span>POD approved</span>
              </p>
            </div>
          </div>
        )}

        {profile && (
          <div className="absolute right-4 sm:right-6 top-14 w-64 bg-white border border-slate-200/90 rounded-xl shadow-lg shadow-slate-900/10 p-4 z-30">
            <div className="pb-3 border-b border-slate-200">
              <b className="block text-sm font-semibold text-slate-900 truncate">
                {user?.name || "Admin User"}
              </b>
              <small className="block text-sm text-slate-500 truncate mt-0.5">
                {user?.email || "admin@ilos.io"}
              </small>
            </div>
            <div className="pt-2 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setProfile(false);
                  navigate("/app/company");
                }}
                className="w-full text-left px-2.5 py-2 border-x-0 border-t-0 border-b border-slate-200 bg-transparent rounded-lg text-[14px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                Workspace settings
              </button>
              <button
                type="button"
                onClick={doLogout}
                className="w-full text-left px-2.5 py-2 border-0 bg-transparent rounded-lg text-[14px] font-medium text-rose-600 hover:bg-rose-50 transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
