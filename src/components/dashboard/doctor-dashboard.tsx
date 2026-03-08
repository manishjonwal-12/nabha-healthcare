
"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { doctorAIAssistedPrescription } from "@/ai/flows/doctor-ai-assisted-prescription-flow"
import { VoiceReader } from "@/components/ai/voice-reader"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, addDoc, serverTimestamp, query, orderBy, limit } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import { 
  Users, 
  Stethoscope, 
  Clock, 
  Video, 
  CheckCircle, 
  Loader2, 
  Sparkles, 
  FileSignature, 
  AlertCircle,
  ClipboardList,
  History
} from "lucide-react"

export function DoctorDashboard() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  const [notes, setNotes] = useState("")
  const [isDrafting, setIsDrafting] = useState(false)
  const [isDispatching, setIsDispatching] = useState(false)
  const [aiDraft, setAiDraft] = useState<string | null>(null)

  const effectiveUid = user?.uid || "demo_guest_doctor";

  // Real-time prescriptions collection
  const presQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "prescriptions"), orderBy("issuedAt", "desc"), limit(5));
  }, [db]);

  const { data: recentPrescriptions } = useCollection(presQuery);

  const handleDraftPrescription = async () => {
    if (!notes.trim()) return
    setIsDrafting(true)
    try {
      const res = await doctorAIAssistedPrescription({
        consultationNotes: notes
      })
      setAiDraft(res.prescriptionDraft)
    } catch (err) {
      console.error(err)
    } finally {
      setIsDrafting(false)
    }
  }

  const handleDispatch = () => {
    if (!db || !aiDraft) return;
    setIsDispatching(true);

    const prescriptionData = {
      patientId: "Rahul Verma",
      doctorId: effectiveUid,
      medications: aiDraft,
      notes: notes,
      issuedAt: serverTimestamp()
    };

    const presRef = collection(db, "prescriptions");
    addDoc(presRef, prescriptionData)
      .then(() => {
        toast({
          title: "Prescription Dispatched",
          description: "Digitally signed and sent to patient and pharmacy.",
        });
        setAiDraft(null);
        setNotes("");
      })
      .catch(async (err) => {
        const pErr = new FirestorePermissionError({
          path: "prescriptions",
          operation: "create",
          requestResourceData: prescriptionData
        });
        errorEmitter.emit("permission-error", pErr);
      })
      .finally(() => setIsDispatching(false));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20 max-w-7xl mx-auto">
      <div className="lg:col-span-4 space-y-6">
        <Card className="rounded-[2.5rem] shadow-xl border-none bg-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              Appointment Queue
            </CardTitle>
            <CardDescription className="font-medium">Prioritized by medical severity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border-2 border-destructive/20 bg-destructive/5 rounded-3xl space-y-4 transition-all hover:scale-[1.02]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-black text-lg block">Rahul Verma</span>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">ID: #9901</span>
                </div>
                <Badge variant="destructive" className="rounded-lg font-black tracking-widest px-3">CRITICAL</Badge>
              </div>
              <div className="p-3 bg-white/50 rounded-2xl text-xs font-medium text-destructive">
                Symptoms: Severe chest pain, nausea. High risk analysis.
              </div>
              <Button className="w-full rounded-2xl bg-destructive hover:bg-destructive/90 font-black h-12">Consult Now</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[2.5rem] shadow-xl border-none bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-black flex items-center gap-3">
               <History className="w-5 h-5 text-muted-foreground" />
               Live History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPrescriptions && recentPrescriptions.length > 0 ? (
              recentPrescriptions.map((pres: any) => (
                <div key={pres.id} className="flex items-center gap-4 p-3 hover:bg-muted/50 rounded-2xl transition-all cursor-pointer group border border-transparent hover:border-muted">
                  <div className="h-12 w-12 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <FileSignature className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-sm">{pres.patientId}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      {pres.issuedAt?.toDate ? pres.issuedAt.toDate().toLocaleTimeString() : 'Just now'}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center p-6 text-muted-foreground text-sm">No prescriptions issued yet.</div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-8 space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-headline font-black tracking-tight">Session: Rahul Verma</h1>
            <div className="text-muted-foreground text-lg font-medium flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Live Consultation in progress
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-2xl border-2 h-14 px-6 font-black hover:bg-primary/5">
              <Video className="w-5 h-5 mr-3" /> 
              Camera
            </Button>
            <Button className="rounded-2xl h-14 px-10 font-black shadow-xl shadow-primary/20">
              <CheckCircle className="w-5 h-5 mr-3" /> 
              Complete
            </Button>
          </div>
        </header>

        <Card className="rounded-[3rem] border-none shadow-2xl bg-white/80 backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-5">
             <ClipboardList className="w-64 h-64" />
          </div>
          <CardHeader className="p-10 pb-0">
            <CardTitle className="text-2xl font-black flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-primary" />
              AI Consultation Assistant
            </CardTitle>
            <CardDescription className="text-lg font-medium">Notes will be analyzed to draft a prescription instantly.</CardDescription>
          </CardHeader>
          <CardContent className="p-10 space-y-8">
            <Textarea 
              placeholder="e.g. Patient presents with acute hypertension, BP 160/100, reports dizziness..."
              className="min-h-[220px] rounded-[2rem] text-lg p-8 border-muted bg-white focus:ring-primary/20 shadow-inner"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <Button 
              className="w-full rounded-[1.5rem] py-8 text-xl font-black gap-4 shadow-2xl shadow-primary/30 transition-all active:scale-95"
              onClick={handleDraftPrescription}
              disabled={isDrafting || !notes}
            >
              {isDrafting ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
              Generate Draft
            </Button>

            {aiDraft && (
              <div className="mt-10 space-y-6 animate-in fade-in slide-in-from-top-6 duration-700">
                <div className="bg-muted/30 p-10 rounded-[2.5rem] border-4 border-dashed border-primary/10 relative">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <h4 className="font-headline text-xl font-black flex items-center gap-3 text-primary">
                      AI Prescription Draft
                    </h4>
                    <VoiceReader text={aiDraft} className="h-10 rounded-2xl px-6 font-bold" variant="secondary" />
                  </div>
                  <div className="whitespace-pre-wrap font-mono text-base text-primary/80 leading-relaxed bg-white/50 p-6 rounded-2xl">
                    {aiDraft}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    className="flex-1 rounded-2xl h-16 font-black gap-3 text-lg shadow-xl shadow-primary/20"
                    onClick={handleDispatch}
                    disabled={isDispatching}
                  >
                    {isDispatching ? <Loader2 className="animate-spin" /> : <FileSignature className="w-6 h-6" />}
                    Sign & Dispatch
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
