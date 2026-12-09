export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] cursor-pointer';

  const variants = {
    primary:
      'bg-[#FAFAFA] text-[#09090B] hover:bg-[#C4B5FD] hover:shadow-[0_0_28px_rgba(167,139,250,0.32)]',
    secondary:
      'border border-white/[0.12] bg-white/[0.03] text-[#FAFAFA] hover:border-[#A78BFA]/45 hover:bg-[#A78BFA]/[0.08]',
    ghost:
      'text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/[0.05] px-3.5 py-2',
  };

  const styles = `${base} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={styles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles} {...props}>
      {children}
    </button>
  );
}
