"use client";

import { motion } from "motion/react";

interface SectionTransitionProps {
  sectionKey: string;
  children: React.ReactNode;
}

export function SectionTransition({
  sectionKey,
  children,
}: SectionTransitionProps) {
  return (
    <motion.div
      key={sectionKey}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
    >
      {children}
    </motion.div>
  );
}
