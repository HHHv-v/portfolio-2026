/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Download } from 'lucide-react';

const CERTIFICATES = [
  { title: 'Google UX Design Professional', issuer: 'ISSUED: 2023 / GOOGLE' },
  { title: 'Web Design Specialist', issuer: 'ISSUED: 2022 / KOREA DATA AGENCY' },
  { title: 'Frontend Engineering Cert', issuer: 'ISSUED: 2022 / TECH INSTITUTE' },
  { title: 'Graphic Design Master', issuer: 'ISSUED: 2021 / DESIGN ACADEMY' },
];

const EDUCATION = [
  { title: 'Visual Communications Design', degree: 'Bachelor of Fine Arts (BFA)', period: '2016 — 2020' },
  { title: 'Interactive Media Design', degree: 'Professional Certification Program', period: '2020 — 2021' },
];

const ACTIVITIES = [
  { id: '01', title: 'Lead Designer @ Track Studio', details: '2021 — PRESENT / SEOUL' },
  { id: '02', title: 'Interaction Dev Intern', details: '2020 — 2021 / REMOTE' },
  { id: '03', title: 'Global Design Sprint Winner', details: '2022 / HACKATHON' },
];

const SKILLS = [
  'Figma', 'Adobe Illustrator', 'Photoshop', 'After Effects', 'VS Code', 
  'Tailwind CSS', 'React', 'PostgreSQL', 'Cinema 4D'
];

export default function Contact() {
  return (
    <main className="flex-grow pt-24 min-h-screen">
      {/* Kinetic Hero Section */}
      <section className="overflow-hidden py-12 border-b-2 border-white bg-track-green">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex whitespace-nowrap gap-12"
        >
          <span className="text-6xl md:text-9xl font-black text-white italic uppercase opacity-90">ATHLETE PROFILE — SPEC 001 — DESIGN DISCIPLINE — </span>
          <span className="text-6xl md:text-9xl font-black text-white italic uppercase opacity-90">ATHLETE PROFILE — SPEC 001 — DESIGN DISCIPLINE — </span>
        </motion.div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-white">
        {/* Left Column: Portrait & About */}
        <aside className="lg:col-span-4 border-r-2 border-white p-8 md:p-12 flex flex-col gap-12 bg-track-green">
          {/* Lane 01: The Portrait */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-4 opacity-60">LANE_01 // IDENTIFICATION</div>
            <div className="p-2 bg-track-green border-2 border-white/20 aspect-square overflow-hidden">
              <img 
                alt="Professional Profile" 
                className="w-full h-full object-cover transition-all duration-500" 
                src="https://lh3.googleusercontent.com/aida/ADBb0ujpNRz11rZGBonuQv9vBEcfTgFY9Bruxyg032J0y6rMf1KgXQaTXsrcOcc6dFr7GackAhJCPdg1T06RNfRumPjyNUy94zqNzKbqlcmaZX1kxkKiuT8qIrucIBj7VE1p8IuPj2dgSn2cy8_fsY4x64pmbuOpoSWl0gHdbZDtoD06ifvID63HV5AEz2oHRXoLxjF_q0OlXoqpHcnue0hCgrNBf_0q-H3I-Mi0rOuSOoiGlao7tIz0JHG21yJ2_OpCUHLfIXmck19D"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Lane 02: About */}
          <div className="border-t-2 border-white pt-8">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6 opacity-60">LANE_02 // ABOUT (기본정보)</div>
            <h1 className="text-5xl md:text-6xl font-black text-white italic uppercase mb-6 leading-none tracking-tighter">THE CREATIVE RACER</h1>
            <p className="text-lg text-white/80 leading-relaxed font-medium">
              Forged in the fires of high-octane visual storytelling. Specialized in breaking the sound barrier between user intent and digital execution. A disciplined approach to design-driven development and visual communication.
            </p>
          </div>

          <button className="w-full bg-track-red text-white flex items-center justify-center gap-3 font-black text-2xl uppercase italic py-6 border-2 border-white hover:bg-white hover:text-track-green transition-all group">
            <Download className="w-6 h-6 group-hover:bounce" />
            DOWNLOAD_CV.PDF
          </button>
        </aside>

        {/* Right Column: Stats & Lists */}
        <section className="lg:col-span-8 bg-track-green">
          {/* Section: Certificates */}
          <div className="p-8 md:p-12 border-b-2 border-white">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-8 opacity-60">LANE_03 // CERTIFICATE (자격증)</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {CERTIFICATES.map((cert, i) => (
                <div key={i} className="border-l-4 border-track-red pl-4">
                  <div className="text-xl md:text-2xl text-white uppercase italic font-black">{cert.title}</div>
                  <div className="text-xs font-bold text-white/50 tracking-widest mt-1">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Education */}
          <div className="p-8 md:p-12 border-b-2 border-white">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-8 opacity-60">LANE_04 // EDUCATION (학력사항)</div>
            <div className="space-y-8">
              {EDUCATION.map((edu, i) => (
                <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/20 pb-6 last:border-0">
                  <div>
                    <div className="text-2xl md:text-3xl text-white uppercase italic font-black">{edu.title}</div>
                    <div className="text-sm font-bold text-white/60 tracking-wider mt-1">{edu.degree}</div>
                  </div>
                  <div className="text-2xl font-black text-track-red mt-2 md:mt-0 italic">{edu.period}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Split Section: Activities & Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Activities */}
            <div className="p-8 md:p-12 border-r-2 border-white border-b-2 md:border-b-0">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-8 opacity-60">LANE_05 // ACTIVITIES (활동이력)</div>
              <ul className="space-y-8">
                {ACTIVITIES.map((act) => (
                  <li key={act.id} className="flex gap-4 items-start">
                    <span className="text-track-red font-black text-xl italic">{act.id}</span>
                    <div>
                      <h4 className="text-xl text-white uppercase italic font-black leading-tight">{act.title}</h4>
                      <p className="text-xs font-bold text-white/60 tracking-wider mt-1">{act.details}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="p-8 md:p-12">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-8 opacity-60">LANE_06 // SKILLS (사용 프로그램)</div>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 border-2 border-white text-white text-[10px] font-black uppercase tracking-widest hover:bg-track-red transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
