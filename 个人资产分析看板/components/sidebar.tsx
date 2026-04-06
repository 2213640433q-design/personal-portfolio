"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Coins, Landmark, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

const menus = [
  { href: "/", label: "整体看板", icon: LayoutDashboard },
  { href: "/cash", label: "现金", icon: Coins },
  { href: "/savings", label: "储蓄", icon: Landmark },
  { href: "/investments", label: "投资", icon: BarChart3 }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full border-b border-border bg-card p-4 md:h-screen md:w-64 md:border-b-0 md:border-r">
      <h1 className="mb-5 text-lg font-semibold">个人资产分析看板</h1>
      <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
        {menus.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                active ? "bg-primary text-white" : "bg-zinc-900 text-muted hover:bg-zinc-800 hover:text-text"
              )}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
