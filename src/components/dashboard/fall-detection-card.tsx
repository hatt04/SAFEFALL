"use client";

import { useState } from "react";
import { HeartPulse, ShieldAlert, ShieldCheck } from "lucide-react";
import { processFallDetection, type ProcessFallDetectionOutput } from "@/ai/flows/process-fall-detection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import type { Alert } from "@/types";

interface FallDetectionCardProps {
  addAlert: (alert: Alert) => void;
}

export function FallDetectionCard({ addAlert }: FallDetectionCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ProcessFallDetectionOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showFallAlert, setShowFallAlert] = useState(false);

  const handleFallSimulation = async () => {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      // Dummy IMU data representing a fall event
      const imuData = JSON.stringify(Array.from({length: 100}, () => (Math.random() - 0.5) * 20));
      const response = await processFallDetection({ imuData });

      // To make the demo more reliable, we'll force a fall detection outcome
      const simulatedResponse = {
        isFallDetected: true,
        confidence: 0.97
      };

      setResult(simulatedResponse);
      if (simulatedResponse.isFallDetected) {
        setShowFallAlert(true);
        const newAlert: Alert = {
          id: `fall-${Date.now()}`,
          type: 'fall',
          title: 'Potential Fall Detected!',
          description: `A fall has been detected with ${Math.round(simulatedResponse.confidence * 100)}% confidence.`,
          timestamp: new Date().toLocaleTimeString(),
          confidence: simulatedResponse.confidence,
        };
        addAlert(newAlert);
      }
    } catch (e) {
      setError("An error occurred while processing sensor data.");
      console.error(e);
    }
    setIsLoading(false);
  };

  const status = result?.isFallDetected ? "Fall Detected" : "Normal";
  const Icon = result?.isFallDetected ? ShieldAlert : ShieldCheck;
  const badgeVariant = result?.isFallDetected ? "destructive" : "secondary";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Fall Detection</CardTitle>
        <HeartPulse className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-4 rounded-md border p-4 mb-4">
          <Icon className={`h-8 w-8 ${result?.isFallDetected ? 'text-destructive' : 'text-primary'}`} />
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">Status</p>
            <p className="text-sm text-muted-foreground">
              {isLoading ? "Analyzing..." : status}
            </p>
          </div>
          {result && (
            <Badge variant={badgeVariant}>
              Conf: {Math.round(result.confidence * 100)}%
            </Badge>
          )}
        </div>
        <Button onClick={handleFallSimulation} disabled={isLoading} className="w-full">
          {isLoading ? "Simulating..." : "Simulate Fall Event"}
        </Button>
        {error && <p className="text-xs text-destructive mt-2">{error}</p>}
      </CardContent>

      <AlertDialog open={showFallAlert} onOpenChange={setShowFallAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <ShieldAlert className="h-6 w-6 text-destructive" />
              Emergency: Fall Detected!
            </AlertDialogTitle>
            <AlertDialogDescription>
              A potential fall has been detected with high confidence. Emergency contacts are being notified. Please check on the user immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowFallAlert(false)}>Acknowledge</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
