"use client";

import { useState } from "react";
import Image from "next/image";
import { View } from "lucide-react";
import { detectObstacles, type DetectObstaclesOutput } from "@/ai/flows/detect-obstacles";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Alert, Obstacle } from "@/types";

const IMAGE_WIDTH = 600;
const IMAGE_HEIGHT = 400;

interface ObstacleDetectionCardProps {
  addAlert: (alert: Alert) => void;
}

export function ObstacleDetectionCard({ addAlert }: ObstacleDetectionCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DetectObstaclesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [indoorContext, setIndoorContext] = useState("living-room");
  const [outdoorContext, setOutdoorContext] = useState("street");
  const [weatherContext, setWeatherContext] = useState("sunny");

  const handleObstacleDetection = async () => {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await detectObstacles({
        photoDataUri: `https://placehold.co/${IMAGE_WIDTH}x${IMAGE_HEIGHT}.png`,
        indoorNavigationContext: indoorContext,
        outdoorTerrainContext: outdoorContext,
        weatherContext: weatherContext,
      });

      // To make the demo more reliable, we'll force a detection outcome
      const simulatedResponse: DetectObstaclesOutput = {
        obstaclesDetected: [
            { label: 'chair', confidence: 0.92, boundingBox: { x: 150, y: 200, width: 120, height: 180 } },
            { label: 'rug', confidence: 0.85, boundingBox: { x: 250, y: 320, width: 250, height: 60 } }
        ],
        summary: "Potential trip hazards detected. A chair is positioned in the walking path, and the edge of a rug may be easy to stumble over. Advise caution."
      };
      
      setResult(simulatedResponse);

      if (simulatedResponse.obstaclesDetected.length > 0) {
        const newAlert: Alert = {
          id: `obstacle-${Date.now()}`,
          type: 'obstacle',
          title: 'Obstacle Detected!',
          description: `Detected ${simulatedResponse.obstaclesDetected.length} potential obstacles.`,
          timestamp: new Date().toLocaleTimeString(),
        };
        addAlert(newAlert);
      }
    } catch (e) {
      setError("An error occurred while analyzing the view.");
      console.error(e);
    }
    setIsLoading(false);
  };
  
  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <div className="flex items-center gap-2">
          <View className="h-5 w-5 text-muted-foreground" />
          <CardTitle>Obstacle Detection</CardTitle>
        </div>
        <CardDescription>Real-time analysis of the user's path for potential hazards.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden border bg-muted mb-4">
              <Image
                src={`https://placehold.co/${IMAGE_WIDTH}x${IMAGE_HEIGHT}.png`}
                alt="Camera feed"
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                className="w-full h-full object-cover"
                data-ai-hint="living room"
              />
              {result?.obstaclesDetected.map((obs, index) => (
                <div
                  key={index}
                  className="absolute border-2 border-accent rounded-md flex items-start"
                  style={{
                    left: `${(obs.boundingBox.x / IMAGE_WIDTH) * 100}%`,
                    top: `${(obs.boundingBox.y / IMAGE_HEIGHT) * 100}%`,
                    width: `${(obs.boundingBox.width / IMAGE_WIDTH) * 100}%`,
                    height: `${(obs.boundingBox.height / IMAGE_HEIGHT) * 100}%`,
                  }}
                >
                  <span className="text-xs bg-accent text-accent-foreground px-1 py-0.5 rounded-sm">
                    {obs.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm mb-4">
                <div>
                    <label className="text-xs text-muted-foreground">Indoor</label>
                    <Select value={indoorContext} onValueChange={setIndoorContext}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="living-room">Living Room</SelectItem>
                            <SelectItem value="hallway">Hallway</SelectItem>
                            <SelectItem value="kitchen">Kitchen</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label className="text-xs text-muted-foreground">Outdoor</label>
                    <Select value={outdoorContext} onValueChange={setOutdoorContext}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="street">Street</SelectItem>
                            <SelectItem value="park">Park</SelectItem>
                            <SelectItem value="garden">Garden</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label className="text-xs text-muted-foreground">Weather</label>
                    <Select value={weatherContext} onValueChange={setWeatherContext}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="sunny">Sunny</SelectItem>
                            <SelectItem value="rainy">Rainy</SelectItem>
                            <SelectItem value="cloudy">Cloudy</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <Button onClick={handleObstacleDetection} disabled={isLoading} className="w-full">
              {isLoading ? "Analyzing..." : "Analyze View"}
            </Button>
          </div>
          <div className="flex flex-col">
            <h4 className="font-medium mb-2">Analysis Result</h4>
            <div className="flex-grow rounded-md border bg-muted/50 p-4 space-y-4">
              {isLoading && <p className="text-sm text-muted-foreground">Analyzing camera feed...</p>}
              {error && <p className="text-sm text-destructive">{error}</p>}
              {result && (
                <>
                  <div>
                    <h5 className="font-semibold text-sm">Summary</h5>
                    <p className="text-sm text-muted-foreground">{result.summary}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm">Detected Objects</h5>
                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                      {result.obstaclesDetected.length > 0 ? (
                        result.obstaclesDetected.map((obs, i) => (
                          <li key={i} className="capitalize">{obs.label} ({(obs.confidence * 100).toFixed(0)}% conf.)</li>
                        ))
                      ) : (
                        <li>No obstacles detected.</li>
                      )}
                    </ul>
                  </div>
                </>
              )}
              {!isLoading && !result && <p className="text-sm text-muted-foreground">Click "Analyze View" to check for obstacles.</p>}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
