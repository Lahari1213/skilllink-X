import { motion } from 'framer-motion';
import { scrollFadeUp } from '@/components/animations';

export default function AnimatedSection({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      variants={scrollFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}