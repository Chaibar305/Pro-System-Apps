'use client';

import React, { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';

interface RevealTextProps {
  children?: ReactNode;
  text?: string;
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: 'words' | 'lines';
  isRtl?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
}

const containerVariants: Variants = {
  hidden: {},
  visible: (custom: { delay: number; stagger: number }) => ({
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay,
    },
  }),
};

const itemVariants: Variants = {
  hidden: {
    y: 30,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * RevealText: Masked typographic reveal animation (line-by-line or word-by-word).
 * Automatically preserves Arabic ligatures by animating by line/block when isRtl is true.
 */
export function RevealText({
  children,
  text,
  className = '',
  delay = 0,
  stagger = 0.08,
  mode = 'words',
  isRtl = false,
  as = 'div',
}: RevealTextProps) {
  const MotionTag = motion[as] as typeof motion.div;

  if (text && mode === 'words' && !isRtl) {
    const words = text.split(' ');
    return (
      <MotionTag
        className={className}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        custom={{ delay, stagger }}
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span className="inline-block" variants={itemVariants}>
              {word}
              {index < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      custom={{ delay, stagger }}
    >
      {text ? (
        <span className="inline-block overflow-hidden align-bottom">
          <motion.span className="inline-block" variants={itemVariants}>
            {text}
          </motion.span>
        </span>
      ) : (
        children
      )}
    </MotionTag>
  );
}

/**
 * RevealLine: A single masked line item to be used inside RevealText.
 */
export function RevealLine({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span className="block" variants={itemVariants}>
        {children}
      </motion.span>
    </span>
  );
}

/**
 * ScrollReveal: Reusable scroll-triggered entrance animation for sections and cards.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
