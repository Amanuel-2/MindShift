import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const session = await auth();

  if (session?.user) {
    redirect(session.user.onboardingComplete ? "/dashboard" : "/onboarding");
  }

  return (
    <div className="flex min-h-full flex-col">
      <header className="flex items-center justify-between px-6 py-6">
        <Logo />
        <div className="flex gap-3">
          <Link href="/login" className={cn(buttonVariants({ variant: "ghost" }))}>
            Sign in
          </Link>
          <Link href="/register" className={cn(buttonVariants())}>
            Get started
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-20 text-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Detect risk. Intervene early.{" "}
            <span className="text-primary">Replace the habit.</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            MindShift helps you understand your triggers, track your progress, and make
            better choices during the moments that matter most.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/register" className={cn(buttonVariants({ size: "lg" }))}>
              Begin your transformation
            </Link>
            <Link
              href="/login"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
            >
              I already have an account
            </Link>
          </div>
        </div>

        <div className="mt-20 grid max-w-3xl gap-6 sm:grid-cols-3">
          {[
            {
              title: "Know your triggers",
              description: "Identify when and why urges happen so you can prepare ahead of time.",
            },
            {
              title: "Track your growth",
              description: "Build streaks and celebrate progress — setbacks are learning opportunities.",
            },
            {
              title: "Choose alternatives",
              description: "Replace harmful habits with activities that genuinely interest you.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border/60 bg-card p-6 text-left shadow-sm"
            >
              <h3 className="font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
