import './GlassButton.css';

export default function GlassButton({
  children,
  variant = 'default', // 'primary' | 'ghost' | 'icon' | 'default'
  size = 'default',
  active = false,
  fullWidth = false,
  disabled = false,
  onClick,
  className = '',
  title,
  type = 'button',
  ...props
}) {
  const classes = [
    'glassBtn',
    variant === 'primary' && 'primary',
    variant === 'ghost' && 'ghost',
    variant === 'icon' && 'iconOnly',
    size === 'small' && 'small',
    active && 'sendActive',
    fullWidth && 'fullWidth',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classes}
      disabled={disabled}
      onClick={onClick}
      title={title}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
