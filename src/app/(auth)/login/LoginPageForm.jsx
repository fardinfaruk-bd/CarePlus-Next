"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

import {
  Button,
  Form,
  Label,
  TextField,
  Input,
  InputGroup,
  FieldError,
} from "@heroui/react";

import {
  At,
  Eye,
  EyeSlash,
  ShieldKeyhole,
  ArrowLeft,
  CircleQuestion,
} from "@gravity-ui/icons";

import { FcGoogle } from "react-icons/fc";
import BrandLogo from "@/components/BrandLogo";
import { signIn } from "@/lib/auth-client";

export default function LoginPageForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const requestedRedirect = searchParams.get("redirect");

  const redirectTo =
    requestedRedirect?.startsWith("/") && !requestedRedirect.startsWith("//")
      ? requestedRedirect
      : "/";

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI states
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Toggle password visibility
  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  // Email and password login
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");
    try {
      const { data, error: authError } = await signIn.email({
        email,
        password,
      });

      if (authError) {
        setError(authError.message || "Invalid email or password.");
        return;
      }

      // --- Form Reset Logic on Success ---
      setEmail("");
      setPassword("");

      setSuccess("Successfully signed in! Redirecting...");
      setTimeout(() => {
        router.push(redirectTo || "/");
      }, 1000);
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Social login
  const handleGoogleSignup = async () => {
      setSocialLoading(true);
      const data = await signIn.social({
        provider: "google",
      });
    };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#FFF9F9]">
      {/* Background Gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-32 h-[450px] w-[450px] rounded-full bg-[#DDF3FA]/70 blur-[100px]" />

        <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#F4E1FA]/60 blur-[100px]" />

        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-[100px]" />
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 flex items-center justify-between border-b border-dashed border-[#E9DCDD] px-5 py-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex items-center gap-2 text-sm font-medium text-[#514447] transition-colors hover:text-[#8B101B]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to Home
        </Link>

        <Link
          href="/contact"
          className="flex items-center gap-2 text-sm font-medium text-[#514447] transition-colors hover:text-[#8B101B]"
        >
          <CircleQuestion size={16} />

          <span>Need help?</span>
        </Link>
      </header>

      {/* Main Login Section */}
      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6">
        {/* Brand Logo */}
        <div className="mb-5 inline-flex items-center justify-center">
          <BrandLogo />
        </div>

        {/* Login Card */}
        <div className="w-full max-w-md rounded-[20px] border border-[#E9DEDF] bg-white/90 p-6 shadow-[0_8px_30px_rgba(60,20,25,0.08)] backdrop-blur-xl sm:p-7">
          {/* Card Header */}
          <div className="mb-6 text-center">
            <h1 className="text-[21px] font-bold tracking-tight text-[#241B1C]">
              Welcome back
            </h1>

            <p className="mt-1.5 text-[12px] leading-relaxed text-[#777071]">
              Sign in to manage your appointments and care history.
            </p>
          </div>

          {/* Login Form */}
          <Form onSubmit={handleLogin} className="flex w-full flex-col gap-4">
            {/* Email Field */}
            <InputGroup className="flex h-[44px] w-full items-center gap-2 rounded-full border border-[#E8DCDD] bg-white px-4 transition-all focus-within:border-[#8B101B] focus-within:ring-2 focus-within:ring-[#8B101B]/10">
              <At size={18} className="shrink-0 text-[#756568]" />

              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="!h-full !w-full !min-w-0 !border-0 !bg-transparent !p-0 !shadow-none !outline-none !ring-0 focus:!border-0 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0"
              />
            </InputGroup>

            {/* Password Field */}
            <InputGroup className="flex h-11 w-full items-center gap-2 rounded-full border border-[#E8DCDD] bg-white px-4 transition-all focus-within:border-[#8B101B] focus-within:ring-2 focus-within:ring-[#8B101B]/10">
              <ShieldKeyhole size={18} className="shrink-0 text-[#756568]" />

              <Input
                type={isVisible ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-full! w-full! min-w-0! border-0! bg-transparent! p-0! !shadow-none !outline-none !ring-0 focus:!border-0 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0"
              />

              <button
                type="button"
                onClick={toggleVisibility}
                aria-label={isVisible ? "Hide password" : "Show password"}
                className="shrink-0 text-[#756568] hover:text-[#8B101B]"
              >
                {isVisible ? <EyeSlash size={18} /> : <Eye size={18} />}
              </button>
            </InputGroup>

            {/* Remember Me & Forgot Password */}
            <div className="flex w-full justify-end gap-2">
              <Link
                href="/forgot-password"
                className="text-[11px] font-semibold text-[#315F85] transition-colors hover:text-[#8B101B] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="w-full rounded-lg border border-red-200 bg-red-50 p-3 text-[11px] font-medium text-red-600"
              >
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div
                role="status"
                className="w-full rounded-lg border border-green-200 bg-green-50 p-3 text-[11px] font-medium text-green-500"
              >
                {success}
              </div>
            )}

            {/* Sign In Button */}
            <Button
              type="submit"
              isDisabled={isLoading}
              isLoading={isLoading}
              className="h-[42px] w-full rounded-xl bg-[#8B101B] text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-[#720D17] hover:shadow-md"
            >
              Sign In
            </Button>
          </Form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#EAE1E2]" />

            <span className="text-[10px] text-[#8B8081]">Or continue with</span>

            <div className="h-px flex-1 bg-[#EAE1E2]" />
          </div>

          {/* Social Login */}
          <div>
            {/* Google */}
            <Button
              variant="outline"
              isDisabled={!!socialLoading}
              isLoading={socialLoading === "google"}
              onClick={handleGoogleSignup}
              className="h-10 rounded-xl border w-full border-[#E8DCDD] bg-white text-[11px] font-semibold text-[#342B2C] hover:bg-[#FFF8F8]"
            >
              <FcGoogle size={17} />
              Google
            </Button>
          </div>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-[11px] text-[#777071]">
              New to CarePlus?{" "}
              <Link
                href={`/register?redirect=${encodeURIComponent(redirectTo)}`}
                className="font-semibold text-[#8B101B] transition-colors hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-5 flex items-center justify-center gap-1.5 text-center">
          <ShieldKeyhole size={13} className="text-[#426F92]" />

          <span className="text-[10px] text-[#777071]">
            Protected by secure encryption
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-dashed border-[#E9DCDD] px-4 py-4 text-center">
        <p className="text-[10px] text-[#777071]">
          © {new Date().getFullYear()} CarePlus Health Inc.
          {" · "}
          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-[#8B101B]"
          >
            Privacy Policy
          </Link>
          {" · "}
          <Link
            href="/terms"
            className="transition-colors hover:text-[#8B101B]"
          >
            Terms
          </Link>
        </p>
      </footer>
    </main>
  );
}
