"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile 
} from "firebase/auth"
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore"
import { useAuth, useFirestore } from "@/firebase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { Loader2, LogIn, UserPlus } from "lucide-react"
import { errorEmitter } from '@/firebase/error-emitter'
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors'

interface AuthFormProps {
  mode: 'login' | 'register'
  setMode: (mode: 'login' | 'register') => void
}

export function AuthForm({ mode, setMode }: AuthFormProps) {
  const auth = useAuth()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [role, setRole] = useState<'patient' | 'doctor'>('patient')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!auth || !db) return

    setIsLoading(true)
    try {
      if (mode === 'register') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password)
        const user = userCredential.user

        await updateProfile(user, { displayName })

        const userData = {
          uid: user.uid,
          email: user.email,
          displayName,
          role,
          createdAt: serverTimestamp(),
          medicalHistory: "",
          allergies: ""
        }

        const userDocRef = doc(db, "users", user.uid)

        setDoc(userDocRef, userData)
          .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
              path: userDocRef.path,
              operation: 'create',
              requestResourceData: userData,
            } satisfies SecurityRuleContext);
            errorEmitter.emit('permission-error', permissionError);
          });

        router.push(`/dashboard?role=${role}`)
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password)
        const user = userCredential.user

        const userDocRef = doc(db, "users", user.uid)
        try {
          const userDoc = await getDoc(userDocRef)
          if (userDoc.exists()) {
            const userData = userDoc.data()
            router.push(`/dashboard?role=${userData.role || 'patient'}`)
          } else {
            router.push(`/dashboard?role=patient`)
          }
        } catch (err) {
          router.push(`/dashboard?role=patient`)
        }
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: error.message || "An unexpected error occurred. Please check if Identity Toolkit API is enabled.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
      {mode === 'register' && (
        <div className="space-y-1.5 md:space-y-2">
          <Label htmlFor="name" className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
          <Input 
            id="name" 
            placeholder="Dr. John Doe / Sarah Miller" 
            className="rounded-xl md:rounded-2xl h-11 md:h-12 border-primary/10"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />
        </div>
      )}

      <div className="space-y-1.5 md:space-y-2">
        <Label htmlFor="email" className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground ml-1">Email Address</Label>
        <Input 
          id="email" 
          type="email" 
          placeholder="name@example.com" 
          className="rounded-xl md:rounded-2xl h-11 md:h-12 border-primary/10"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="space-y-1.5 md:space-y-2">
        <Label htmlFor="password" className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground ml-1">Password</Label>
        <Input 
          id="password" 
          type="password" 
          placeholder="••••••••"
          className="rounded-xl md:rounded-2xl h-11 md:h-12 border-primary/10"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {mode === 'register' && (
        <div className="space-y-3 md:space-y-4 pt-1">
          <Label className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground ml-1">Choose Your Role</Label>
          <RadioGroup 
            value={role} 
            onValueChange={(val: any) => setRole(val)}
            className="grid grid-cols-2 gap-3 md:gap-4"
          >
            <div className="flex items-center space-x-2 border rounded-xl md:rounded-2xl p-3 md:p-4 cursor-pointer hover:bg-primary/5 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
              <RadioGroupItem value="patient" id="patient" />
              <Label htmlFor="patient" className="font-black cursor-pointer text-sm md:text-base">Patient</Label>
            </div>
            <div className="flex items-center space-x-2 border rounded-xl md:rounded-2xl p-3 md:p-4 cursor-pointer hover:bg-primary/5 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
              <RadioGroupItem value="doctor" id="doctor" />
              <Label htmlFor="doctor" className="font-black cursor-pointer text-sm md:text-base">Doctor</Label>
            </div>
          </RadioGroup>
        </div>
      )}

      <Button 
        type="submit" 
        className="w-full rounded-xl md:rounded-2xl h-12 md:h-14 font-black text-base md:text-lg gap-2 shadow-xl shadow-primary/20 mt-2 md:mt-4"
        disabled={isLoading}
      >
        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : mode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
        {mode === 'login' ? 'Sign In' : 'Create Account'}
      </Button>

      <div className="text-center pt-2 md:pt-4">
        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          className="text-xs md:text-sm font-bold text-primary hover:underline transition-all"
        >
          {mode === 'login' ? "Don't have an account? Register" : "Already have an account? Sign In"}
        </button>
      </div>
    </form>
  )
}
