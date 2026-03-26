"use client";

import React, { useMemo, useState } from "react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { History, Milestone, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { EV_DATA } from "@/data/ev_data";
import { motion } from "framer-motion";

const POLICY_TIMELINE = [
  { year: 2020, title: "FAME-II Extension", desc: "Government extended FAME-II incentives to accelerate 2W and 4W adoption.", icon: Milestone },
  { year: 2021, title: "PLI for Advanced Cell Chemistry", desc: "Launched ₹18,100 Cr scheme for battery manufacturing in India.", icon: Milestone },
  { year: 2022, title: "Battery Swapping Policy", desc: "NITI Aayog released draft policy for standardized battery swapping.", icon: Milestone },
  { year: 2023, title: "Tamil Nadu EV Policy 2023", desc: "Aggressive subsidies and 100% tax exemption for 2W/4W registrations.", icon: ShieldCheck, highlight: true },
  { year: 2024, title: "State EV Charging infra Mission", desc: "Major push for DC fast chargers every 25km on national highways.", icon: Milestone },
  { year: 2025, title: "Net Zero Mobility Goal", desc: "India achieves milestone of 1M+ monthly EV registrations.", icon: Milestone },
  { year: 2026, title: "Universal Charging Grid", desc: "Projected completion of the Nationwide Interoperable Charging Protocol.", icon: Zap, highlight: true },
];

export default function TimeSeriesAndPolicy() {
  const comparisonData = useMemo(() => {
    const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
    const states = ["Tamil Nadu", "Maharashtra", "Delhi", "Karnataka"];
    
    return years.map(year => {
      const yearObj: any = { year };
      states.forEach(state => {
        const found = EV_DATA.find(d => d.state === state && d.year === year);
        if (found) {
          yearObj[state] = found.sales_2w + found.sales_3w + found.sales_4w;
        }
      });
      return yearObj;
    });
  }, []);

  return (
    <section id="trends" className="py-24 px-6 lg:px-12 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-2">
            <History size={20} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Temporal Evolution</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground">
            TIME-SERIES <span className="text-primary opacity-50">& POLICY</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Comparison Line Chart */}
          <div className="space-y-8">
            <Card className="bg-card/40 border-primary/10">
              <CardHeader>
                <CardTitle className="text-xl font-black tracking-tighter uppercase">State-wise Competition</CardTitle>
                <CardDescription className="text-xs font-medium text-muted-foreground">Comparative growth trajectories of top 4 EV markets.</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px] pt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }}
                      tickFormatter={(v) => `${(v/1000).toFixed(0)}k`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(10,25,47,0.9)', 
                        borderColor: 'rgba(100,255,218,0.2)',
                        borderRadius: '12px',
                        fontSize: '12px'
                      }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', textTransform: 'uppercase', fontWeight: 800 }} />
                    <Line type="monotone" dataKey="Tamil Nadu" stroke="#eab308" strokeWidth={4} dot={{ r: 4 }} activeDot={{ r: 8 }} animationDuration={3000} />
                    <Line type="monotone" dataKey="Maharashtra" stroke="#64ffda" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 3 }} animationDuration={2000} />
                    <Line type="monotone" dataKey="Delhi" stroke="#007fff" strokeWidth={2} dot={{ r: 2 }} animationDuration={1000} />
                    <Line type="monotone" dataKey="Karnataka" stroke="#4ade80" strokeWidth={2} dot={{ r: 2 }} animationDuration={1500} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
              <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Competitive Insight</h4>
              <p className="text-sm font-medium text-foreground/80 leading-relaxed italic">
                "Tamil Nadu's 2023 policy pivot resulted in a 42% steeper trajectory for 4W adoption compared to Maharashtra despite lower baseline infrastructure."
              </p>
            </div>
          </div>

          {/* Policy Timeline */}
          <div className="space-y-8">
            <div className="flex flex-col gap-6">
              {POLICY_TIMELINE.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-12 group"
                >
                  {/* Vertical Line */}
                  {index !== POLICY_TIMELINE.length - 1 && (
                    <div className="absolute left-6 top-10 bottom-0 w-[1px] bg-gradient-to-b from-primary/30 to-transparent group-hover:from-primary transition-colors" />
                  )}
                  
                  {/* Dot */}
                  <div className={cn(
                    "absolute left-3.5 top-2 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                    item.highlight 
                      ? "bg-yellow-500 border-yellow-500 ring-4 ring-yellow-500/20 scale-125" 
                      : "bg-background border-primary/40 group-hover:border-primary group-hover:scale-110"
                  )}>
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      item.highlight ? "bg-background" : "bg-primary group-hover:animate-ping"
                    )} />
                  </div>

                  <div className={cn(
                    "p-5 rounded-2xl border transition-all duration-500 shadow-xl",
                    item.highlight 
                      ? "bg-yellow-500/5 border-yellow-500/20 hover:border-yellow-500/40" 
                      : "bg-white/2 border-white/5 hover:bg-white/5 hover:border-primary/20"
                  )}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest",
                        item.highlight ? "text-yellow-500" : "text-primary/60"
                      )}>{item.year} Milestone</span>
                      <item.icon size={14} className={item.highlight ? "text-yellow-500" : "text-muted-foreground"} />
                    </div>
                    <h4 className="text-base font-black text-foreground tracking-tight">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                    
                    {item.highlight && (
                      <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-yellow-500 uppercase">
                        <ArrowRight size={12} />
                        Triggered 2.5x growth surge
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function cn(...inputs: any) {
  return inputs.filter(Boolean).join(" ");
}
