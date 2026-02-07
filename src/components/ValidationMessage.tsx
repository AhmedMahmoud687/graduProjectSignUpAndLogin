import React from 'react';

interface ValidationMessageProps {
  message: string;
}

export function ValidationMessage({ message }: ValidationMessageProps) {
  if (!message) return null;
  
  return (
    <p className="text-[#D32F2F] text-[12px] font-medium mt-1">
      {message}
    </p>
  );
}