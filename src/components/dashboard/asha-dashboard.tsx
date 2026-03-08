
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  Users, 
  Heart, 
  Plus, 
  MapPin, 
  AlertTriangle, 
  Microscope, 
  Stethoscope,
  Loader2
} from "lucide-react"

export function ASHADashboard() {
  const { toast } = useToast();
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegisterPatient = () => {
    setIsRegistering(true);
    // Simulate offline registration process
    setTimeout(() => {
      toast({
        title: "Patient Registered (Offline)",
        description: "Data will be synced when connection is available.",
      });
      setIsRegistering(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-headline font-bold">ASHA Portal - Sonipat Rural</h1>
          <p className="text-muted-foreground">Community health monitoring and support</p>
        </div>
        <div className="flex gap-2">
          <Button 
            className="rounded-xl font-bold gap-2"
            onClick={handleRegisterPatient}
            disabled={isRegistering}
          >
            {isRegistering ? <Loader2 className="animate-spin h-4 w-4" /> : <Plus className="w-4 h-4" />}
            Register Patient
          </Button>
          <Button variant="destructive" className="rounded-xl font-bold gap-2" onClick={() => toast({ title: "Emergency Triggered", variant: "destructive" })}>
            <AlertTriangle className="w-4 h-4" /> Trigger Emergency
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-md border-none bg-white">
          <CardContent className="p-6 space-y-2">
            <Users className="w-6 h-6 text-primary" />
            <h3 className="text-2xl font-headline font-bold">142</h3>
            <p className="text-xs text-muted-foreground">Total Households</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-none bg-white">
          <CardContent className="p-6 space-y-2">
            <Heart className="w-6 h-6 text-accent-foreground" />
            <h3 className="text-2xl font-headline font-bold">8</h3>
            <p className="text-xs text-muted-foreground">Active Pregnancies</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-none bg-white">
          <CardContent className="p-6 space-y-2">
            <Microscope className="w-6 h-6 text-primary" />
            <h3 className="text-2xl font-headline font-bold">24</h3>
            <p className="text-xs text-muted-foreground">Immunization Due</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-none bg-white">
          <CardContent className="p-6 space-y-2">
            <Stethoscope className="w-6 h-6 text-primary" />
            <h3 className="text-2xl font-headline font-bold">12</h3>
            <p className="text-xs text-muted-foreground">Vitals Uploaded Today</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle>Recent Patient Registrations</CardTitle>
            <CardDescription>Offline-first mode compatible</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 border rounded-xl hover:bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-muted rounded-full flex items-center justify-center font-bold text-sm">
                    {String.fromCharCode(64 + i)}
                  </div>
                  <div>
                    <p className="font-bold">Patient Name {i}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" /> Block B, Sector 4</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="rounded-lg" onClick={() => toast({ title: "Vitals form opened" })}>Upload Vitals</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle>Medicine Adherence Tracking</CardTitle>
            <CardDescription>Monitoring chronic disease patients</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-accent/10 rounded-2xl border-2 border-accent/20">
              <div className="flex justify-between mb-2">
                <span className="font-bold text-sm">Anti-Hypertension Adherence</span>
                <span className="text-sm font-bold">92%</span>
              </div>
              <div className="h-2 bg-white rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[92%]"></div>
              </div>
            </div>
            <div className="p-4 bg-primary/5 rounded-2xl border-2 border-primary/10">
              <div className="flex justify-between mb-2">
                <span className="font-bold text-sm">Diabetes Medication Adherence</span>
                <span className="text-sm font-bold">78%</span>
              </div>
              <div className="h-2 bg-white rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[78%]"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
