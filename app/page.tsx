"use client";

import Hero from "@/components/sections/Hero";
import NationalOverview from "@/components/sections/NationalOverview";
import StateComparison from "@/components/sections/StateComparison";
import IndiaMap3D from "@/components/sections/IndiaMap3D";
import ReadinessScore from "@/components/sections/ReadinessScore";
import InfrastructureAnalysis from "@/components/sections/InfrastructureAnalysis";
import TimeSeriesAndPolicy from "@/components/sections/TimeSeriesAndPolicy";
import ExportPanel from "@/components/sections/ExportPanel";

import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8 }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <Hero />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <NationalOverview />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <StateComparison />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
        className="border-y border-white/5"
      >
        <IndiaMap3D />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <ReadinessScore />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <InfrastructureAnalysis />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <TimeSeriesAndPolicy />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <ExportPanel />
      </motion.div>
    </div>
  );
}
