import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Task Management Dashboard",
  description: "מערכת ניהול משימות לפי פרויקטים",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  )
}
