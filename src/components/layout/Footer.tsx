import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/50 py-16 transition-colors">
      <Container size="default">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-7 h-7 rounded-md overflow-hidden border border-slate-200 shadow-2xs">
                <Image
                  src="/logo.jpg"
                  alt="OpsFlash"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-semibold text-lg text-slate-900">OpsFlash</span>
            </Link>
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              Custom operational command centers for modern enterprises. Unifying disparate
              systems into one intelligent action layer.
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Deployed into client-controlled dedicated infrastructure across US, GCC, and Europe.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Platform Architecture
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-600">
              <li>
                <a href="#system-map" className="hover:text-blue-600 transition-colors">
                  System Orchestration
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-blue-600 transition-colors">
                  Connect / Understand / Act
                </a>
              </li>
              <li>
                <a href="#action-demo" className="hover:text-blue-600 transition-colors">
                  Multi-System Action Demo
                </a>
              </li>
              <li>
                <a href="#deployment" className="hover:text-blue-600 transition-colors">
                  Private Cloud Architecture
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Enterprise Engagements
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-600">
              <li>
                <a href="#use-cases" className="hover:text-blue-600 transition-colors">
                  Operational Domains
                </a>
              </li>
              <li>
                <a href="#engagement" className="hover:text-blue-600 transition-colors">
                  Rollout Methodology
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-600 transition-colors">
                  Schedule Architecture Review
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} OpsFlash. All rights reserved.</p>
          <p className="text-slate-400">
            Enterprise Operations Command Layer
          </p>
        </div>
      </Container>
    </footer>
  );
};
