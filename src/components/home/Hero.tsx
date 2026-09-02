"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { WavyBackground } from "@/components/ui/wavy-background";
import { ArrowDown, ArrowRight, ShieldCheck, Cpu, Layers } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-white">
      {/* Background Cinematic Motion Canvas */}
      <div className="absolute inset-0 z-0 opacity-45 pointer-events-none">
        <WavyBackground
          containerClassName="h-full w-full"
          backgroundFill="#ffffff"
          waveOpacity={0.18}
          speed="slow"
          blur={14}
        />
      </div>

      {/* Decorative Subtle Radial Gradient Mask */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white pointer-events-none z-1" />

      {/* Main Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pt-16 pb-12">
        <Container size="default">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            
            {/* Enterprise Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-8 shadow-2xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              <span>Custom Enterprise Operations Layer</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-slate-900 leading-[1.05] text-balance mb-8"
            >
              One Command Center.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700">
                Every Operational System.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl md:text-2xl text-slate-600 font-normal max-w-2xl leading-relaxed mb-10 text-balance"
            >
              Your systems remain. OpsFlash orchestrates your CRMs, ERPs, databases, and APIs
              into a custom operations layer built around how your enterprise actually executes.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Discuss a Deployment</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#system-map"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-medium text-slate-700 hover:text-slate-900 bg-white/90 hover:bg-slate-50 border border-slate-200/90 rounded-xl shadow-2xs transition-all hover:border-slate-300"
              >
                <span>Explore Orchestration</span>
              </a>
            </motion.div>

            {/* Enterprise Highlights Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-16 pt-8 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 text-slate-500 text-xs font-medium tracking-tight"
            >
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Dedicated Enterprise VPS/Cloud</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-600" />
                <span>Single-Click Operational Cascades</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Zero SaaS Replacement Required</span>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* Clean Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative z-10 pb-6 flex justify-center text-slate-400 hover:text-slate-600 transition-colors"
      >
        <a href="#problem" className="flex flex-col items-center gap-2 group cursor-pointer">
          <span className="text-xs font-medium uppercase tracking-widest text-slate-400 group-hover:text-blue-600 transition-colors">
            System Disconnect
          </span>
          <ArrowDown className="w-4 h-4 animate-bounce text-blue-600/70" />
        </a>
      </motion.div>
    </section>
  );
};
