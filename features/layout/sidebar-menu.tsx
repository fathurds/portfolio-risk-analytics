"use client";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Briefcase,
  ShieldCheck,
  Scale,
  Settings,
  LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const sidebarItem: SidebarItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Portfolio",
    href: "/portfolio",
    icon: Briefcase,
  },
  {
    title: "Risk Simulation",
    href: "/risk-simulation",
    icon: ShieldCheck,
  },
  {
    title: "Comparison",
    href: "/portfolio-comparison",
    icon: Scale,
  },
  // {
  //   title: "Settings",
  //   href: "/settings",
  //   icon: Settings,
  // },
];

function SidebarMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-2 p-4">
      {sidebarItem.map((menu) => {
        const active =
          pathname === menu.href || pathname.startsWith(menu.href + "/");

        return (
          <Link
            key={menu.href}
            href={menu.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-4 py-3 transition-colors",
              active ? "bg-indigo-600 text-white" : "hover:bg-slate-800",
            )}
          >
            <menu.icon className="h-5 w-5" />

            <span>{menu.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default SidebarMenu;
