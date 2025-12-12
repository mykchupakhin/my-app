import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/shared/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center tracking-tight justify-center gap-2 whitespace-nowrap rounded-md text-base font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: 'bg-white text-blue-text uppercase',
        primary: 'border border-primary bg-transparent text-black',
        gradient: 'bg-gradient-to-br from-teal to-blue text-white',
        accent: 'bg-accent text-white',
        success: 'border border-success bg-success text-white',
        danger: 'border border-danger bg-danger text-white',
        outlined: 'border border-black bg-transparent',
        secondary: 'bg-gray text-black',
        'outlined-danger': 'border border-danger bg-transparent text-danger',
        'outlined-accent': 'border border-accent bg-transparent text-accent',
        'icon-circular': 'bg-white shadow-md',
      },
      size: {
        full: 'h-[54px] w-full px-4 py-4 text-lg font-semibold',
        default: 'h-10 px-19 py-3',
        lg: 'h-10 max-w-[300px] py-3',
        md: 'h-10 max-w-[200px] py-2',
        sm: 'h-10 max-w-[130px] py-2',
        icon: 'size-11',
      },
      rounded: {
        full: 'rounded-full',
        default: 'rounded-xl',
        lg: 'rounded-lg',
        md: 'rounded-[10px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      rounded: 'default',
    },
  }
);

interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

function Button({
  className,
  variant = 'default',
  size = 'default',
  rounded = 'default',
  asChild = false,
  icon,
  iconPosition = 'left',
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, rounded, className }))}
      {...props}
    >
      {iconPosition === 'left' && icon}
      {props.children}
      {iconPosition === 'right' && icon}
    </Comp>
  );
}

export { Button, buttonVariants };
