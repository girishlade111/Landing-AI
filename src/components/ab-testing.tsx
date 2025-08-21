import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GitCompareArrows } from "lucide-react";

export default function AbTesting() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>A/B Testing</CardTitle>
        <CardDescription>
          Compare different versions of your landing page elements to see what converts best.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-20 gap-4 border-2 border-dashed rounded-lg">
          <GitCompareArrows className="w-16 h-16" />
          <p className="font-semibold text-lg">A/B Testing feature is coming soon!</p>
          <p className="text-sm max-w-sm">
            You'll soon be able to test different headlines, calls to action, and layouts to maximize your conversion rates.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
