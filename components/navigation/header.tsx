"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Heart, Search, Menu, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface HeaderProps {
  showBackButton?: boolean
  title?: string
  subtitle?: string
  icon?: React.ComponentType<{ className?: string }>
  iconColor?: string
}

export function Header({ showBackButton = false, title, subtitle, icon: IconComponent, iconColor }: HeaderProps) {
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showBackButton && (
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
            )}

            {isHomePage ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-primary">HealthBridge</h1>
                  <p className="text-xs text-muted-foreground">Bridging the Gap to Better Health</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                {IconComponent && (
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      iconColor === "secondary" ? "bg-secondary" : iconColor === "pink" ? "bg-pink-600" : "bg-primary"
                    }`}
                  >
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                )}
                <div>
                  <h1
                    className={`text-lg font-bold ${
                      iconColor === "secondary"
                        ? "text-secondary"
                        : iconColor === "pink"
                          ? "text-pink-600"
                          : "text-primary"
                    }`}
                  >
                    {title}
                  </h1>
                  {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
                </div>
              </div>
            )}
          </div>

          {isHomePage && (
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-muted-foreground" />
              <Menu className="w-5 h-5 text-muted-foreground" />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
