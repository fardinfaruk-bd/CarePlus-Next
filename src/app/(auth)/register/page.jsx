import Link from "next/link";
import RegisterForm from "./RegisterForm";
import BrandLogo from "@/components/BrandLogo";
import { Suspense } from "react";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#FFF8F7] px-4 py-6 sm:px-6">
      {/* Top navigation */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-[13px] font-semibold text-[#58413F] hover:text-[#7D1017]"
        >
          <span className="text-lg">←</span>
          Back to Home
        </Link>

        <Link
          href="#contact"
          className="text-[13px] font-semibold text-[#58413F] hover:text-[#7D1017]"
        >
          Need help?
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-col items-center gap-6 py-10">
        {/* Brand */}
        <div className=" inline-flex items-center justify-center">
          <BrandLogo />
        </div>

        <Suspense
          fallback={<div className="text-center py-10">Loading...</div>}
        >
          <RegisterForm />
        </Suspense>

        {/* Security note */}
        <div className="flex items-center justify-center gap-2 text-center text-xs text-[#58413F]">
          <span className="text-lg text-light-secondary">✓</span>
          Protected by 256-bit encryption · HIPAA compliant
        </div>
      </main>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-7xl text-center text-xs text-[#58413F]">
        © 2026 CarePlus Health Inc. ·
        <Link href="/privacy" className="hover:text-[#7D1017]">
          {" "}
          Privacy Policy
        </Link>
        {" · "}
        <Link href="/terms" className="hover:text-[#7D1017]">
          Terms
        </Link>
      </footer>
    </div>
  );
}
