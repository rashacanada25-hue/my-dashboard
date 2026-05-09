"use client"

import { usePathname } from "next/navigation"
import { useMemo } from "react"
import { Badge } from "@/components/ui/badge"

function titleForPath(pathname: string) {
  if (pathname === "/dashboard") return { title: "דשבורד", subtitle: "סקירה כללית של המשימות" }
  if (pathname === "/dashboard/projects")
    return { title: "פרויקטים", subtitle: "רשימת פרויקטים וסטטוס כללי" }
  if (pathname === "/dashboard/tasks")
    return { title: "משימות", subtitle: "כל המשימות במקום אחד" }
  if (pathname === "/dashboard/tasks/create")
    return { title: "יצירת משימה", subtitle: "הוספת משימה חדשה לפרויקט" }
  if (pathname === "/dashboard/settings")
    return { title: "הגדרות", subtitle: "פרטי משתמש ותצוגה" }
  return { title: "לוח בקרה", subtitle: "ניהול משימות" }
}

export function DashboardHeader() {
  const pathname = usePathname()
  const { title, subtitle } = useMemo(
    () => titleForPath(pathname),
    [pathname]
  )

  const dateLabel = useMemo(() => {
    return new Intl.DateTimeFormat("he-IL", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date())
  }, [])

  return (
    <header className="bg-background/80 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4 backdrop-blur-md">
      <div className="min-w-0 space-y-1 text-start">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-foreground text-xl font-semibold tracking-tight md:text-2xl">
            {title}
          </h1>
          <Badge variant="outline" className="font-normal">
            Task Dashboard
          </Badge>
        </div>
        <p className="text-muted-foreground max-w-xl text-sm">{subtitle}</p>
      </div>
      <div className="text-muted-foreground text-end text-xs md:text-sm">
        <p className="font-medium text-foreground/80">{dateLabel}</p>
      </div>
    </header>
  )
}
