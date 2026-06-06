import { Logo } from "@/components/layout/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <div className="flex justify-center px-4 py-8">
        <Logo />
      </div>
      <div className="flex flex-1 items-center justify-center px-4 pb-12">
        {children}
      </div>
    </div>
  );
}
