import { AuthForm } from "@/components/auth/auth-form";
import { loginAction } from "@/actions/auth";

export default function LoginPage() {
  return (
    <AuthForm
      mode="login"
      action={loginAction}
      title="Welcome back"
      description="Sign in to continue your journey"
      submitLabel="Sign in"
      alternateHref="/register"
      alternateLabel="Don't have an account? Create one"
    />
  );
}
