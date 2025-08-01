import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings, Cpu, Camera, MapPin } from "lucide-react";

const logs = [
  "10:43:12 INFO: System initialized.",
  "10:43:12 INFO: IMU sensor connected.",
  "10:43:13 INFO: Camera module online.",
  "10:43:13 INFO: GPS signal acquired.",
  "10:43:15 INFO: Sending initial data packet.",
  "10:45:21 WARN: Brief GPS signal loss.",
  "10:45:25 INFO: GPS signal re-acquired.",
  "11:02:05 INFO: User activity detected: Walking.",
  "11:15:40 INFO: User activity detected: Sitting.",
];

export function SystemLogsCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-muted-foreground" />
          <CardTitle>System Status & Logs</CardTitle>
        </div>
        <CardDescription>Remote sensor configuration and system logs.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Sensor Modules</h4>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-muted-foreground" />
              <label htmlFor="imu-sensor" className="text-sm">IMU Sensor</label>
            </div>
            <Switch id="imu-sensor" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-muted-foreground" />
              <label htmlFor="camera-module" className="text-sm">Camera Module</label>
            </div>
            <Switch id="camera-module" defaultChecked />
          </div>
           <div className="flex items-center justify-between">
             <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <label htmlFor="gps-module" className="text-sm">GPS Module</label>
            </div>
            <Switch id="gps-module" defaultChecked />
          </div>
        </div>
        <Separator />
        <div className="space-y-2">
          <h4 className="text-sm font-medium">System Logs</h4>
          <ScrollArea className="h-40 w-full rounded-md border p-2 bg-muted/50">
            <div className="p-2">
              {logs.map((log, i) => (
                <p key={i} className="text-xs font-mono text-muted-foreground">{log}</p>
              ))}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
