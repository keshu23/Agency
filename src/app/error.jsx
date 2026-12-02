"use client";

import { agency } from "@/data/siteConfig";

export default function Error({ reset }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#07080B] p-8 text-zinc-300">
      <div className="max-w-md text-center">
        <h1 className="mb-3 font-display text-2xl font-bold text-white">
          Something went wrong
        </h1>
        <p className="mb-6 text-sm text-zinc-500">
          Please try again. If the problem persists, reach us at {agency.email}.
        </p>
        <button
          onClick={() => reset()}
          className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
