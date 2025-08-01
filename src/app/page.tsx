"use client";

import { useState, useCallback } from "react";
import type { Alert } from "@/types";
import { Header } from "@/components/dashboard/header";
import { LocationCard } from "@/components/dashboard/location-card";
import { FallDetectionCard } from "@/components/dashboard/fall-detection-card";
import { ActivityReportCard } from "@/components/dashboard/activity-report-card";
import { ObstacleDetectionCard } from "@/components/dashboard/obstacle-detection-card";
import { SystemLogsCard } from "@/components/dashboard/system-logs-card";
import { AlertsCard } from "@/components/dashboard/alerts-card";

export default function Dashboard() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const addAlert = useCallback((newAlert: Alert) => {
    setAlerts(prevAlerts => [newAlert, ...prevAlerts].slice(0, 5)); // Keep last 5 alerts
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <LocationCard />
            <FallDetectionCard addAlert={addAlert} />
            <AlertsCard alerts={alerts} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <ObstacleDetectionCard addAlert={addAlert} />
            <ActivityReportCard />
            <SystemLogsCard />
          </div>
        </div>
      </main>
    </div>
  );
}
