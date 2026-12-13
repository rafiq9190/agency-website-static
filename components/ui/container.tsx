import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Centred, max-width page column used by every section. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("mx-auto box-border w-full max-w-[1200px] px-6", className)} {...props} />;
}
