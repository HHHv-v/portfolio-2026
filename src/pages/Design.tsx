/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const DESIGN_PROJECTS = [
  {
    lane: '01',
    title: 'OAK & TRACK SYSTEMS',
    category: 'BRAND IDENTITY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKyPaD_CpFnqxTMNtcWcF_5VPKc0Kx8RwJCXaRZQLiV7B7u9q5UNeDOEtQlMfuSTVWWHYLfZns2T3lLeJbrBtMqj93y9Hze2XuHRMl-8FAz-iawNisJG9c70em6RCMqmtg3ZRi4zU10IVL0W8xJB9YlYYlsAbXO9nh2wJ1iBKqT0WtV-k9NDdTm9ZQFraaFVHzxo-eRn5A0HIWqBB087Mi4OFxPg7Hii0cCDs8_UAUo8Q__XtZsrMC9MP7KrW5S_yK-hqy5JP9dxg',
    className: 'transform hover:-rotate-1'
  },
  {
    lane: '02',
    title: 'STADIUM GO INTERFACE',
    category: 'UI/UX DESIGN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3aoRcT-E7aTBbZsw7KgHJ7fIF-emixoHH6p0n87d1RSw4muL_AKDzY6wNEdMjpX2h1UzK_4HXqRtCFd52gJFLp7J5aPaLbwGFXJIl3_G_QgpCH_HYV20WO-V5W05JkAnWHE7vM8OMz5FUJvyH9ceOJBhegckdumwrgbCwDbFvYJB_Rn-cNpSeawyqkjz3A53YwRfg37Fw25wojVywlrNauj-JLI3-onnOzyy61wd9gXyb8vQTZ9l25Jwa0QZVYC3NHQLHGnfq14Y',
    className: 'transform md:translate-y-24 hover:rotate-1'
  },
  {
    lane: '03',
    title: 'ARCHIVE.STUDIO',
    category: 'WEB DESIGN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeEJy9-nv3T_qBsp0ahg2YdcEjkDH8Ypjw__sm36vqMmKJuWX1FKpmPA6eHxlFK2wVWizL7zS78SOQ4dM9H2a82cOM76H3qAsNA4GdAHps20YjQvI0xfN8WAsOgePRsnZc1cH7wALk6BZ57lbGQKrvK6LR5_wDiyBKWXQrNzCfpaJIJpgMgWw5lTKj3oqKY5ALlnpb0Fj2C6ZH24rzq7F0aKvfnRmlQZ7Drgi1q1Hv-RXkLZ43xTtTV_bSSqgdRdMSyAMuql4wnzU',
    className: 'transform hover:-rotate-1'
  },
  {
    lane: '04',
    title: 'KINETIC POSTER SERIES',
    category: 'VISUAL DESIGN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFm-6bY1el2ppFfRryJwQvVkwogfKs4EEAxMfyBYEyR9A6CadrXC1LsCTXx-RzXOcWvdzDes-wYUulKIo1NpE2O_XGW_A_ecbshLcXgIobeUUifrrUStMXh39xpO34ck3K1vPVgjdJ_5Cc4WhVtQvaKnEIiRsr9rNY5ug2gJ_PdRglpq9RaspFqhhhOvnqNbrU6ZAnsHanTJDHp5HBibqj-AmG6FwPm1CJmsIr3aen1-_MA2Ci7Q9ABQIF9JZ8XX5D9Fx00OHa9tU',
    className: 'transform md:translate-y-24 hover:rotate-1'
  }
];

interface DesignProps {
  onNavigate: (page: string) => void;
}

export default function Design({ onNavigate }: DesignProps) {
  return (
    <main className="relative min-h-screen pt-24 overflow-x-hidden">
      {/* Track Foundation Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
        <div className="absolute w-[120vw] h-[120vw] border-2 border-white/40 rounded-full" />
        <div className="absolute w-[100vw] h-[100vw] border-2 border-white/40 rounded-full" />
        <div className="absolute w-[80vw] h-[80vw] border-2 border-white/40 rounded-full" />
        <div className="absolute w-[60vw] h-[60vw] border-2 border-white/40 rounded-full" />
      </div>

      {/* Content Section */}
      <section className="relative z-10 px-8 pt-16 flex flex-col items-center">
        {/* Header Block */}
        <div className="w-full max-w-7xl flex flex-col md:flex-row items-baseline justify-between border-b-4 border-white pb-4 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-track-white/60 mb-2 block">STADIUM SECTOR / 02</span>
            <h1 className="text-7xl md:text-[120px] uppercase italic font-black leading-none text-white">02 DESIGN</h1>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="mt-8 md:mt-0 text-right"
          >
            <p className="text-xl md:text-2xl text-white font-black italic uppercase leading-tight">
              VISUAL DESIGN /<br />BRANDING SYSTEMS / UI/UX
            </p>
          </motion.div>
        </div>

        {/* Marquee */}
        <div className="w-screen bg-track-red py-4 border-y-2 border-white mb-24 overflow-hidden">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="flex whitespace-nowrap text-4xl md:text-6xl font-black uppercase italic text-white"
          >
            <span className="mx-12">AESTHETIC PRECISION • ATHLETIC RIGOR • DESIGN DISCIPLINE • AESTHETIC PRECISION • ATHLETIC RIGOR • DESIGN DISCIPLINE •</span>
            <span className="mx-12">AESTHETIC PRECISION • ATHLETIC RIGOR • DESIGN DISCIPLINE • AESTHETIC PRECISION • ATHLETIC RIGOR • DESIGN DISCIPLINE •</span>
          </motion.div>
        </div>

        {/* Project Grid */}
        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12 mb-48">
          {DESIGN_PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border-4 border-white bg-track-green group relative overflow-hidden transition-all duration-300 cursor-pointer ${project.className}`}
            >
              <div className="absolute top-0 left-0 z-20 bg-white text-track-green px-6 py-2 font-black italic text-lg uppercase">
                LANE {project.lane}
              </div>
              <div className="aspect-video w-full overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 border-t-4 border-white flex justify-between items-center group-hover:bg-track-red transition-colors duration-300">
                <div>
                  <span className="text-xs font-bold text-track-white/60 group-hover:text-white uppercase mb-1 block">{project.category}</span>
                  <h3 className="text-2xl text-white uppercase italic font-black">{project.title}</h3>
                </div>
                <ArrowRight className="w-8 h-8 text-white group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call To Action */}
        <div className="w-full max-w-7xl border-l-8 border-white pl-12 py-16 mb-32">
          <span className="text-xs font-bold uppercase tracking-widest text-track-white/60 mb-6 block">START A PROJECT</span>
          <h2 className="text-6xl md:text-8xl text-white uppercase italic mb-10 max-w-2xl font-black leading-none">READY TO RUN?</h2>
          <button className="bg-track-red border-4 border-white px-16 py-8 font-black text-2xl uppercase text-white hover:bg-white hover:text-track-green transition-all duration-200">
            GET IN TOUCH
          </button>
        </div>
      </section>
    </main>
  );
}
