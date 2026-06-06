import { AuthSessionProvider } from "@/components/providers/session-provider";
import { Logo } from "@/components/layout/logo";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthSessionProvider>
      <div className="min-h-full">
        <div className="flex justify-center px-4 py-8">
          <Logo />
        </div>
        <div className="px-4 pb-16">{children}</div>
      </div>
    </AuthSessionProvider>
  );
}
