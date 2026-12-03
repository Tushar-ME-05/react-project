import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div className="loader" exit={{ opacity: 0, scale: 1.6 }} transition={{ duration: 0.7, ease: 'easeInOut' }} role="status">
      <div className="loader-system" aria-hidden="true">
        <span className="loader-sun" />
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={`loader-orbit o${n}`}><i /></span>
        ))}
      </div>
      <p>Initializing Tushar's Universe...</p>
      <div className="loader-bar" aria-hidden="true"><span /></div>
    </motion.div>
  );
}
