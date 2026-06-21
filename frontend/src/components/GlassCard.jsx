import { motion } from 'framer-motion';
import './GlassCard.css';

export default function GlassCard({
  children,
  className = '',
  glowColor,
  hoverable = false,
  clickable = false,
  noPadding = false,
  radius = 'default',
  onClick,
  delay = 0,
  animate = true,
  style,
  ...props
}) {
  const glowClass = glowColor ? `glow${glowColor.charAt(0).toUpperCase() + glowColor.slice(1)}` : '';
  const radiusClass = radius === 'sm' ? 'smallRadius' : radius === 'xs' ? 'xsRadius' : radius === 'pill' ? 'pillRadius' : '';

  const classes = [
    'glassCard',
    hoverable && 'hoverable',
    clickable && 'clickable',
    glowClass,
    noPadding && 'noPadding',
    radiusClass,
    className,
  ].filter(Boolean).join(' ');

  if (!animate) {
    return (
      <div className={classes} onClick={onClick} style={style} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={classes}
      onClick={onClick}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: delay * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
