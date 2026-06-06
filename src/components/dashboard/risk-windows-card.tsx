import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, AlertCircle } from "lucide-react";
import { getTriggerTimeLabel, getTriggerContextLabel } from "@/lib/constants";

interface RiskWindowsCardProps {
  triggerTimes: string[];
  triggerContexts: string[];
}

export function RiskWindowsCard({ triggerTimes, triggerContexts }: RiskWindowsCardProps) {
  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-medium">
          <Clock className="h-5 w-5 text-primary" />
          High-risk windows
        </CardTitle>
        <CardDescription>
          Stay aware during these times and situations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-medium text-muted-foreground">Hours</p>
          <div className="flex flex-wrap gap-2">
            {triggerTimes.map((t) => (
              <Badge key={t} variant="outline">
                {getTriggerTimeLabel(t)}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 flex items-center gap-1 text-sm font-medium text-muted-foreground">
            <AlertCircle className="h-3.5 w-3.5" />
            Contexts
          </p>
          <div className="flex flex-wrap gap-2">
            {triggerContexts.map((c) => (
              <Badge key={c} variant="outline">
                {getTriggerContextLabel(c)}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
