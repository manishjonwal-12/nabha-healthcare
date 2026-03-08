
"use client"

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/components/i18n/language-provider';
import { 
  HeartPulse, 
  ShieldCheck, 
  Smartphone, 
  Stethoscope, 
  Globe, 
  Users,
  Languages,
  Check,
  ArrowRight,
  PlayCircle,
  Activity,
  Zap,
  LayoutDashboard
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Language } from '@/lib/translations';

const languages: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिंदी' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'mr', label: 'मराठी' },
  { id: 'bn', label: 'বাংলা' },
]

export default function Home() {
  const { t, language, setLanguage } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/30">
            <HeartPulse className="w-6 h-6 text-white" />
          </div>
          <span className="font-headline font-bold text-2xl tracking-tighter text-primary">Nabha</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-primary transition-colors">How it Works</Link>
          <Link href="/dashboard" className="text-primary hover:underline">Dashboard</Link>
        </div>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="rounded-full gap-2 px-3 hover:bg-primary/5">
                <Languages className="w-4 h-4 text-primary" />
                <span className="font-bold text-xs uppercase">{language}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-2xl mt-2 min-w-[160px] p-2">
              {languages.map((lang) => (
                <DropdownMenuItem 
                  key={lang.id} 
                  onClick={() => setLanguage(lang.id)}
                  className="flex items-center justify-between rounded-xl px-4 py-2 text-sm font-medium"
                >
                  {lang.label}
                  {language === lang.id && <Check className="w-4 h-4 text-primary" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="rounded-xl shadow-xl shadow-primary/20 font-bold px-6 gap-2" asChild>
             <Link href="/dashboard">
              <LayoutDashboard className="w-4 h-4" />
              {t('dashboardPreview')}
             </Link>
          </Button>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 px-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-background to-primary/5 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10 relative z-10 text-center lg:text-left">
              <Badge className="bg-primary/10 text-primary border-none py-2 px-5 text-sm font-bold rounded-full animate-bounce">
                ✨ Trusted by 10,000+ Families
              </Badge>
              <h1 className="text-5xl md:text-8xl font-headline font-black leading-[1.1] tracking-tighter">
                {language === 'en' ? (
                  <>Healthcare <br /><span className="text-primary italic">Simplified</span> <br />by AI.</>
                ) : language === 'hi' ? (
                  <>AI द्वारा <br /> स्वास्थ्य सेवा <br /> <span className="text-primary">सरल।</span></>
                ) : (
                  <>{t('heroTitle')}</>
                )}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                {t('heroSubtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <Button size="lg" className="rounded-2xl h-16 px-10 font-bold text-xl shadow-2xl shadow-primary/30 group" asChild>
                   <Link href="/dashboard?role=patient">
                    {t('tryPatientPortal')}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                   </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-2xl h-16 px-10 font-bold text-xl border-2 hover:bg-primary/5" asChild>
                   <Link href="/dashboard?role=doctor">
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Doctor Portal
                   </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-accent/20 rounded-full blur-[100px]" />
              <div className="relative glass-card p-5 rounded-[3rem] border-4 border-white rotate-2 transition-transform duration-500 group-hover:rotate-0">
                 <img 
                    src="https://picsum.photos/seed/med-hero/1200/900" 
                    alt="Telemedicine" 
                    className="rounded-[2.5rem] object-cover shadow-2xl"
                    data-ai-hint="doctor patient"
                  />
                  <div className="absolute -left-12 top-1/4 glass-card p-5 rounded-3xl flex items-center gap-4 -rotate-6 group-hover:rotate-0 transition-transform">
                    <div className="p-3 bg-accent/20 rounded-2xl">
                      <Zap className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-primary">84 Doctors</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Now</p>
                    </div>
                  </div>
                  <div className="absolute -right-10 -bottom-10 glass-card p-6 rounded-3xl flex items-center gap-4 rotate-3 group-hover:rotate-0 transition-transform">
                    <div className="p-3 bg-primary/10 rounded-2xl">
                      <Activity className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-primary">98% Accuracy</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AI Diagnostics</p>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-32 px-6 bg-white relative">
          <div className="max-w-7xl mx-auto space-y-24">
            <div className="text-center space-y-6">
              <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tight">One Platform, <span className="text-primary">Total Care.</span></h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
                From rural villages to urban centers, Nabha connects the entire medical ecosystem seamlessly.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <FeatureCard 
                icon={<ShieldCheck className="w-10 h-10 text-primary" />}
                title="AI Symptom Expert"
                description="Get clinically-aware symptom summaries and instant risk scoring in your local language."
              />
              <FeatureCard 
                icon={<Smartphone className="w-10 h-10 text-primary" />}
                title="Mobile First & Offline"
                description="Designed for low-bandwidth areas with native app support and community worker integration."
              />
              <FeatureCard 
                icon={<Users className="w-10 h-10 text-primary" />}
                title="ASHA Rural Support"
                description="Empowering community health workers with digital tools to assist local patient monitoring."
              />
              <FeatureCard 
                icon={<Stethoscope className="w-10 h-10 text-primary" />}
                title="Smart Consultations"
                description="HD video conferencing with real-time AI-assisted prescription drafting for doctors."
              />
              <FeatureCard 
                icon={<Globe className="w-10 h-10 text-primary" />}
                title="Multi-Role Portals"
                description="Secure, specialized dashboards for Patients, Doctors, Pharmacists, and System Admins."
              />
              <FeatureCard 
                icon={<Zap className="w-10 h-10 text-primary" />}
                title="Priority Emergency"
                description="One-tap SOS triggers that notify local ambulance services and nearby medical staff."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-20 px-6">
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t text-center text-sm font-bold text-muted-foreground/60 uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Nabha Healthcare Technologies.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-10 bg-muted/30 rounded-[2.5rem] hover:bg-white hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-500 border-2 border-transparent hover:border-primary/5 group">
      <div className="mb-8 p-5 bg-white rounded-3xl w-fit shadow-xl group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-2xl font-headline font-black mb-4 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-muted-foreground text-lg font-medium leading-relaxed">{description}</p>
    </div>
  );
}
