"use client";

import React from "react";
import { Download, Code2, FileText, CheckCircle2, Copy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const PYTHON_CODE = `import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# EV India 2026: EDA Project Code
# Author: Niranjan (College Project)

# Sample Data Loading
data = {
    'State': ['Tamil Nadu', 'Maharashtra', 'Delhi', 'Karnataka', 'Gujarat'],
    'Sales_2W': [295000, 328000, 210000, 278000, 245000],
    'Charging_Stations': [2800, 3800, 4800, 3200, 2900],
    'Readiness_Score': [100, 98, 100, 98, 96]
}

df = pd.DataFrame(data)

# 1. State-wise Sales Visualization
plt.figure(figsize=(10, 6))
sns.barplot(x='State', y='Sales_2W', data=df, palette='viridis')
plt.title('EV 2-Wheeler Sales by State (2026 Forecast)')
plt.show()

# 2. Correlation Analysis
correlation = df['Sales_2W'].corr(df['Charging_Stations'])
print(f"Sales to Infrastructure Correlation: {correlation:.2f}")
`;

export default function ExportPanel() {
  const handleDownloadPDF = async () => {
    const mainElement = document.querySelector("main");
    if (!mainElement) return;

    try {
      const canvas = await html2canvas(mainElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#020617", // Match the background
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "p",
        unit: "px",
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save("EV_India_2026_Report.pdf");
      alert("Report successfully generated and downloaded!");
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("PDF generation failed. Please try again.");
    }
  };

  const copyPythonCode = () => {
    navigator.clipboard.writeText(PYTHON_CODE);
    alert("Python EDA code copied to clipboard for college submission!");
  };

  return (
    <section className="py-24 px-6 lg:px-12 bg-background/50 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 text-primary mb-2">
              <Download size={20} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Deliverables & Exports</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground">
              FINAL <span className="text-primary opacity-50">SUBMISSION</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl font-medium leading-relaxed">
              Export high-fidelity reports and standardized Python code for academic submission 
              and further exploratory research.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 text-sm font-bold text-foreground">
                <CheckCircle2 size={18} className="text-primary" />
                <span>60 FPS Interactive Visualizations</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-bold text-foreground">
                <CheckCircle2 size={18} className="text-primary" />
                <span>Standardized Readiness Analytics</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-bold text-foreground">
                <CheckCircle2 size={18} className="text-primary" />
                <span>Curated Python EDA Implementation</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="bg-card/40 border-primary/10 hover:border-primary/40 transition-all group">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-2">
                  <FileText size={24} />
                </div>
                <CardTitle className="text-lg font-black tracking-tight">Full Report</CardTitle>
                <CardDescription className="text-xs">Download all charts and insights in a professional PDF.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button suppressHydrationWarning onClick={handleDownloadPDF} className="w-full bg-primary text-background font-bold gap-2">
                  Download PDF
                  <Download size={16} />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card/40 border-primary/10 hover:border-primary/40 transition-all group">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-2">
                  <Code2 size={24} />
                </div>
                <CardTitle className="text-lg font-black tracking-tight">Python Code</CardTitle>
                <CardDescription className="text-xs">Pre-written Pandas/Seaborn code for university report.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button suppressHydrationWarning variant="outline" onClick={copyPythonCode} className="w-full border-blue-500/20 hover:bg-blue-500/5 text-blue-500 font-bold gap-2">
                  Copy Script
                  <Copy size={16} />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-40">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center font-black">EV</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Industrial EDA Project <br/> v1.1.0 r2026
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[10px] font-black tracking-widest uppercase">Made for College Report</p>
            <p className="text-[10px] font-bold text-primary mt-1 uppercase tracking-[0.2em]">Niranjan</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
