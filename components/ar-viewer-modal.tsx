"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Camera, CheckCircle2, AlertCircle } from "lucide-react"

interface ARViewerModalProps {
  isOpen: boolean
  onClose: () => void
  productName: string
}

export function ARViewerModal({ isOpen, onClose, productName }: ARViewerModalProps) {
  const [arSupported, setArSupported] = useState(true)
  const [cameraPermission, setCameraPermission] = useState<"granted" | "denied" | "prompt">("prompt")

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      stream.getTracks().forEach((track) => track.stop())
      setCameraPermission("granted")
    } catch (error) {
      setCameraPermission("denied")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">AR Try-On Experience</DialogTitle>
          <DialogDescription>See how {productName} looks on you in real-time</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* AR Preview Area */}
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
            {cameraPermission === "granted" ? (
              <div className="text-center space-y-4">
                <Camera className="h-16 w-16 mx-auto text-muted-foreground animate-pulse" />
                <p className="text-sm text-muted-foreground">AR camera view would appear here</p>
                <div className="absolute inset-0 border-2 border-accent/50 rounded-lg pointer-events-none" />
              </div>
            ) : (
              <div className="text-center space-y-4 p-6">
                <Camera className="h-16 w-16 mx-auto text-muted-foreground" />
                <div className="space-y-2">
                  <p className="font-medium">Camera Access Required</p>
                  <p className="text-sm text-muted-foreground">Allow camera access to try on jewelry virtually</p>
                </div>
              </div>
            )}
          </div>

          {/* Features */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Real-time visualization</p>
                <p className="text-xs text-muted-foreground">See how the jewelry looks from every angle</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Accurate sizing</p>
                <p className="text-xs text-muted-foreground">Get a true sense of scale and proportion</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Capture & share</p>
                <p className="text-xs text-muted-foreground">Take photos to share with friends and family</p>
              </div>
            </div>
          </div>

          {/* Browser Support Notice */}
          {!arSupported && (
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm text-amber-900">AR not supported on this device</p>
                <p className="text-xs text-amber-700 mt-1">
                  Try opening this page on a mobile device with AR capabilities
                </p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            {cameraPermission !== "granted" ? (
              <Button className="flex-1" onClick={requestCameraPermission}>
                <Camera className="mr-2 h-4 w-4" />
                Enable Camera
              </Button>
            ) : (
              <Button className="flex-1 bg-accent hover:bg-accent/90">Start AR Experience</Button>
            )}
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
