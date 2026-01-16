import { Link, useLocation } from "wouter";
import { LayoutDashboard, History, Calculator, Settings } from "lucide-react";

export default function Sidebar() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <aside className="w-64 bg-green-900 text-white shadow-lg hidden md:block">
      <nav className="p-6 space-y-2">
        <Link href="/dashboard">
          <a
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive("/dashboard")
                ? "bg-yellow-500 text-green-900 font-bold"
                : "hover:bg-green-800"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Asosiy
          </a>
        </Link>

        <Link href="/transactions">
          <a
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive("/transactions")
                ? "bg-yellow-500 text-green-900 font-bold"
                : "hover:bg-green-800"
            }`}
          >
            <History className="w-5 h-5" />
            Tranzaksiyalar
          </a>
        </Link>

        <Link href="/admin">
          <a
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive("/admin")
                ? "bg-yellow-500 text-green-900 font-bold"
                : "hover:bg-green-800"
            }`}
          >
            <Settings className="w-5 h-5" />
            Admin Panel
          </a>
        </Link>
      </nav>
    </aside>
  );
}
