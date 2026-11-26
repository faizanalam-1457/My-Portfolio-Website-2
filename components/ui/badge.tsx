import type { ComponentProps } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Adapted from the shadcn/ui Radix Badge registry.
const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-1 rounded-md border px-1.5 py-1',
  {
    variants: {
      variant: {
        outline: 'border-[var(--line)] bg-[var(--chip)] text-[var(--soft)]',
        accent: 'border-[var(--line)] bg-[var(--chip)] text-[var(--violet)]',
      },
    },
    defaultVariants: { variant: 'outline' },
  },
);

export function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'span';
  return (
    <Comp
      data-slot="badge"
      className={twMerge(clsx(badgeVariants({ variant }), className))}
      {...props}
    />
  );
}
