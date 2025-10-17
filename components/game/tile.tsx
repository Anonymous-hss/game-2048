"use client";

import { cn } from "@/lib/utils";

export function Tile({ value }: { value: number | null }) {
  const classes = tileClass(value ?? 0);
  return (
    <div
      className={cn(
        "w-full h-full rounded-lg flex items-center justify-center select-none",
        "transition-colors",
        classes.bg,
        classes.text
      )}
      aria-hidden={value == null}
    >
      <span className={cn("font-semibold text-balance", classes.size)}>
        {value ?? ""}
      </span>
    </div>
  );
}

function tileClass(v: number) {
  // Colors progress: white → light grey → medium grey → darker shades → dark
  // Text color adjusted for proper contrast at each intensity level
  if (v === 0)
    return { bg: "bg-muted", text: "text-muted-foreground", size: "text-lg" };

  const map: Record<number, { bg: string; text: string; size: string }> = {
    2: { bg: "bg-[#eee4da]", text: "text-[#776e65]", size: "text-xl" },
    4: { bg: "bg-[#ede0c8]", text: "text-[#776e65]", size: "text-xl" },
    8: { bg: "bg-[#f2b179]", text: "text-white", size: "text-2xl" },
    16: { bg: "bg-[#f59563]", text: "text-white", size: "text-2xl" },
    32: { bg: "bg-[#f67c5f]", text: "text-white", size: "text-2xl" },
    64: { bg: "bg-[#f65e3b]", text: "text-white", size: "text-2xl" },
    128: { bg: "bg-[#edcf72]", text: "text-[#f9f6f2]", size: "text-3xl" },
    256: { bg: "bg-[#edcc61]", text: "text-[#f9f6f2]", size: "text-3xl" },
    512: { bg: "bg-[#edc850]", text: "text-[#f9f6f2]", size: "text-3xl" },
    1024: { bg: "bg-[#edc53f]", text: "text-[#f9f6f2]", size: "text-4xl" },
    2048: { bg: "bg-[#edc22e]", text: "text-[#f9f6f2]", size: "text-4xl" },
  };
  return (
    map[v] ?? { bg: "bg-[#3c3c2f]", text: "text-[#f9f6f2]", size: "text-3xl" }
  );
}
