import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt" },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const onboardingComplete = auth?.user?.onboardingComplete ?? false;
      const { pathname } = nextUrl;

      const protectedRoutes = ["/dashboard", "/onboarding", "/analytics", "/settings"];
      const authRoutes = ["/login", "/register"];

      const isProtected = protectedRoutes.some(
        (route) => pathname === route || pathname.startsWith(`${route}/`)
      );
      const isAuthRoute = authRoutes.some((route) => pathname === route);

      if (isProtected && !isLoggedIn) return false;

      if (isLoggedIn && isAuthRoute) {
        return Response.redirect(
          new URL(onboardingComplete ? "/dashboard" : "/onboarding", nextUrl)
        );
      }

      if (isLoggedIn && !onboardingComplete && pathname.startsWith("/dashboard")) {
        return Response.redirect(new URL("/onboarding", nextUrl));
      }

      if (isLoggedIn && onboardingComplete && pathname.startsWith("/onboarding")) {
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id!;
        token.onboardingComplete = user.onboardingComplete ?? false;
      }

      if (trigger === "update" && session?.onboardingComplete !== undefined) {
        token.onboardingComplete = session.onboardingComplete;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.onboardingComplete = token.onboardingComplete;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
