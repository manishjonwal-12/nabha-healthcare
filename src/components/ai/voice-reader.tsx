"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX, Loader2 } from "lucide-react"
import { textToSpeech } from "@/ai/flows/tts-flow"
import { useTranslation } from "@/components/i18n/language-provider"

interface VoiceReaderProps {
  text: string;
  variant?: "default" | "outline" | "ghost" | "secondary";
  className?: string;
}

export function VoiceReader({ text, variant = "outline", className }: VoiceReaderProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { t } = useTranslation()

  const handleToggle = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
      setIsPlaying(false)
      return
    }

    setIsLoading(true)
    try {
      const { audioUri } = await textToSpeech({ text })
      
      if (!audioRef.current) {
        audioRef.current = new Audio()
      }
      
      audioRef.current.src = audioUri
      audioRef.current.onended = () => setIsPlaying(false)
      await audioRef.current.play()
      setIsPlaying(true)
    } catch (error) {
      console.error("TTS failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button 
      variant={variant} 
      size="sm" 
      className={className} 
      onClick={handleToggle}
      disabled={isLoading || !text}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin mr-2" />
      ) : isPlaying ? (
        <VolumeX className="w-4 h-4 mr-2" />
      ) : (
        <Volume2 className="w-4 h-4 mr-2" />
      )}
      {isPlaying ? t('stopAI') : t('listenAI')}
    </Button>
  )
}
