import * as React from "react";

import { cn } from "./utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-[#FFFF00] bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-all outline-none resize-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20",
        "hover:border-[#FFFF00]",
        "aria-invalid:border-[#FFFF00]",
        "active:border-[#FFFF00]",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };