"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Home, Video, GraduationCap, Baby, User } from "lucide-react"

const navItems = [
  {
    href: "/",
    icon: Home,
    label: "Home",
  },
  {
    href: "/telehealth",
    icon: Video,
    label: "Telehealth",
  },
  {
    href: "/education",
    icon: GraduationCap,
    label: "Education",
  },
  {
    href: "/maternity",
    icon: Baby,
    label: "Maternity",
  },
  {
    href: "/profile",
    icon: User,
    label: "Profile",
  },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-40">
      <div className="flex justify-around py-2">
        {navItems.map((item) => {
          const IconComponent = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center py-2 px-4 transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              <IconComponent className="w-5 h-5" />
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
