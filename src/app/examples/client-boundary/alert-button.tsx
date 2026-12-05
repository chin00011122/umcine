"use client";

export function AlertButton() {
  return (
    <button
      className="mt-6 rounded-md bg-slate-950 px-5 py-3 font-semibold text-white"
      type="button"
      onClick={() => window.alert("Hello, Next.js!")}
    >
      Click Me
    </button>
  );
}
