import * as React from "react";

import { cn } from "./utils";

interface InputProps extends React.ComponentProps<"input"> {
  error?: boolean;
}

function Input({ className, type, error, ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-10 w-full rounded-md bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-all outline-none file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:cursor-not-allowed disabled:opacity-50",
        error
          ? "border border-[#D32F2F] focus:border-[#D32F2F] focus:ring-2 focus:ring-[#D32F2F]/20 hover:border-[#D32F2F]"
          : "border border-[#FFFF00] focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 hover:border-[#FFFF00]",
        className,
      )}
      {...props}
    />
  );
}

export { Input };