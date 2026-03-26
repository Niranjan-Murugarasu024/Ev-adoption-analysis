"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getLatestData, getVehicleTypeSplit } from "@/lib/data-utils";
import { Layers, PieChart as PieIcon } from "lucide-react";

const COLORS = [
  "#64ffda", // Primary Cyan
  "#007fff", // Electric Blue
  "#4ade80", // Soft Green
  "#a855f7", // Purple
  "#f97316", // Orange
];

export default function StateComparison() {
  const latestData = useMemo(() => {
    const data = getLatestData();
    return [...data]
      .sort((a, b) => (b.sales_2w + b.sales_3w + b.sales_4w) - (a.sales_2w + a.sales_3w + a.sales_4w))
      .slice(0, 10)
      .map(d => ({
        name: d.state,
        sales: d.sales_2w + d.sales_3w + d.sales_4w,
        stations: d.charging_stations
      }));
  }, []);

  const vehicleSplit = useMemo(() => getVehicleTypeSplit(), []);

  return (
    <section id="comparison" className="py-24 px-6 lg:px-12 bg-background/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Layers size={20} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Competitive Analysis</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground">
            STATE <span className="text-primary opacity-50">LEADERBOARD</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bar Chart - Top 10 States */}
          <Card className="lg:col-span-2 bg-card/40 border-primary/10">
            <CardHeader>
              <CardTitle className="text-xl font-black tracking-tighter uppercase">Top 10 Performers (2026)</CardTitle>
              <CardDescription className="text-xs font-medium text-muted-foreground">
                Ranked by total EV registration volume across all segments.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[500px] pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={latestData}
                  margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }}
                    width={100}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ 
                      backgroundColor: 'rgba(10,25,47,0.9)', 
                      borderColor: 'rgba(100,255,218,0.2)',
                      borderRadius: '12px',
                      fontSize: '12px'
                    }}
                  />
                  <Bar 
                    dataKey="sales" 
                    fill="var(--color-primary)" 
                    radius={[0, 4, 4, 0]}
                    barSize={30}
                    animationDuration={1500}
                  >
                    {latestData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.name === "Tamil Nadu" ? "#eab308" : "var(--color-primary)"} 
                        fillOpacity={1 - index * 0.08}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Pie Chart - Vehicle Mix */}
          <Card className="bg-card/40 border-primary/10">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <PieIcon size={16} className="text-primary" />
                <CardTitle className="text-lg font-black tracking-tighter uppercase">Market Segments</CardTitle>
              </div>
              <CardDescription className="text-xs font-medium text-muted-foreground">
                Distribution of vehicle types in 2026 across India.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] flex flex-col items-center justify-center pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleSplit}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={8}
                    dataKey="value"
                    animationDuration={1500}
                  >
                    {vehicleSplit.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(10,25,47,0.9)', 
                      borderColor: 'rgba(100,255,218,0.2)',
                      borderRadius: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="mt-8 grid grid-cols-3 gap-6 w-full px-4">
                {vehicleSplit.map((item, i) => (
                  <div key={item.name} className="flex flex-col items-center">
                    <div className="flex items-center gap-1.5 mb-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">{item.name}</span>
                    </div>
                    <span className="text-sm font-black text-foreground">
                      {Math.round((item.value / vehicleSplit.reduce((a, b) => a + b.value, 0)) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
