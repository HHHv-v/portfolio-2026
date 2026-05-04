/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Timer } from 'lucide-react';

const PROJECTS = [
  {
    lane: '01',
    title: 'NEURAL DASHBOARD',
    description: 'High-frequency data visualization suite for industrial monitoring systems. Built with low-latency rendering and custom GLSL shaders.',
    tags: ['REACT', 'TYPESCRIPT'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6YZwZxZwb91HPv5wWIFX0hIBFkebwhtlImlXf5lyZLwJ_xqpDQrmNgmutU4nZhJOutTbe8xN0_VDB2taw2URs3JXaKKFOhBhhYlC24yB2P7ctY46cb3uIgj8S0QZm3PtO7znxOc8V_u5URmpt6c31CWLKsJ2IkEjouNiYPiN94Qx8OkXtTL7rUSedL2YzuTdkujBA3bAnhCIIrb2s_gZ9Pw7ad0aL-4AMLNAAEzMIgD8WouezKj90Fzfc4BeR5w4kkDyiKkcvaFU'
  },
  {
    lane: '02',
    title: 'VELOCITY ENGINE',
    description: 'A headless commerce platform engineered for athletic performance brands. Focused on sub-second load times and kinetic motion design.',
    tags: ['NEXT.JS', 'TAILWIND'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEhWTq8jdrPlttDlgNGdSLfyptXBFf6sTkrD3HMr8lSfzXQnCiR6eNVHlG0J8Mb5Tp4a6IW-A4niXYVNquY8qnEcSR1tNW7mij6Vj5FeSgJ8HxjFjaOtq5XYQ9kM1Ws8t0TEmrGZwNg0jQ6Aww2VPoaz-WmW7tm5bA67TNuVVp04RRFHfkAdAva81M3dYrdJlvsJwFqEhLMgPkGOxDqZBe9wcLsPWCbEK5X0Q2qCqn0PpcSndQvxNyLpEbMF2-zc0CtAB5hPAAtYo'
  },
  {
    lane: '03',
    title: 'GRID PROTOCOL',
    description: 'Distributed backend architecture for managing real-time inventory across global athletic logistics networks.',
    tags: ['NODE.JS', 'POSTGRES'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtdlj7KfuEiz0RjxlpOsDsjtDdpg-I5uDavZJl7SIh1c56PliAXo0gtfvAyA9yvf__D0v5pu7iss1q6L3adX527ZmKH71tQKpS-_0ZHoUBlJNCWIon2pQtUZGuDAEt12mqrgDgEwVcmLIAUa5QxViyX0rgjymRXdqZejOwJ5x8ixtoyc1W3L0yqV5Suojt3eFBTpY5_mi_sS9zwgRPvqPbfqbQqiZXl7J7yNgF_ZBN7lMHoYy-Oe4LeqXJYxNa2jXKRsPq006aU48'
  },
  {
    lane: '04',
    title: 'CHRONO SYSTEM',
    description: 'Advanced timing and precision measurement interface for competitive track events. Real-time synchronization with hardware peripherals.',
    tags: ['VUE', 'WEBGL'],
    isRed: true,
    customContent: (
      <div className="text-center">
        <Timer className="w-16 h-16 text-white mb-4 mx-auto" />
        <p className="text-4xl font-black italic">00:45.32</p>
      </div>
    )
  }
];

export default function Coding() {
  return (
    <main className="pt-24 pb-32 bg-track-green">
      {/* Hero Section (Track Lane Style) */}
      <section className="relative w-full h-[400px] flex items-center justify-center bg-track-red border-t-2 border-b-2 border-white overflow-hidden">
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none overflow-hidden select-none">
          <div className="text-[300px] font-black italic tracking-tighter text-white whitespace-nowrap">
            PORTFOLIO.
          </div>
        </div>

        {/* Track Lane Markers */}
        <div className="absolute top-1/4 left-0 w-full h-[2px] bg-white opacity-40"></div>
        <div className="absolute bottom-1/4 left-0 w-full h-[2px] bg-white opacity-40"></div>

        {/* Hero Title */}
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[clamp(80px,15vw,160px)] font-black italic uppercase text-white leading-none tracking-tighter"
          >
            01 CODING
          </motion.h1>
        </div>
      </section>

      {/* Project Grid */}
      <section className="px-8 md:px-12 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white border-2 border-white">
          {PROJECTS.map((project, index) => (
            <motion.article 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${project.isRed ? 'bg-[#891d11]' : 'bg-track-green'} p-10 flex flex-col group relative overflow-hidden`}
            >
              <div className="flex justify-between items-start mb-12">
                <span className="text-xs font-bold border-2 border-white px-3 py-1 uppercase">LANE {project.lane}</span>
                <div className="flex gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className={`${project.isRed ? 'bg-track-green' : 'bg-track-red'} text-[10px] font-black px-2 py-0.5 border border-white`}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h2 className="text-5xl md:text-6xl font-black uppercase italic mb-4 leading-tight">
                  {project.title.split(' ')[0]}<br/>{project.title.split(' ')[1]}
                </h2>
                <p className="text-lg text-white/70 max-w-md font-medium leading-snug">
                  {project.description}
                </p>
              </div>

              <div className={`mt-auto border-2 border-white aspect-video relative group-hover:border-track-red transition-all overflow-hidden ${project.isRed ? 'bg-track-green flex items-center justify-center p-8' : ''}`}>
                {project.image ? (
                  <img 
                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500" 
                    src={project.image} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  project.customContent
                )}
              </div>

              <div className="mt-8 flex justify-end">
                <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-track-red transition-colors group-hover:translate-x-2 transition-transform">
                  VIEW CASE STUDY <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Kinetic Marquee Slogan */}
      <section className="py-24 overflow-hidden border-t-2 border-b-2 border-white my-20">
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="text-8xl md:text-[120px] font-black text-white uppercase italic opacity-20 flex gap-20"
          >
            <span>DISCIPLINE IS THE BRIDGE BETWEEN GOALS AND ACCOMPLISHMENT.</span>
            <span>DISCIPLINE IS THE BRIDGE BETWEEN GOALS AND ACCOMPLISHMENT.</span>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
