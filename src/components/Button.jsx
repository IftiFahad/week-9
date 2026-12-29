import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-ysse-flag text-white border-transparent hover:bg-ysse-flag-dark',
  secondary:
    'bg-ysse-leaf text-white border-transparent hover:bg-ysse-leaf-dark',
  accent:
    'bg-ysse-parrot text-ysse-ink border-transparent hover:bg-ysse-parrot-dark',
  outline:
    'bg-transparent text-ysse-flag border-ysse-flag hover:bg-ysse-mint-deep',
  light:
    'bg-white/15 text-white border-white/45 hover:bg-white/25',
  ghost:
    'bg-transparent text-ysse-muted border-ysse-border hover:bg-ysse-mint hover:text-ysse-ink',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-[0.95rem]',
  lg: 'px-6 py-3 text-base',
};

/**
 * Reusable button component styled with Tailwind CSS, supporting Router links, anchors, and buttons.
 */
function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  onClick,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold border-[1.5px] transition-colors duration-200 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ysse-flag/30';
  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export default Button;
