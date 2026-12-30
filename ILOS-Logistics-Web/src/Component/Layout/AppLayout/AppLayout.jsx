import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: "instant" });
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="h-dvh w-full overflow-hidden bg-[#f4f5f7] text-slate-900 flex">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/35 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col bg-white lg:my-2.5 lg:mr-2.5 lg:rounded-2xl lg:border lg:border-slate-200/80 lg:shadow-[0_1px_4px_rgba(15,23,42,0.04)] overflow-hidden">
        <Topbar onToggleMobile={() => setMobileOpen((v) => !v)} />

        <main
          ref={mainRef}
          className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-7 lg:py-6"
        >
          <div className="max-w-[1600px] mx-auto w-full">
            <Outlet />
          </div>
        </main>

        <footer className="px-4 sm:px-6 py-3 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <span>ILOS Operations Platform</span>
          <span className="hidden sm:inline">Frontend prototype · Demo data</span>
        </footer>
      </div>
    </div>
  );
}
