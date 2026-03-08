
"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { useFirestore, useCollection } from "@/firebase"
import { collection, query, orderBy, limit, doc, deleteDoc } from "firebase/firestore"
import { 
  Package, 
  Truck, 
  Search, 
  Pill, 
  ClipboardList, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Clock,
  User
} from "lucide-react"

export function PharmacyDashboard() {
  const { toast } = useToast();
  const db = useFirestore();
  const [processingId, setProcessingId] = useState<string | null>(null);

  const presQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "prescriptions"), orderBy("issuedAt", "desc"), limit(20));
  }, [db]);

  const { data: prescriptions, loading } = useCollection(presQuery);

  const handleProcessOrder = (id: string) => {
    setProcessingId(id);
    // In a real app, we'd update a 'status' field. For this demo, we'll simulate a process.
    setTimeout(() => {
      toast({
        title: "Order Fulfilled",
        description: `Prescription has been prepared for dispatch.`,
      });
      setProcessingId(null);
    }, 1500);
  }

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-headline font-bold">Pharmacy Management</h1>
          <p className="text-muted-foreground">Real-time digital prescription fulfillment</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-xl"><ClipboardList className="w-4 h-4 mr-2" /> Stock Inventory</Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary/5 border-none shadow-sm">
          <CardContent className="p-6 text-center space-y-2">
            <h3 className="text-3xl font-headline font-bold text-primary">{prescriptions?.length || 0}</h3>
            <p className="text-sm font-medium">Incoming Requests</p>
          </CardContent>
        </Card>
        <Card className="bg-accent/10 border-none shadow-sm">
          <CardContent className="p-6 text-center space-y-2">
            <h3 className="text-3xl font-headline font-bold text-accent-foreground">Available</h3>
            <p className="text-sm font-medium">Inventory System Online</p>
          </CardContent>
        </Card>
        <Card className="bg-muted border-none shadow-sm">
          <CardContent className="p-6 text-center space-y-2">
            <h3 className="text-3xl font-headline font-bold">100%</h3>
            <p className="text-sm font-medium">Digital Signature Match</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-lg">
        <CardHeader className="border-b pb-4">
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Live Fulfillment Queue
          </CardTitle>
          <CardDescription>Digitally signed prescriptions awaiting preparation</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-20 text-center text-muted-foreground">Monitoring network for new prescriptions...</div>
          ) : prescriptions && prescriptions.length > 0 ? (
            <div className="divide-y">
              {prescriptions.map((pres: any) => (
                <div key={pres.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 hover:bg-muted/30 transition-colors gap-4">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                      <Pill className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-primary">RX-{pres.id.slice(0, 6).toUpperCase()}</span>
                        <Badge variant="outline" className="text-[10px] font-bold">NEW</Badge>
                      </div>
                      <p className="text-sm font-bold flex items-center gap-1 mt-1">
                        <User className="w-3 h-3" /> {pres.patientId}
                      </p>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                        Issued: {pres.issuedAt?.toDate ? pres.issuedAt.toDate().toLocaleString() : 'Just now'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button 
                      size="sm" 
                      className="rounded-xl font-bold px-6 h-10"
                      onClick={() => handleProcessOrder(pres.id)}
                      disabled={processingId === pres.id}
                    >
                      {processingId === pres.id ? <Loader2 className="animate-spin h-4 w-4" /> : 'Prepare Medicine'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-20 text-center text-muted-foreground">No pending prescriptions in the network.</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
