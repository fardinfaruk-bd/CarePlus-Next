import React, { Suspense } from "react";
import LoginPageForm from "./LoginPageForm";

export const metadata = {
  title: "Login | CarePlus",
  description:
    "Sign in to your CarePlus account to manage your appointments and care history.",
};

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFF9F9]">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#8B101B] border-t-transparent" />
        </div>
      }
    >
      <LoginPageForm />
    </Suspense>
  );
};

export default Page;