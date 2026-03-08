
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SymptomAnalyzer } from "@/components/ai/symptom-analyzer"
import { VideoCall } from "@/components/telemedicine/video-call"
import { useTranslation } from "@/components/i18n/language-provider"
import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import { 
  Calendar, 
  Clock, 
  FileText, 
  Activity, 
  PhoneCall, 
  MapPin, 
  AlertCircle,
  TrendingUp,
  Droplets,
  Heart,
  Loader2
} from "lucide-react"

export function PatientDashboard() {
  const [isCalling, setIsCalling] = useState(false);
  const [isTriggeringSOS, setIsTriggeringSOS] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const { t } = useTranslation();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  // Demo fallback UID
  const effectiveUid = user?.uid || "demo_guest_patient";

  const handleTriggerSOS = () => {
    if (!db) return;
    setIsTriggeringSOS(true);
    
    const sosData = {
      patientId: effectiveUid,
      timestamp: serverTimestamp(),
      location: "Current GPS Location (Simulated)",
      status: "triggered"
    };

    const logsRef = collection(db, "emergencyLogs");
    addDoc(logsRef, sosData)
      .then(() => {
        toast({
          title: "SOS Triggered!",
          description: "Emergency services and nearby doctors have been notified.",
          variant: "destructive"
        });
      })
      .catch(async (err) => {
        const pErr = new FirestorePermissionError({
          path: "emergencyLogs",
          operation: "create",
          requestResourceData: sosData
        });
        errorEmitter.emit("permission-error", pErr);
      })
      .finally(() => setIsTriggeringSOS(false));
  };

  const handleBookAppointment = () => {
    if (!db) return;
    setIsBooking(true);

    const appointmentData = {
      patientId: effectiveUid,
      doctorId: "pending_assignment",
      dateTime: serverTimestamp(),
      status: "pending",
      type: "General Consultation"
    };

    const apptRef = collection(db, "appointments");
    addDoc(apptRef, appointmentData)
      .then(() => {
        toast({
          title: "Request Sent",
          description: "Your consultation request has been placed in the queue.",
        });
      })
      .catch(async (err) => {
        const pErr = new FirestorePermissionError({
          path: "appointments",
          operation: "create",
          requestResourceData: appointmentData
        });
        errorEmitter.emit("permission-error", pErr);
      })
      .finally(() => setIsBooking(false));
  };

  if (isCalling) {
    return <VideoCall onEndCall={() => setIsCalling(false)} doctorName="Dr. Ananya Sharma" />;
  }

  return (
    <div className="space-y-10 pb-24 max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-black tracking-tight">{t('hello')}, {user?.displayName || 'Guest User'} 👋</h1>
          <p className="text-muted-foreground text-lg font-medium">{t('yourHealthUpdate')}</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="bg-white p-2 rounded-2xl shadow-sm border flex items-center gap-3 px-4">
              <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Connected Device</span>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <VitalCard icon={<Heart className="text-red-500" />} label="Heart Rate" value="72" unit="bpm" status="normal" />
        <VitalCard icon={<Droplets className="text-blue-500" />} label="Blood Sugar" value="98" unit="mg/dL" status="normal" />
        <VitalCard icon={<TrendingUp className="text-green-500" />} label="BP" value="120/80" unit="mmHg" status="normal" />
        <VitalCard icon={<Activity className="text-orange-500" />} label="Oxygen" value="99" unit="%" status="normal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-headline font-black">{t('symptomAnalysis')}</h2>
              <Badge variant="outline" className="rounded-full px-4 py-1 font-bold bg-primary/5 border-primary/20 text-primary">AI POWERED</Badge>
            </div>
            <SymptomAnalyzer />
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-headline font-black">Treatment Adherence</h2>
            </div>
            <Card className="rounded-3xl shadow-lg border-none overflow-hidden">
               <CardContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between font-bold text-sm">
                      <span>Antibiotics (5 days left)</span>
                      <span className="text-primary">80% Complete</span>
                    </div>
                    <Progress value={80} className="h-3 rounded-full" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between font-bold text-sm">
                      <span>Vitamin C Supplement</span>
                      <span className="text-accent">100% Complete</span>
                    </div>
                    <Progress value={100} className="h-3 rounded-full" />
                  </div>
               </CardContent>
            </Card>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <Card className="bg-primary text-white border-none shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-[2.5rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
               <AlertCircle className="w-32 h-32" />
            </div>
            <CardContent className="p-10 space-y-8 relative z-10">
              <div className="space-y-4">
                <Badge className="bg-white/20 text-white font-black border-none px-4 py-1">{t('priority')}</Badge>
                <h3 className="font-headline text-3xl font-black leading-tight">{t('emergencySos')}</h3>
                <p className="text-primary-foreground/90 font-medium">{t('emergencyDesc')}</p>
              </div>
              <Button 
                variant="secondary" 
                className="w-full font-black py-8 text-destructive rounded-2xl hover:bg-white text-lg shadow-xl"
                onClick={handleTriggerSOS}
                disabled={isTriggeringSOS}
              >
                {isTriggeringSOS ? <Loader2 className="animate-spin mr-2" /> : null}
                {t('triggerEmergency')}
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] shadow-xl border-none bg-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                {t('nextAppointment')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4 bg-muted/40 p-4 rounded-3xl border border-muted">
                <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-md">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-black text-lg">Today, 4:30 PM</p>
                  <p className="text-sm font-bold text-muted-foreground">Dr. Ananya Sharma</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Button 
                  className="w-full rounded-2xl py-7 text-lg font-black gap-3 shadow-2xl shadow-primary/30"
                  onClick={() => setIsCalling(true)}
                >
                  <PhoneCall className="w-5 h-5" />
                  {t('joinVideoCall')}
                </Button>
                <Button 
                  variant="outline"
                  className="w-full rounded-2xl py-6 font-bold"
                  onClick={handleBookAppointment}
                  disabled={isBooking}
                >
                  {isBooking ? <Loader2 className="animate-spin mr-2" /> : null}
                  {t('bookConsultation')}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] shadow-xl border-none bg-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-3">
                <div className="p-2 bg-accent/20 rounded-xl">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                {t('healthRecords')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <RecordItem title="Prescription #42" date="2 days ago" />
              <RecordItem title="CBC Lab Test" date="Last Week" />
              <Button variant="ghost" className="w-full text-primary font-black mt-2 hover:bg-primary/5 rounded-xl">{t('viewAllRecords')}</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function VitalCard({ icon, label, value, unit, status }: { icon: React.ReactNode, label: string, value: string, unit: string, status: string }) {
  return (
    <Card className="rounded-3xl border-none shadow-md hover:shadow-xl transition-all p-6 space-y-4">
       <div className="flex items-center justify-between">
          <div className="p-2 bg-muted/50 rounded-xl">{icon}</div>
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 py-0.5 text-[10px] font-black uppercase tracking-widest">{status}</Badge>
       </div>
       <div>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{label}</p>
          <div className="flex items-baseline gap-1">
             <span className="text-2xl font-black">{value}</span>
             <span className="text-xs font-bold text-muted-foreground">{unit}</span>
          </div>
       </div>
    </Card>
  )
}

function RecordItem({ title, date }: { title: string, date: string }) {
  return (
    <div className="flex justify-between items-center p-4 hover:bg-muted/50 rounded-2xl transition-colors cursor-pointer border border-transparent hover:border-muted shadow-sm hover:shadow-md">
      <span className="text-sm font-bold text-primary">{title}</span>
      <Badge variant="secondary" className="font-bold text-[10px] rounded-lg">{date}</Badge>
    </div>
  )
}
