'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface UpworkBadgeProps {
  variant?: 'hero' | 'about' | 'inline'
  className?: string
}

export function UpworkBadge({ variant = 'hero', className = '' }: UpworkBadgeProps) {
  const upworkGreen = '#14A800'
  
  if (variant === 'hero') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className={`inline-flex items-center gap-2 bg-gradient-to-r from-[#14A800]/10 to-[#14A800]/5 border-2 border-[#14A800]/30 rounded-full px-4 py-2 shadow-lg backdrop-blur-sm ${className}`}
      >
        <Star className="w-5 h-5" style={{ color: upworkGreen }} fill={upworkGreen} />
        <div className="flex flex-col">
          <span className="text-sm font-bold" style={{ color: upworkGreen }}>Top Rated</span>
          <span className="text-xs font-medium text-foreground/70">100% Job Success</span>
        </div>
      </motion.div>
    )
  }
  
  if (variant === 'inline') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className={`inline-flex items-center gap-2 bg-card border border-[#14A800]/30 rounded-lg px-3 py-2 ${className}`}
      >
        <Star className="w-4 h-4" style={{ color: upworkGreen }} fill={upworkGreen} />
        <span className="text-sm font-semibold" style={{ color: upworkGreen }}>Upwork Top Rated</span>
      </motion.div>
    )
  }
  
  // about variant (keeping for future use even though not adding to about section per instructions)
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`absolute top-2 right-2 bg-gradient-to-br from-[#14A800] to-[#0d7700] text-white rounded-lg px-3 py-2 shadow-xl ${className}`}
    >
      <div className="flex items-center gap-1">
        <Star className="w-4 h-4" fill="white" />
        <span className="text-xs font-bold">Top Rated</span>
      </div>
    </motion.div>
  )
}
