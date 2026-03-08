
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { patientAISymptomAnalysis, PatientAISymptomAnalysisOutput } from "@/ai/flows/patient-ai-symptom-analysis-flow"
import { Loader2, Send, AlertTriangle, CheckCircle, Flame, CalendarCheck } from "lucide-react"
import { VoiceReader } from "./voice-reader"
import { useTranslation } from "@/components/i18n/language-provider"
import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

export function SymptomAnalyzer() {
  const { t } = useTranslation()
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  const [symptoms, setSymptoms] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isBooking, setIsBooking] = useState(false)
  const [result, setResult] = useState<PatientAISymptomAnalysisOutput | null>(null)

  const effectiveUid = user?.uid || "demo_guest_patient";

  const handleAnalyze = async () => {
    if (!symptoms.trim()) return
    setIsLoading(true)
    try {
      const res = await patientAISymptomAnalysis({
        symptomsText: symptoms,
        medicalHistory: "Retrieved from secure profile.",
        allergies: "None reported."
      })
      setResult(res)
    } catch (error) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not reach AI services. Please try again."
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveToHistory = () => {
    if (!db || !result) return;
    setIsSaving(true);

    const logData = {
      userId: effectiveUid,
      symptoms: symptoms,
      summary: result.summary,
      riskScore: result.riskScore,
      timestamp: serverTimestamp()
    };

    const historyRef = collection(db, "symptomHistory");
    addDoc(historyRef, logData)
      .then(() => {
        toast({
          title: "Saved to History",
          description: "This analysis has been added to your health records.",
        });
      })
      .catch(async (err) => {
        const pErr = new FirestorePermissionError({
          path: "symptomHistory",
          operation: "create",
          requestResourceData: logData
        });
        errorEmitter.emit("permission-error", pErr);
      })
      .finally(() => setIsSaving(false));
  };

  const handleBookConsultation = () => {
    if (!db || !result) return;
    setIsBooking(true);

    const appointmentData = {
      patientId: effectiveUid,
      patientName: "Guest Patient",
      doctorId: "pending_assignment",
      dateTime: serverTimestamp(),
      status: "pending",
      type: "AI-Assisted Consultation",
      notes: `Symptoms: ${symptoms}`,
      aiSummary: result.summary,
      riskLevel: result.riskScore
    };

    const apptRef = collection(db, "appointments");
    addDoc(apptRef, appointmentData)
      .then(() => {
        toast({
          title: "Consultation Requested",
          description: "Your request with AI summary has been sent to the doctor queue.",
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

  const getRiskColor = (score: string) => {
    switch (score) {
      case 'Low': return 'bg-accent/20 text-accent-foreground border-accent';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Critical': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted';
    }
  }

  const getRiskIcon = (score: string) => {
    switch (score) {
      case 'Low': return <CheckCircle className="w-4 h-4" />;
      case 'Medium': return <AlertTriangle className="w-4 h-4" />;
      case 'Critical': return <Flame className="w-4 h-4" />;
      default: return null;
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="p-2 bg-primary/10 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-primary" />
            </span>
            {t('aiSymptomChecker')}
          </CardTitle>
          <CardDescription>
            {t('describeSymptoms')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea 
            placeholder="E.g. I have a sharp pain in my lower back since yesterday, and I've been feeling slightly nauseous..."
            className="min-h-[120px] rounded-xl border-primary/10 focus:ring-primary"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
          <Button 
            onClick={handleAnalyze} 
            disabled={isLoading || !symptoms}
            className="w-full rounded-xl py-6 text-lg font-headline gap-2"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            {t('analyzeButton')}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="animate-in slide-in-from-bottom-4 fade-in duration-500 rounded-2xl overflow-hidden border-2 border-primary/5">
          <div className={`p-4 flex items-center justify-between border-b ${getRiskColor(result.riskScore)}`}>
            <div className="flex items-center gap-2 font-headline font-bold uppercase tracking-wider text-sm">
              {getRiskIcon(result.riskScore)}
              {result.riskScore} Risk Detected
            </div>
            <div className="flex items-center gap-2">
              <VoiceReader text={result.summary} className="h-8 rounded-full" />
              <Badge variant="outline" className="bg-white/50 border-none">AI Generated</Badge>
            </div>
          </div>
          <CardContent className="p-6 space-y-4 bg-white">
            <div className="space-y-2">
              <h4 className="font-headline font-bold text-lg text-primary">Summary Analysis</h4>
              <p className="text-muted-foreground leading-relaxed">{result.summary}</p>
            </div>
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Button 
                variant="outline" 
                className="flex-1 rounded-xl h-12 font-bold"
                onClick={handleSaveToHistory}
                disabled={isSaving}
              >
                {isSaving ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                {t('saveToHistory')}
              </Button>
              <Button 
                className="flex-1 rounded-xl h-12 font-bold gap-2"
                onClick={handleBookConsultation}
                disabled={isBooking}
              >
                {isBooking ? <Loader2 className="animate-spin h-4 w-4" /> : <CalendarCheck className="w-4 h-4" />}
                {t('bookConsultation')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
