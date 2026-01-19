import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import cn from "../../lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-bold transition-all duration-300 focus:outline-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-custom-black hover:opacity-90 active:opacity-100 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-custom-black",
        secondary:
          "bg-secondary text-custom-black hover:opacity-90 active:opacity-100 focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-custom-black",
        outlined:
          "border border-accent text-accent hover:bg-accent/10 active:bg-accent/20 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-custom-black",
        ghost:
          "text-accent hover:bg-accent/5 active:bg-accent/10 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-custom-black",
      },
      size: {
        sm: "px-3 py-1.5 text-sm",
        default: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button };
