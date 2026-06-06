import { auth } from "@/lib/auth";
import { getProfile } from "@/actions/profile";
import { getCheckIns, getTodayCheckIn } from "@/actions/checkin";
import {
  calculateCurrentStreak,
  calculateLongestStreak,
} from "@/lib/analytics";
import { getHabitLabel } from "@/lib/constants";
import { StreakCard } from "@/components/dashboard/streak-card";
import { CheckInForm } from "@/components/dashboard/check-in-form";
import { AlternativesCard } from "@/components/dashboard/alternatives-card";
import { RiskWindowsCard } from "@/components/dashboard/risk-windows-card";
import { TelegramConnectCard } from "@/components/dashboard/telegram-connect-card";

export default async function DashboardPage() {
  const session = await auth();
  const profile = await getProfile();
  const checkIns = await getCheckIns(90);
  const todayCheckIn = await getTodayCheckIn();

  const currentStreak = calculateCurrentStreak(checkIns);
  const longestStreak = calculateLongestStreak(checkIns);

  const habitLabel = profile
    ? getHabitLabel(profile.habit, profile.customHabitLabel)
    : "your habit";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {session?.user?.name?.split(" ")[0]}
        </h1>
        <p className="mt-1 text-muted-foreground">
          Working on: <span className="font-medium text-foreground">{habitLabel}</span>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <StreakCard currentStreak={currentStreak} longestStreak={longestStreak} />
        <CheckInForm todayCheckIn={todayCheckIn} />
      </div>

      {profile && (
        <div className="grid gap-6 lg:grid-cols-2">
          <AlternativesCard alternatives={profile.alternatives} />
          <RiskWindowsCard
            triggerTimes={profile.triggers.times}
            triggerContexts={profile.triggers.contexts}
          />
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <TelegramConnectCard />
      </div>
    </div>
  );
}
