"use client";
import type { Alert as AlertType } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertCircle, ShieldAlert, Eye } from "lucide-react";

interface AlertsCardProps {
  alerts: AlertType[];
}

export function AlertsCard({ alerts }: AlertsCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-accent" />
          <CardTitle>Emergency Alerts</CardTitle>
        </div>
        <CardDescription>Recent critical events.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.length === 0 ? (
            <div className="text-sm text-center text-muted-foreground py-8">
              No alerts. All systems normal.
            </div>
          ) : (
            alerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-4">
                <div className="p-2 bg-accent/20 rounded-full">
                  {alert.type === 'fall' ? (
                    <ShieldAlert className="h-5 w-5 text-accent" />
                  ) : (
                    <Eye className="h-5 w-5 text-accent" />
                  )}
                </div>
                <div className="grid gap-1">
                  <p className="font-semibold">{alert.title}</p>
                  <p className="text-sm text-muted-foreground">{alert.description}</p>
                  <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
