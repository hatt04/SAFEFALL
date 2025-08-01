"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { ActivityData } from "@/types";
import { Activity } from "lucide-react";

const data: ActivityData[] = [
  { name: "Mon", walking: 4, sitting: 8, resting: 12 },
  { name: "Tue", walking: 3, sitting: 9, resting: 12 },
  { name: "Wed", walking: 5, sitting: 7, resting: 12 },
  { name: "Thu", walking: 2, sitting: 10, resting: 12 },
  { name: "Fri", walking: 6, sitting: 8, resting: 10 },
  { name: "Sat", walking: 7, sitting: 7, resting: 10 },
  { name: "Sun", walking: 5, sitting: 8, resting: 11 },
];

export function ActivityReportCard() {
  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-muted-foreground" />
          <CardTitle>Human Activity Report</CardTitle>
        </div>
        <CardDescription>Activity levels over the last 7 days (hours).</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}h`}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)'
              }}
            />
            <Legend wrapperStyle={{fontSize: "14px"}} />
            <Bar dataKey="walking" fill="hsl(var(--chart-1))" name="Walking" radius={[4, 4, 0, 0]} />
            <Bar dataKey="sitting" fill="hsl(var(--chart-2))" name="Sitting" radius={[4, 4, 0, 0]} />
            <Bar dataKey="resting" fill="hsl(var(--muted))" name="Resting" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
