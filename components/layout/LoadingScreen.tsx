"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
        >
          <div className="relative">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-32 h-32 rounded-full border-4 border-primary/20 flex items-center justify-center"
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center text-primary"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            >
              <Zap size={48} className="fill-current" />
            </motion.div>
          </div>

          <div className="mt-8 w-64 h-1.5 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeInOut" }}
            />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center"
          >
            <p className="text-sm font-bold tracking-widest text-foreground uppercase">Initialising System</p>
            <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">EV India 2026: EDA Dashboard</p>
            <p className="text-xs font-mono text-primary mt-2">{progress}%</p>
          </motion.div>

          <div className="absolute bottom-10 text-[10px] text-muted-foreground font-mono">
            SECURE_BOOT_v1.0 // AUTH_BY_DEEPMIND
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
