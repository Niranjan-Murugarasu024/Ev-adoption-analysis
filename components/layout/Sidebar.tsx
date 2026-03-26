"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  LayoutDashboard, 
  Map, 
  BarChart3, 
  BatteryCharging, 
  ShieldCheck, 
  History, 
  Download, 
  Code2,
  Menu,
  X,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const NAV_ITEMS = [
  { id: "hero", label: "Intro", icon: Zap },
  { id: "national", label: "National Overview", icon: LayoutDashboard },
  { id: "comparison", label: "State Comparison", icon: BarChart3 },
  { id: "map", label: "3D Explorer", icon: Map },
  { id: "readiness", label: "Readiness Index", icon: ShieldCheck },
  { id: "charging", label: "Infrastructure", icon: BatteryCharging },
  { id: "trends", label: "Time-Series", icon: History },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    if (window.innerWidth < 1024) setIsOpen(false);
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden text-primary"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="fixed inset-y-0 left-0 z-40 w-64 bg-background/80 backdrop-blur-xl border-r border-border flex flex-col"
          >
            <div className="p-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(var(--primary),0.5)]">
                <Zap className="text-background w-6 h-6 fill-current" />
              </div>
              <div>
                <h1 className="font-bold text-sm tracking-tighter text-foreground whitespace-nowrap">EV INDIA 2026</h1>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-tight">EDA Explorer</p>
              </div>
            </div>

            <ScrollArea className="flex-1 px-4">
              <nav className="space-y-1 py-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    suppressHydrationWarning
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 group relative overflow-hidden",
                      activeSection === item.id 
                        ? "bg-primary/10 text-primary" 
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5", activeSection === item.id ? "text-primary" : "text-muted-foreground")} />
                    <span className="text-sm font-medium">{item.label}</span>
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="active-indicator"
                        className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                      />
                    )}
                    <ChevronRight className={cn(
                      "ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity",
                      activeSection === item.id && "opacity-100"
                    )} />
                  </button>
                ))}
              </nav>

              <Separator className="my-4 bg-border/50" />

              <div className="space-y-1 py-4">
                <p className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Actions</p>
                {[
                  { label: "Export PDF", icon: Download },
                  { label: "Python Code", icon: Code2 },
                ].map((item) => (
                  <button
                    key={item.label}
                    suppressHydrationWarning
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-300"
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-border mt-auto">
              <div className="bg-primary/5 rounded-xl p-3 border border-primary/20">
                <p className="text-[10px] text-primary font-semibold uppercase tracking-wider">Project Credits</p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">N</div>
                  <div>
                    <p className="text-xs font-medium text-foreground">Niranjan</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
