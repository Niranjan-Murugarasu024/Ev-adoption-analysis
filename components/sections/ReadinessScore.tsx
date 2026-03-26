"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ArrowUpRight, Award, Info, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { EV_DATA } from "@/data/ev_data";
import { calculateReadiness, getLatestData } from "@/lib/data-utils";
import { cn } from "@/lib/utils";

function RadialGauge({ value, label, size = 120, strokeWidth = 10, color = "var(--color-primary)" }: any) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-black text-foreground tracking-tighter">{value}%</span>
        </div>
      </div>
      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{label}</span>
    </div>
  );
}

export default function ReadinessScore() {
  const [search, setSearch] = useState("");
  
  const leaderboardData = useMemo(() => {
    const latest = getLatestData();
    return latest
      .map(item => calculateReadiness(item, EV_DATA))
      .sort((a, b) => b.score - a.score);
  }, []);

  const filteredData = leaderboardData.filter(d => 
    d.state.toLowerCase().includes(search.toLowerCase())
  );

  const topState = leaderboardData[0];

  return (
    <section id="readiness" className="py-24 px-6 lg:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-2">
            <ShieldCheck size={20} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Proprietary EDA Metric</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground">
            EV READINESS <span className="text-primary opacity-50">INDEX</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl font-medium leading-relaxed">
            Our multi-dimensional score evaluating state-level transition maturity based on sales, 
            infrastructure density, and policy strength.
          </p>
        </div>

        {/* Featured Top State */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card className="lg:col-span-1 bg-primary/5 border-primary/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Award size={120} />
            </div>
            <CardHeader>
              <CardTitle className="text-xl font-black tracking-tighter uppercase text-primary">Market Leader</CardTitle>
              <CardDescription className="text-xs font-bold text-foreground/60 uppercase tracking-widest">Rank #1 Overall</CardDescription>
            </CardHeader>
            <CardContent>
              <h3 className="text-5xl font-black tracking-tighter text-foreground">{topState.state}</h3>
              <div className="mt-8 grid grid-cols-1 gap-6">
                <RadialGauge value={topState.score} label="Overall Index Score" size={160} strokeWidth={12} />
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Calculation Weights</span>
                    <span className="text-[10px] font-mono text-primary">PROPRIETARY_v2.1</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="px-3 py-2 rounded-lg bg-background/50 border border-white/5 text-[10px] font-bold text-muted-foreground">
                      Infrastructure (30%)
                    </div>
                    <div className="px-3 py-2 rounded-lg bg-background/50 border border-white/5 text-[10px] font-bold text-muted-foreground">
                      Sales Growth (50%)
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card className="lg:col-span-2 bg-card/40 border-primary/10 flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-black tracking-tighter uppercase">State Leaderboard</CardTitle>
                <CardDescription className="text-xs font-medium text-muted-foreground">Full ranking of all evaluated states by maturity score.</CardDescription>
              </div>
              <div className="relative w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                <Input 
                  placeholder="Filter states..." 
                  className="pl-9 h-9 bg-background/50 border-white/5 text-xs focus-visible:ring-primary"
                  value={search}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                  suppressHydrationWarning
                />
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto max-h-[500px] pr-2 scrollbar-thin scrollbar-thumb-primary/20">
              <div className="space-y-4">
                {filteredData.map((item, index) => (
                  <motion.div
                    key={item.state}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-xl border transition-all duration-300",
                      item.state === "Tamil Nadu" 
                        ? "bg-yellow-500/10 border-yellow-500/30 ring-1 ring-yellow-500/20" 
                        : "bg-white/2 border-white/5 hover:bg-white/5 hover:border-primary/20"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm",
                      index === 0 ? "bg-primary text-background" : "bg-white/5 text-muted-foreground"
                    )}>
                      {index + 1}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{item.state}</span>
                        {item.state === "Tamil Nadu" && <Award size={14} className="text-yellow-500 fill-current" />}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.score}%` }}
                            className={cn("h-full", item.state === "Tamil Nadu" ? "bg-yellow-500" : "bg-primary")} 
                          />
                        </div>
                        <span className="text-[10px] font-black text-muted-foreground min-w-[30px]">{item.score}%</span>
                      </div>
                    </div>

                    <div className="hidden md:flex flex-col items-end gap-1">
                      <div className="flex gap-2">
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Policy</span>
                          <span className="text-xs font-black text-foreground">{item.policy_score_norm}</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Infra</span>
                          <span className="text-xs font-black text-foreground">{item.charging_density_norm}</span>
                        </div>
                      </div>
                    </div>
                    
                    <button suppressHydrationWarning className="p-2 rounded-lg hover:bg-white/10 text-muted-foreground transition-colors">
                      <ArrowUpRight size={18} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formula breakdown info */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col md:flex-row items-center gap-6">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <Info size={24} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-1">Methodology Note</p>
            <p className="text-sm text-foreground/80 leading-relaxed font-medium">
              Readiness Score = (Sales Growth Norm × 0.50) + (Infrastructure Density × 0.30) + (Policy Effectiveness × 0.20). 
              All indicators are normalized against the national peak performer for each category to ensure relative market comparison.
            </p>
          </div>
          <div className="px-6 py-2 rounded-full border border-primary/20 text-xs font-bold text-primary whitespace-nowrap">
            Updated: Q1 2026
          </div>
        </div>
      </div>
    </section>
  );
}
