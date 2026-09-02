import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type LoaderProps = {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  iconClassName?: string;
};

const sizeMap = {
  sm: "h-4 w-4",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

export function Loader({
  label,
  size = "md",
  className,
  iconClassName,
}: LoaderProps) {
  const defaultLabel = label !== undefined ? label : size === "sm" ? undefined : "Loading...";

  return (
    <div className={cn("flex flex-col items-center justify-center gap-2", className)}>
      <Loader2
        className={cn("animate-spin text-amber-500", sizeMap[size], iconClassName)}
        aria-hidden="true"
      />
      {defaultLabel && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400" role="status" aria-live="polite">
          {defaultLabel}
        </p>
      )}
    </div>
  );
}
