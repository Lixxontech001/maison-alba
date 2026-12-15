'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  return (
    <motion.main
      id="main-content"
      key={pathname}
      initial={hasHydrated ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
      className="min-h-[60vh]"
    >
      {children}
    </motion.main>
  );
}
