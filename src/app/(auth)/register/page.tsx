import { AuthForm } from "@/components/auth/auth-form";
import { registerAction } from "@/actions/auth";

export default function RegisterPage() {
  return (
    <AuthForm
      mode="register"
      action={registerAction}
      title="Start your journey"
      description="Create an account to begin transforming your habits"
      submitLabel="Create account"
      alternateHref="/login"
      alternateLabel="Already have an account? Sign in"
    />
  );
}
