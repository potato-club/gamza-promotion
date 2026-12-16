"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./button";

interface ApplyButtonProps {
  label: string;
  href?: string;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ApplyButton({ label, href, disabled = false, className = "", size = "lg" }: ApplyButtonProps) {
  const sizeClasses = {
    sm: "px-2 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-4 py-3 text-base",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const button = (
    <Button
      disabled={disabled}
      className={`bg-blue-500 hover:bg-blue-600 text-white rounded-full font-medium ${sizeClasses[size]} ${className}`}
    >
      {label}
      <ArrowRight className={`${iconSizes[size]}`} />
    </Button>
  );

  // 비활성이거나 URL이 없으면 링크로 감싸지 않음 (빈 href 탐색 방지)
  if (disabled || !href) return button;

  return (
    <Link href={href} target="_blank" rel="noopener noreferrer">
      {button}
    </Link>
  );
}
