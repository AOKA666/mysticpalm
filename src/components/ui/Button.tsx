import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  type?: 'button' | 'submit';
  className?: string;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled,
  loading,
  fullWidth,
  icon,
  type = 'button',
  className = '',
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 transition-all duration-200 font-semibold';

  const variants = {
    primary:
      'bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 text-space-950 rounded-full shadow-button-gold hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]',
    secondary:
      'bg-mystic-800/60 text-star-50 border border-nebula rounded-xl hover:bg-mystic-700/60 hover:border-mystic-500/40',
    ghost: 'text-silver-300 hover:text-star-50 text-sm transition-colors',
    icon: 'w-10 h-10 rounded-full bg-mystic-800/60 border border-nebula text-silver-300 hover:text-gold-400 hover:border-gold-400/30',
  };

  const sizes = {
    sm: variant === 'icon' ? '' : 'px-4 py-2 text-sm',
    md: variant === 'icon' ? '' : 'px-6 py-3 text-base',
    lg: variant === 'icon' ? '' : 'px-8 py-3.5 text-lg',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${widthClass} ${className} ${disabled || loading ? 'opacity-60 cursor-not-allowed' : ''}`}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {!loading && icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
