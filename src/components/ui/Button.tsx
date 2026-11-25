import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background hover:bg-foreground/85 hover:shadow-lift",
        outline:
          "border border-border bg-transparent text-foreground hover:border-accent hover:text-accent",
        ghost: "text-muted hover:text-foreground hover:bg-surface",
        link: "text-rust underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

type BaseProps = ButtonVariants & {
  className?: string;
};

type AnchorProps = BaseProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className">;

export function Button(props: AnchorProps | NativeButtonProps) {
  const { className, variant, size, ...rest } = props;

  if (typeof props.href === "string") {
    const anchorProps = rest as AnchorProps;
    return (
      <a
        className={cn(buttonVariants({ variant, size }), className)}
        {...anchorProps}
      />
    );
  }

  const buttonProps = rest as NativeButtonProps;
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...buttonProps}
    />
  );
}