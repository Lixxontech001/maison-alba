import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'secondary-light'
  | 'tertiary'
  | 'editorial';
export type ButtonSize = 'default' | 'sm';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-burgundy text-alabaster hover:bg-burgundy-dark border border-burgundy hover:border-burgundy-dark active:scale-[0.985]',
  secondary:
    'relative overflow-hidden bg-transparent text-espresso border border-espresso hover:text-alabaster active:scale-[0.985] before:absolute before:inset-0 before:-z-0 before:origin-left before:scale-x-0 before:bg-espresso before:transition-transform before:duration-[350ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100',
  'secondary-light':
    'relative overflow-hidden bg-transparent text-alabaster border border-alabaster/40 hover:border-alabaster hover:text-espresso active:scale-[0.985] before:absolute before:inset-0 before:-z-0 before:origin-left before:scale-x-0 before:bg-alabaster before:transition-transform before:duration-[350ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100',
  tertiary:
    'relative overflow-hidden bg-crisp text-espresso border border-hairline hover:border-espresso active:scale-[0.985] before:absolute before:inset-0 before:-z-0 before:origin-left before:scale-x-0 before:bg-sand before:transition-transform before:duration-[350ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100',
  editorial:
    'link-editorial bg-transparent text-espresso border-0 border-b border-espresso/40 px-0 pb-1 h-auto hover:text-burgundy hover:border-burgundy',
};

const SIZE_CLASSES: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: { default: 'h-12 px-7', sm: 'h-11 px-5' },
  secondary: { default: 'h-12 px-7', sm: 'h-11 px-5' },
  'secondary-light': { default: 'h-12 px-7', sm: 'h-11 px-5' },
  tertiary: { default: 'h-12 px-6', sm: 'h-11 px-5' },
  editorial: { default: 'h-auto px-0 pb-1', sm: 'h-auto px-0 pb-0.5' },
};

export function getButtonClasses({
  variant = 'primary',
  size = 'default',
  fullWidth = false,
  disabled = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}): string {
  return cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-sans text-[11px] font-medium uppercase leading-none tracking-[0.16em] transition-[color,border-color,background-color,transform] duration-300',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[variant][size],
    fullWidth && variant !== 'editorial' && 'w-full',
    disabled && 'pointer-events-none cursor-not-allowed opacity-45',
    className,
  );
}

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps | 'href'> & {
    href: string;
    disabled?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const wrapsInner =
    props.variant === 'secondary' ||
    props.variant === 'secondary-light' ||
    props.variant === 'tertiary';

  if (typeof props.href === 'string') {
    const {
      variant = 'primary',
      size = 'default',
      fullWidth = false,
      disabled = false,
      className,
      children,
      href,
      ...anchorProps
    } = props;

    return (
      <Link
        href={href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : anchorProps.tabIndex}
        className={getButtonClasses({ variant, size, fullWidth, disabled, className })}
        {...anchorProps}
      >
        {wrapsInner ? (
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        ) : (
          children
        )}
      </Link>
    );
  }

  const {
    variant = 'primary',
    size = 'default',
    fullWidth = false,
    disabled = false,
    className,
    children,
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <button
      type={type}
      disabled={disabled}
      className={getButtonClasses({ variant, size, fullWidth, disabled, className })}
      {...buttonProps}
    >
      {wrapsInner ? (
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      ) : (
        children
      )}
    </button>
  );
}
