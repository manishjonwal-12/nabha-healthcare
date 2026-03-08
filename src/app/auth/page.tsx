"use client"

import { useState, Suspense } from "react"
import { AuthForm } from "@/components/auth/auth-form"
import { HeartPulse, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

function AuthPageContent() {
  const [mode, setMode] = useState<'login' | 'register'>('login')

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/5 via-background to-accent/5 flex flex-col items-center justify-center p-4 md:p-6">
      {/* Responsive Navigation Wrapper */}
      <div className="w-full max-w-md mb-8 flex justify-start">
        <Button variant="ghost" asChild className="rounded-xl font-bold gap-2 -ml-2">
          <Link href="/">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </Button>
      </div>

      <div className="w-full max-w-md space-y-6 md:space-y-8">
        <div className="text-center space-y-3 md:space-y-4">
          <div className="inline-flex p-3 md:p-4 bg-white rounded-2xl md:rounded-[2rem] shadow-xl border-4 border-primary/5">
            <HeartPulse className="w-8 h-8 md:w-10 md:h-10 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-headline font-black tracking-tight text-primary">Nabha Healthcare</h1>
          <p className="text-sm md:text-base text-muted-foreground font-medium px-4">
            {mode === 'login' ? 'Welcome back to secure healthcare' : 'Join our healthcare network today'}
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] shadow-2xl border border-white/20">
          <AuthForm mode={mode} setMode={setMode} />
        </div>

        <div className="pt-4">
          <p className="text-center text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">
            Secure • Encrypted • AI-Powered
          </p>
        </div>
      </div>
    </div>
  )
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-bold text-primary">Loading Auth...</div>}>
      <AuthPageContent />
    </Suspense>
  )
}
