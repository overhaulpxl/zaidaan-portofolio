"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col justify-center gap-8 bg-[#f8f9fa] px-[5vw] py-32 text-black">
      <h1 className="font-['Montserrat'] text-[clamp(44px,9vw,140px)] font-black uppercase leading-[0.9] tracking-[-0.03em]">Something broke</h1>
      <p className="max-w-xl text-[16px] leading-relaxed text-[#5c5f60]">This page could not load. Try again, or go back to the home page.</p>
      <div className="flex flex-wrap gap-3 text-[14px] font-semibold">
        <button type="button" onClick={reset} className="cursor-pointer border border-black bg-black px-8 py-4 text-white transition-colors hover:bg-white hover:text-black">Try again</button>
        {/* A full load, so a broken client state is not carried over. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="border border-black px-8 py-4 transition-colors hover:bg-black hover:text-white">Home page</a>
      </div>
    </main>
  );
}
