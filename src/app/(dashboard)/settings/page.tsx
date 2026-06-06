import { getProfile } from "@/actions/profile";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ProfileForm } from "@/components/settings/profile-form";

export default async function SettingsPage() {
  const profile = await getProfile();

  if (!profile) {
    redirect("/onboarding");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Update your habit, triggers, and alternatives
        </p>
      </div>

      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Profile</CardTitle>
          <CardDescription>
            Changes here will update your dashboard and future check-ins
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm
            initial={{
              habit: profile.habit,
              customHabitLabel: profile.customHabitLabel,
              triggers: profile.triggers,
              alternatives: profile.alternatives,
              timezone: profile.timezone,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
