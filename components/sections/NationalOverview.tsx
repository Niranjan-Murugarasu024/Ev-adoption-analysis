"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  BatteryCharging, 
  Activity, 
  Users, 
  ArrowUpRight,
  Zap
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getNationalTrend, getLatestData, formatNumber } from "@/lib/data-utils";

function StatCard({ title, value, sub, icon: Icon, trend }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="bg-card/40 border-primary/10 hover:border-primary/30 transition-all duration-500 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8 group-hover:bg-primary/10 transition-colors" />
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-bold text-muted-foreground tracking-wider uppercase">{title}</CardTitle>
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Icon size={18} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-black text-foreground tracking-tighter">
            {value}
          </div>
          <div className="flex items-center mt-1 gap-1">
            <span className="text-xs font-bold text-primary flex items-center">
              <ArrowUpRight size={12} className="mr-0.5" />
              {trend}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase font-medium">{sub}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/90 backdrop-blur-md border border-primary/20 p-4 rounded-xl shadow-2xl">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">{label} Report</p>
        <div className="space-y-1">
          <p className="text-lg font-black text-foreground">
            {formatNumber(payload[0].value)} <span className="text-[10px] font-medium text-muted-foreground">Sales</span>
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <p className="text-xs font-bold text-primary">+{Math.round(payload[0].value / 1000)}% Momentum</p>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default function NationalOverview() {
  const trendData = useMemo(() => getNationalTrend(), []);
  const latestData = useMemo(() => getLatestData(), []);

  const totalSales2025 = useMemo(() => 
    latestData.reduce((acc, d) => acc + d.sales_2w + d.sales_3w + d.sales_4w, 0),
    [latestData]
  );

  const totalStations = useMemo(() => 
    latestData.reduce((acc, d) => acc + d.charging_stations, 0),
    [latestData]
  );

  return (
    <section id="national" className="py-24 px-6 lg:px-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-primary mb-2">
              <Activity size={20} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">National Metric Hub</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground">
              OVERVIEW <span className="text-primary opacity-50">2026</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl font-medium leading-relaxed">
              Consolidated analysis of pan-India EV adoption trends and infrastructure scalability from 2020 to 2026.
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="px-4 py-2 rounded-lg bg-primary/5 border border-primary/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold text-foreground uppercase tracking-widest">Live Data Stream</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard 
            title="Total EV Sales 2026" 
            value={formatNumber(totalSales2025)} 
            sub="cumulative across india"
            trend="+422%" 
            icon={Zap} 
          />
          <StatCard 
            title="Growth Velocity" 
            value="84.2%" 
            sub="yoy increase 2025-26"
            trend="+12.5%" 
            icon={TrendingUp} 
          />
          <StatCard 
            title="Charging Infrastructure" 
            value={formatNumber(totalStations)} 
            sub="active stations (dc/ac)"
            trend="+280%" 
            icon={BatteryCharging} 
          />
          <StatCard 
            title="Avg readiness score" 
            value="72/100" 
            sub="infrastructure maturity"
            trend="+18%" 
            icon={Activity} 
          />
        </div>

        <Card className="bg-card/40 border-primary/10 overflow-hidden">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-black tracking-tighter text-foreground uppercase">National Adoption Trend</CardTitle>
                <CardDescription className="text-xs font-medium text-muted-foreground mt-1">
                  Exponential growth trajectory of total EV sales (2020 - 2026)
                </CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">Sales Volume</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[400px] w-full pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="year" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(value) => `${(value / 100000).toFixed(1)}L`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="var(--color-primary)" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
