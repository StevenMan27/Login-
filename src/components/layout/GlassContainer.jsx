import { motion } from 'framer-motion';

export default function GlassContainer({
  children,
  className = '',
  subtle = false,
  animate = false,
  ...rest
}) {
  const baseClass = subtle ? 'glass-panel-subtle' : 'glass-panel';

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`${baseClass} rounded-2xl ${className}`}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`${baseClass} rounded-2xl ${className}`} {...rest}>
      {children}
    </div>
  );
}
