
"use client"

import { useSearchParams } from "next/navigation"
import { RoleSwitcher, AppRole } from "@/components/dashboard/role-switcher"
import { PatientDashboard } from "@/components/dashboard/patient-dashboard"
import { DoctorDashboard } from "@/components/dashboard/doctor-dashboard"
import { PharmacyDashboard } from "@/components/dashboard/pharmacy-dashboard"
import { ASHADashboard } from "@/components/dashboard/asha-dashboard"
import { AdminDashboard } from "@/components/dashboard/admin-dashboard"
import { Suspense } from "react"
import { HeartPulse, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

function DashboardContent() {
  const searchParams = useSearchParams()
  
  // Demo role from query params for quick switching in the prototype
  const activeRole = (searchParams.get('role') || 'patient') as AppRole

  const renderDashboard = () => {
    switch (activeRole) {
      case 'patient': return <PatientDashboard />;
      case 'doctor': return <DoctorDashboard />;
      case 'pharmacy': return <PharmacyDashboard />;
      case 'asha': return <ASHADashboard />;
      case 'admin': return <AdminDashboard />;
      default: return <PatientDashboard />;
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="bg-white/50 backdrop-blur-sm border-b px-6 py-3 flex items-center justify-between sticky top-0 z-[60]">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-primary" />
          <span className="font-black text-primary tracking-tighter">Nabha Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black leading-none">Guest User</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{activeRole} mode</p>
            </div>
            <Button variant="ghost" size="icon" asChild className="rounded-full hover:bg-primary/10">
              <Link href="/">
                <Home className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <RoleSwitcher />
      
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        {renderDashboard()}
      </main>

      <footer className="hidden md:block py-6 border-t px-10 bg-white">
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-primary" />
            <span className="font-bold text-primary">Nabha Healthcare</span>
          </div>
          <p>© {new Date().getFullYear()} Secure Telemedicine Network</p>
        </div>
      </footer>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="h-screen w-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <HeartPulse className="w-10 h-10 animate-pulse text-primary" />
          <p className="font-bold text-primary">Loading Nabha...</p>
        </div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  )
}
