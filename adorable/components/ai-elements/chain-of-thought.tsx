"use client";

import { ChevronDownIcon } from "lucide-react";
import { type FC, type ReactNode } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// ChainOfThought – shadcn-style copy-paste component
// Inspired by https://elements.ai-sdk.dev/components/chain-of-thought
// ---------------------------------------------------------------------------

type ChainOfThoughtProps = React.ComponentProps<typeof Collapsible>;

export function ChainOfThought({
  className,
  children,
  defaultOpen = false,
  ...props
}: ChainOfThoughtProps) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      className={cn("w-full", className)}
      {...props}
    >
      {children}
    </Collapsible>
  );
}

// ---------------------------------------------------------------------------
// ChainOfThoughtHeader
// ---------------------------------------------------------------------------

type ChainOfThoughtHeaderProps = React.ComponentProps<
  typeof CollapsibleTrigger
> & {
  children?: ReactNode;
  active?: boolean;
};

export function ChainOfThoughtHeader({
  children = "Thinking…",
  active,
  className,
  ...props
}: ChainOfThoughtHeaderProps) {
  return (
    <CollapsibleTrigger
      className={cn(
        "group/cot-trigger flex w-full items-center gap-2 rounded-md py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
      {...props}
    >
      {/* Animated dots when active */}
      {active ? (
        <span className="flex items-center gap-0.5">
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:0ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:150ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:300ms]" />
        </span>
      ) : (
        <span className="size-2 rounded-full bg-current opacity-60" />
      )}
      <span className="flex-1 text-left font-medium">{children}</span>
      <ChevronDownIcon
        className={cn(
          "size-3.5 shrink-0 transition-transform duration-200",
          "group-data-[state=closed]/cot-trigger:-rotate-90",
          "group-data-[state=open]/cot-trigger:rotate-0",
        )}
      />
    </CollapsibleTrigger>
  );
}

// ---------------------------------------------------------------------------
// ChainOfThoughtContent – animated collapsible body
// ---------------------------------------------------------------------------

type ChainOfThoughtContentProps = React.ComponentProps<
  typeof CollapsibleContent
>;

export function ChainOfThoughtContent({
  className,
  children,
  ...props
}: ChainOfThoughtContentProps) {
  return (
    <CollapsibleContent
      className={cn(
        "overflow-hidden text-sm text-muted-foreground",
        "data-[state=open]:animate-collapsible-down",
        "data-[state=closed]:animate-collapsible-up",
        className,
      )}
      {...props}
    >
      <div className="space-y-1.5 border-l border-border/60 py-1 pl-4">
        {children}
      </div>
    </CollapsibleContent>
  );
}

// ---------------------------------------------------------------------------
// ChainOfThoughtStep – individual step item
// ---------------------------------------------------------------------------

type ChainOfThoughtStepProps = React.ComponentProps<"div"> & {
  label: string;
  description?: string;
  icon?: FC<React.SVGProps<SVGSVGElement>>;
  status?: "pending" | "running" | "done";
};

export function ChainOfThoughtStep({
  label,
  description,
  icon: Icon,
  status = "done",
  className,
  ...props
}: ChainOfThoughtStepProps) {
  return (
    <div
      className={cn("flex items-start gap-2 py-0.5", className)}
      {...props}
    >
      {Icon ? (
        <Icon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
      ) : (
        <span
          className={cn(
            "mt-1.5 size-1.5 shrink-0 rounded-full",
            status === "running"
              ? "animate-pulse bg-primary"
              : status === "pending"
                ? "bg-muted-foreground/40"
                : "bg-muted-foreground/70",
          )}
        />
      )}
      <div className="min-w-0">
        <p className="text-xs font-medium text-foreground/80">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ChainOfThoughtSearchResults / ChainOfThoughtSearchResult
// ---------------------------------------------------------------------------

export function ChainOfThoughtSearchResults({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-wrap gap-1 py-1", className)} {...props}>
      {children}
    </div>
  );
}

export function ChainOfThoughtSearchResult({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border/50 bg-muted/50 px-2 py-0.5 text-[10px] text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

// ---------------------------------------------------------------------------
// ChainOfThoughtImage
// ---------------------------------------------------------------------------

type ChainOfThoughtImageProps = React.ComponentProps<"div"> & {
  caption?: string;
};

export function ChainOfThoughtImage({
  caption,
  className,
  children,
  ...props
}: ChainOfThoughtImageProps) {
  return (
    <div className={cn("my-2 space-y-1", className)} {...props}>
      {children}
      {caption && (
        <p className="text-[10px] text-muted-foreground">{caption}</p>
      )}
    </div>
  );
}
