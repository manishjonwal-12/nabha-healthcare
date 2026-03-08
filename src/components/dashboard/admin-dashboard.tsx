
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCollection } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { useFirestore } from "@/firebase"
import { useMemo } from "react"
import { 
  BarChart3, 
  Users, 
  ShieldCheck, 
  Activity, 
  AlertCircle, 
  TrendingUp, 
  Settings,
  Clock
} from "lucide-react"

export function AdminDashboard() {
  const db = useFirestore()
  
  const sosQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "emergencyLogs"), orderBy("timestamp", "desc"), limit(5));
  }, [db]);

  const { data: recentSos, loading: sosLoading } = useCollection(sosQuery);

  return (
    <div className="space-y-8 pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-headline font-bold">System Administrator</h1>
          <p className="text-muted-foreground">Live monitoring of Nabha Healthcare Network</p>
        </div>
        <Button variant="outline" className="rounded-xl"><Settings className="w-4 h-4 mr-2" /> System Config</Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-md border-none">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Network Doctors</p>
              <h3 className="text-2xl font-headline font-bold">84</h3>
            </div>
            <div className="p-3 bg-primary/10 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-none">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Live Sessions</p>
              <h3 className="text-2xl font-headline font-bold">1,248</h3>
            </div>
            <div className="p-3 bg-accent/20 rounded-xl">
              <Activity className="w-6 h-6 text-accent-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-none">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Monthly Revenue</p>
              <h3 className="text-2xl font-headline font-bold">₹24.8L</h3>
            </div>
            <div className="p-3 bg-green-100 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-none bg-destructive/5">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Active Emergencies</p>
              <h3 className="text-2xl font-headline font-bold text-destructive">
                {recentSos?.filter(s => s.status === 'triggered').length || 0}
              </h3>
            </div>
            <div className="p-3 bg-destructive/10 rounded-xl">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-destructive" />
                Live SOS Emergency Log
              </CardTitle>
              <CardDescription>Real-time alerts from the patient network</CardDescription>
            </div>
            <Badge variant="destructive" className="animate-pulse">LIVE FEED</Badge>
          </CardHeader>
          <CardContent className="p-0">
            {sosLoading ? (
              <div className="p-10 text-center text-muted-foreground">Connecting to live feed...</div>
            ) : recentSos && recentSos.length > 0 ? (
              <div className="divide-y">
                {recentSos.map((log: any) => (
                  <div key={log.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-destructive/10 rounded-full">
                        <AlertCircle className="w-4 h-4 text-destructive" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Patient ID: {log.patientId.slice(0, 8)}...</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {log.timestamp?.toDate ? log.timestamp.toDate().toLocaleTimeString() : 'Just now'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                       <Badge variant="outline" className="text-destructive border-destructive/20">{log.location}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center text-muted-foreground">No active emergencies reported.</div>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle>System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                   <span>Server Load</span>
                   <span>24%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[24%]" />
                </div>
             </div>
             <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                   <span>Database Latency</span>
                   <span>12ms</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                   <div className="h-full bg-accent w-[12%]" />
                </div>
             </div>
             <div className="pt-4">
                <Button className="w-full rounded-xl" variant="outline">View Full Analytics</Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
