import Link from "next/link";
import React from "react";

const BrandLogo = () => {
  return (
      <Link href="/" className="flex items-center gap-gutter-sm ">
        <div className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 4H14V10H20V14H14V20H10V14H4V10H10V4Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <span className="font-headline text-title-lg tracking-tight">
          CarePlus
        </span>
      </Link>
  );
};

export default BrandLogo;
