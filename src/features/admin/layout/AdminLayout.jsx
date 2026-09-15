import { useRef } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { CustomScrollbar } from "../../../shared/ui/CustomScrollbar";

export function AdminLayout() {
  const mainRef = useRef(null);

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden min-h-0">
        <Header />
        <div className="relative flex-1 min-h-0">
          <main ref={mainRef} className="hide-scrollbar h-full overflow-y-auto bg-background p-6 pr-8">
            <Outlet />
          </main>
          <CustomScrollbar containerRef={mainRef} />
        </div>
      </div>
    </div>
  );
}