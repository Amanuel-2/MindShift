import { getProfile } from "@/actions/profile";
import { getCheckIns } from "@/actions/checkin";
import {
  getSuccessRate,
  groupCheckInsByDate,
  getStatusCounts,
} from "@/lib/analytics";
import {
  getTriggerTimeLabel,
  getTriggerContextLabel,
  getHabitLabel,
} from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default async function AnalyticsPage() {
  const profile = await getProfile();
  const checkIns30 = await getCheckIns(30);
  const checkIns7 = await getCheckIns(7);

  const successRate7 = getSuccessRate(checkIns7, 7);
  const successRate30 = getSuccessRate(checkIns30, 30);
  const counts7 = getStatusCounts(checkIns7, 7);
  const counts30 = getStatusCounts(checkIns30, 30);
  const chartData7 = groupCheckInsByDate(checkIns30, 7);
  const chartData30 = groupCheckInsByDate(checkIns30, 30);

  const habitLabel = profile
    ? getHabitLabel(profile.habit, profile.customHabitLabel)
    : "your habit";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="mt-1 text-muted-foreground">
          Track your progress with {habitLabel}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border/60">
          <CardHeader className="pb-2">
            <CardDescription>7-day success rate</CardDescription>
            <CardTitle className="text-3xl">{successRate7}%</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-2">
            <CardDescription>30-day success rate</CardDescription>
            <CardTitle className="text-3xl">{successRate30}%</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-2">
            <CardDescription>Check-ins (30 days)</CardDescription>
            <CardTitle className="text-3xl">{checkIns30.length}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Check-in history</CardTitle>
          <CardDescription>Your daily progress over time</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="7">
            <TabsList>
              <TabsTrigger value="7">7 days</TabsTrigger>
              <TabsTrigger value="30">30 days</TabsTrigger>
            </TabsList>
            <TabsContent value="7" className="mt-4">
              <AnalyticsChart data={chartData7} />
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[var(--chart-1)]" />
                  Stayed strong ({counts7.success})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[var(--chart-2)]" />
                  Tough moment ({counts7.struggle})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[var(--chart-3)]" />
                  Learning day ({counts7.relapse})
                </span>
              </div>
            </TabsContent>
            <TabsContent value="30" className="mt-4">
              <AnalyticsChart data={chartData30} />
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[var(--chart-1)]" />
                  Stayed strong ({counts30.success})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[var(--chart-2)]" />
                  Tough moment ({counts30.struggle})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[var(--chart-3)]" />
                  Learning day ({counts30.relapse})
                </span>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {profile && (
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Your triggers</CardTitle>
            <CardDescription>
              Patterns you&apos;ve identified — awareness is the first step
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">High-risk times</p>
              <div className="flex flex-wrap gap-2">
                {profile.triggers.times.map((t) => (
                  <Badge key={t} variant="secondary">
                    {getTriggerTimeLabel(t)}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">Trigger contexts</p>
              <div className="flex flex-wrap gap-2">
                {profile.triggers.contexts.map((c) => (
                  <Badge key={c} variant="secondary">
                    {getTriggerContextLabel(c)}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
