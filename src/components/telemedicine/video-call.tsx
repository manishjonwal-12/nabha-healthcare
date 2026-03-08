
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { 
  Camera, 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  PhoneOff, 
  Maximize2,
  User,
  MoreVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoCallProps {
  onEndCall: () => void;
  doctorName: string;
}

export function VideoCall({ onEndCall, doctorName }: VideoCallProps) {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
      <div className="w-full max-w-6xl aspect-video relative rounded-3xl overflow-hidden bg-zinc-900 shadow-2xl">
        {/* Remote Stream (Simulation) */}
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-800">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 border-4 border-primary/40">
              <User className="w-16 h-16 text-primary" />
            </div>
            <h3 className="text-2xl font-headline font-bold text-white">{doctorName}</h3>
            <p className="text-zinc-400">Connecting to secure encrypted stream...</p>
          </div>
        </div>

        {/* Local Preview */}
        <div className="absolute bottom-6 right-6 w-1/4 aspect-video bg-zinc-700 rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl group">
          <video 
            ref={videoRef} 
            className={cn("w-full h-full object-cover", isVideoOff && "hidden")} 
            autoPlay 
            muted 
          />
          {isVideoOff && (
            <div className="w-full h-full flex items-center justify-center bg-zinc-800">
              <VideoOff className="w-8 h-8 text-zinc-500" />
            </div>
          )}
          <div className="absolute bottom-2 left-2 bg-black/50 px-2 py-1 rounded text-[10px] text-white font-bold backdrop-blur-sm">
            YOU
          </div>
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-white font-bold text-sm tracking-widest">LIVE CONSULTATION</span>
            <span className="text-zinc-400 text-sm ml-2">| 12:45</span>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
              <Maximize2 className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-8 py-4 bg-zinc-900/80 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl">
          <Button 
            variant={isMuted ? "destructive" : "secondary"} 
            size="icon" 
            className="rounded-full w-12 h-12 shadow-lg"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </Button>
          <Button 
            variant={isVideoOff ? "destructive" : "secondary"} 
            size="icon" 
            className="rounded-full w-12 h-12 shadow-lg"
            onClick={() => setIsVideoOff(!isVideoOff)}
          >
            {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
          </Button>
          <Button 
            variant="destructive" 
            size="lg" 
            className="rounded-full px-8 h-12 font-bold shadow-lg gap-2"
            onClick={onEndCall}
          >
            <PhoneOff className="w-5 h-5" />
            End Call
          </Button>
        </div>

        {/* Permission Alert */}
        {hasCameraPermission === false && (
          <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
            <Alert variant="destructive" className="max-w-md bg-zinc-900 border-destructive/50">
              <AlertTitle className="flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Camera Access Required
              </AlertTitle>
              <AlertDescription>
                We need access to your camera and microphone to start the consultation. Please enable them in your browser settings.
              </AlertDescription>
              <Button variant="outline" className="mt-4 w-full" onClick={() => window.location.reload()}>
                Try Again
              </Button>
            </Alert>
          </div>
        )}
      </div>
      <p className="mt-6 text-zinc-500 text-sm">Secure end-to-end encrypted connection • Powered by Nabha Healthcare</p>
    </div>
  );
}
