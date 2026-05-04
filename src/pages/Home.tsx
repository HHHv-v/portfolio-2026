/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Code2, Palette, GraduationCap, ArrowRight } from 'lucide-react';

const LANES = [
  { id: '01', title: 'CODING', description: 'Architecting digital performance through technical precision.', icon: Code2, value: 'coding' },
  { id: '02', title: 'DESIGN', description: 'Visual systems engineered for athletic brand discipline.', icon: Palette, value: 'design' },
  { id: '03', title: 'STUDY', description: 'Academic research into the physics of interaction design.', icon: GraduationCap, value: 'study' },
];

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <main className="flex-grow flex flex-col pt-24 bg-track-green">
      {/* Hero Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none overflow-hidden uppercase select-none">
        <span className="text-[30vw] font-black italic tracking-tighter">portfolio.</span>
      </div>

      <div className="relative flex flex-col h-full border-t-2 border-track-white bg-track-green">
        {LANES.map((lane, index) => (
          <motion.div
            key={lane.id}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
            onClick={() => onNavigate(lane.value)}
            className="group relative flex-grow overflow-hidden border-b-2 border-track-white bg-track-red/90 hover:bg-track-red transition-colors cursor-pointer"
          >
            <div className="flex items-center h-full min-h-[25vh] px-8 md:px-16 py-12 gap-8 md:gap-16">
              {/* Lane Number */}
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-4 border-track-white flex items-center justify-center shrink-0">
                <span className="text-2xl md:text-5xl font-black italic">{lane.id}</span>
              </div>

              {/* Content */}
              <div className="flex-grow">
                <h2 className="text-display-xl uppercase mb-2 group-hover:italic transition-all">
                  {lane.title}
                </h2>
                <p className="max-w-xl text-lg md:text-xl font-bold opacity-80 uppercase leading-snug">
                  {lane.description}
                </p>
              </div>

              {/* Arrow Icon */}
              <div className="hidden md:flex items-center justify-center w-12 h-12 border-2 border-track-white rounded-full group-hover:translate-x-2 transition-transform">
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>

            {/* Decorative Track Lines (on hover) */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-track-white/20 group-hover:bg-track-white/40 transition-all scale-x-0 group-hover:scale-x-100 origin-left" />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
