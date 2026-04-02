"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

export function AnimatedSection({
  children,
  className = ""
}: PropsWithChildren<{ className?: string }>) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.21, 1, 0.32, 1] }}
    >
      {children}
    </motion.section>
  );
}
