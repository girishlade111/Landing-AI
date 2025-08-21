import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function Analytics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Analytics</CardTitle>
        <CardDescription>
          Preview landing page performance and conversion metrics.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-20 gap-4 border-2 border-dashed rounded-lg">
          <BarChart3 className="w-16 h-16" />
          <p className="font-semibold text-lg">Analytics dashboard is coming soon!</p>
          <p className="text-sm max-w-sm">
            Get ready to track your landing page performance, view conversion funnels, and gain valuable insights into user behavior.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
