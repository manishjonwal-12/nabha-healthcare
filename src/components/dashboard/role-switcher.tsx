"use client"

import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/components/i18n/language-provider"
import { 
  Users, 
  Stethoscope, 
  Pill, 
  UserRound, 
  ShieldCheck,
  Languages,
  Check
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Language } from "@/lib/translations"

export type AppRole = 'patient' | 'doctor' | 'pharmacy' | 'asha' | 'admin'

const roles = [
  { id: 'patient', label: 'Patient', icon: UserRound },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope },
  { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
  { id: 'asha', label: 'ASHA', icon: Users },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
]

const languages: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिंदी' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'mr', label: 'मराठी' },
  { id: 'bn', label: 'বাংলা' },
]

export function RoleSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentRole = searchParams.get('role') || 'patient'
  const { language, setLanguage, t } = useTranslation()

  const setRole = (role: string) => {
    const params = new URLSearchParams(searchParams)
    params.set('role', role)
    router.push(`${pathname}?${params.toString()}`)
  }

  const currentLangLabel = languages.find(l => l.id === language)?.label || 'English'

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-card/50 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="flex flex-wrap gap-2">
        <span className="text-sm font-medium self-center mr-2 text-muted-foreground">Preview Roles:</span>
        {roles.map((role) => (
          <Button
            key={role.id}
            variant={currentRole === role.id ? "default" : "outline"}
            size="sm"
            onClick={() => setRole(role.id)}
            className="rounded-full gap-2"
          >
            <role.icon className="w-4 h-4" />
            {role.label}
          </Button>
        ))}
      </div>

      <div className="flex items-center gap-2 border-l pl-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="rounded-full gap-2 px-4">
              <Languages className="w-4 h-4" />
              {currentLangLabel}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-xl">
            {languages.map((lang) => (
              <DropdownMenuItem 
                key={lang.id} 
                onClick={() => setLanguage(lang.id)}
                className="flex items-center justify-between gap-4"
              >
                {lang.label}
                {language === lang.id && <Check className="w-4 h-4 text-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
