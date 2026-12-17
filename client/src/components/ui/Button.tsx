import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'outline-light' | 'ghost';

interface SharedProps {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = SharedProps &
  (
    | ({ to: string; href?: never } & Omit<React.ComponentProps<typeof Link>, 'to' | 'className'>)
    | ({ href: string; to?: never } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ to?: never; href?: never } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  );

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#14243A] text-[#F7F5EF] border border-[#14243A] hover:bg-[#1E3452] hover:border-[#1E3452]',
  secondary:
    'bg-transparent text-[#14243A] border border-[#14243A]/35 hover:border-[#14243A] hover:bg-[#14243A]/5',
  gold:
    'bg-[#B89A60] text-[#0D1827] border border-[#B89A60] hover:bg-[#C7AC74] hover:border-[#C7AC74]',
  'outline-light':
    'bg-transparent text-[#F7F5EF] border border-[#F7F5EF]/45 hover:border-[#B89A60] hover:text-[#D9C69F]',
  ghost:
    'bg-transparent text-[#14243A] border border-transparent hover:bg-[#F7F5EF]',
};

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs tracking-[0.16em]',
  lg: 'px-7 py-3.5 text-xs tracking-[0.18em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2.5 font-sans font-semibold uppercase transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  if ('to' in props && props.to) {
    const { to, ...rest } = props;
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, ...rest } = props;
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
