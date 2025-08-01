import Image from "next/image";
import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function LocationCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Location</CardTitle>
        <MapPin className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-48 rounded-md overflow-hidden mb-4">
          <Image
            src="https://placehold.co/600x400/E3F2FD/333333"
            alt="Map view of user's location"
            layout="fill"
            objectFit="cover"
            data-ai-hint="street map"
          />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium leading-none">123 Wellness Avenue, Apt 4B</p>
          <p className="text-xs text-muted-foreground">Springfield, USA</p>
        </div>
        <div className="flex items-center pt-4">
          <Badge variant="secondary">Last updated: Just now</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
