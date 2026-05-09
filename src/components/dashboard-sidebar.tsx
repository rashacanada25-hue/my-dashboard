"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  Plus,
  Settings,
  Sparkles,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const nav = [
  { href: "/dashboard", label: "דשבורד", icon: LayoutDashboard },
  { href: "/dashboard/projects", label: "פרויקטים", icon: FolderKanban },
  { href: "/dashboard/tasks", label: "משימות", icon: ListTodo },
] as const

const secondary = [
  { href: "/dashboard/tasks/create", label: "משימה חדשה", icon: Plus },
  { href: "/dashboard/settings", label: "הגדרות", icon: Settings },
] as const

export function DashboardSidebar() {
  const pathname = usePathname()

  function active(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard"
    if (href === "/dashboard/tasks") return pathname === "/dashboard/tasks"
    if (href === "/dashboard/tasks/create")
      return pathname === "/dashboard/tasks/create"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <aside className="bg-sidebar text-sidebar-foreground flex w-64 shrink-0 flex-col border-e border-sidebar-border bg-gradient-to-b from-sidebar via-sidebar to-sidebar/95 shadow-sm">
      <div className="flex items-center gap-2 border-b border-sidebar-border px-5 py-6">
        <div className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl shadow-md ring-2 ring-primary/20">
          <Sparkles className="size-5" aria-hidden />
        </div>
        <div className="min-w-0 text-start">
          <p className="truncate text-sm font-semibold tracking-tight">
            Task Manager
          </p>
          <p className="text-muted-foreground truncate text-xs">
            ניהול משימות ופרויקטים
          </p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-muted-foreground px-2 pb-1 text-[11px] font-medium uppercase tracking-wider">
          ניווט
        </p>
        {nav.map(({ href, label, icon: Icon }) => (
          <Button
            key={href}
            asChild
            variant={active(href) ? "secondary" : "ghost"}
            className={cn(
              "justify-start gap-2 font-normal",
              active(href) && "bg-sidebar-accent text-sidebar-accent-foreground"
            )}
          >
            <Link href={href}>
              <Icon className="size-4 shrink-0 opacity-80" aria-hidden />
              {label}
            </Link>
          </Button>
        ))}

        <Separator className="my-2 bg-sidebar-border" />

        <p className="text-muted-foreground px-2 pb-1 text-[11px] font-medium uppercase tracking-wider">
          פעולות
        </p>
        {secondary.map(({ href, label, icon: Icon }) => (
          <Button
            key={href}
            asChild
            variant={active(href) ? "secondary" : "ghost"}
            className={cn(
              "justify-start gap-2 font-normal",
              active(href) && "bg-sidebar-accent text-sidebar-accent-foreground"
            )}
          >
            <Link href={href}>
              <Icon className="size-4 shrink-0 opacity-80" aria-hidden />
              {label}
            </Link>
          </Button>
        ))}
      </nav>

      <div className="text-muted-foreground border-t border-sidebar-border p-4 text-xs leading-relaxed">
        מבנה ללא Dynamic Routes — נתיבים קבועים בלבד.
      </div>
    </aside>
  )
}
