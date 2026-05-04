/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const STUDY_LANES = [
  {
    id: '01',
    date: 'Oct 2023',
    title: 'Human-Computer Athleticism',
    description: 'A research paper exploring the parallels between high-performance sports training and the cognitive load of complex digital interfaces.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2gaISZeEuCaG65Q1WieJZAcjatjK9kj84ZJdB-ntVqWJCzLgad2jZfnZPYgubdsx8FnmW_RGHBmov6J4Apaq688ZEzxyl3-5QDwih57S3zy1A6MIBiBq16aYHXzu6Pbx5YhwQQtse6bO5JrTsTkVL402OXbe-8DAWnbeKfJFc9omsU_w7fnk7IYAkPj_21f0AQLJ7YQxqriNRzLvV0zsdAL3ey2wb3hmGhk33RcmGepT0AQlYuZMuMVAoee_V0J0UO0_fCp1d4ck'
  },
  {
    id: '02',
    date: 'June 2023',
    title: 'Typography as Motion',
    description: 'Case study on the physiological response to kinetic typography in high-stress digital environments.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl8ybrs1-HefsCOdsQgNHYbUT5mYLXdrwxjtW5k-SrNUIoM0idTn1ZbXr0sblahhQyvD4juc9WIicajy5hSPg3B8dCbhtb8kb9N5j0BkMecccXcm9Usxj1Xm9GmOUUZ-NU3xdMrTTPtdPj8YaSJlxYJGykcJajS9NymlLhIZgKmh0edNE1AYQ4TuDQC_McxXq2Aq-joyIesWDaBtgZxE-0nNerfPDc6dTm8MzrkSvHM7dhouKWYD-LVfuJuYYo9uvPHGilKFPJtt4'
  },
  {
    id: '03',
    date: 'Jan 2023',
    title: 'Advanced Interface Spec',
    description: 'Certification in high-frequency data visualization and dashboard architectural principles.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1Yb2p0y-DcnY4M87L_5lzcl0IzDCo_8MUooP5CypZh98Avh_mnpeo87PFGcU25NRyr3sQFFi9vNV8sh5IhrLJyDu_dSfQkQC6Cl6n9x4cBvlImROIqQiO_eEwpG8fuXGQCnLSOUxBwn_tq9l0RMSPkKmRmgB_RlB7ybwb5csMnj72NG7fPSGKTVIoTm-x3QHHbutOiHX9SRNN9nHL4LS985KyMKaZPJckxEU7KL16J8HliOkuL_CLP4lOyO7NcfdJdOpk-sJq4zs'
  }
];

export default function Study() {
  return (
    <main className="pt-24 min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative px-8 md:px-12 py-20 border-b-2 border-white bg-track-green">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-4 block opacity-60">PHASE _ 03</span>
            <h1 className="text-7xl md:text-[120px] font-black text-white italic uppercase leading-[0.85] tracking-tighter">
              03 STUDY
            </h1>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl pb-4"
          >
            <p className="text-lg md:text-xl text-white opacity-90 leading-relaxed uppercase font-bold italic">
              The pursuit of excellence is a continuous track. This space documents the rigorous research, academic inquiries, and professional certifications that fuel a multi-disciplinary approach to design and technology. 
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kinetic Marquee */}
      <div className="bg-track-red border-b-2 border-white py-4 overflow-hidden shrink-0">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          <div className="text-4xl md:text-6xl font-black text-white uppercase italic px-4 flex gap-12">
            <span>Research & Exploration • Constant Evolution • Deep Focus • Research & Exploration • Constant Evolution • Deep Focus • </span>
            <span>Research & Exploration • Constant Evolution • Deep Focus • Research & Exploration • Constant Evolution • Deep Focus • </span>
          </div>
        </motion.div>
      </div>

      {/* Content List (Track Lanes) */}
      <section className="px-8 md:px-12 py-20 bg-track-green">
        <div className="max-w-6xl mx-auto flex flex-col">
          {STUDY_LANES.map((lane, index) => (
            <motion.div 
              key={lane.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border-t-2 last:border-b-2 border-white py-12 flex flex-col md:grid md:grid-cols-12 gap-8 relative hover:bg-track-red/20 transition-colors duration-200 px-6 cursor-default"
            >
              <div className="col-span-1">
                <span className="text-xs font-bold text-white uppercase">/ {lane.id}</span>
              </div>
              <div className="col-span-2">
                <span className="text-xs font-bold text-white/50 uppercase tracking-widest">{lane.date}</span>
              </div>
              <div className="col-span-5">
                <h3 className="text-3xl md:text-4xl font-black text-white uppercase group-hover:italic transition-all leading-none">
                  {lane.title}
                </h3>
                <p className="text-lg text-white/70 mt-4 leading-snug font-medium uppercase">
                  {lane.description}
                </p>
              </div>
              <div className="col-span-4 flex justify-end items-center">
                <div className="w-full h-48 bg-track-green overflow-hidden border-2 border-white">
                  <img 
                    alt={lane.title} 
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500" 
                    src={lane.image}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-8 md:px-12 py-32 flex flex-col items-center justify-center bg-track-red border-b-2 border-white text-white">
        <motion.h2 
          whileInView={{ scale: [0.95, 1], opacity: [0, 1] }}
          className="text-6xl md:text-8xl font-black uppercase italic text-center mb-12 leading-none"
        >
          COLLABORATE<br />ON RESEARCH
        </motion.h2>
        <button className="bg-white text-track-red border-4 border-white px-12 py-6 font-black uppercase tracking-widest hover:bg-transparent hover:text-white transition-all duration-200 text-2xl italic">
          DOWNLOAD CV.PDF
        </button>
      </section>
    </main>
  );
}
