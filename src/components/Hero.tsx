"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="w-full min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background gradients & Spacey animated glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0a0a0a] to-[#0a0a0a] z-0" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[150px] pointer-events-none z-0" 
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px] pointer-events-none z-0" 
      />
      
      <div className="container mx-auto px-6 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 relative"
        >
          {/* Medium size photo (increased from w-32 to w-48) with Glare hover effect */}
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-[4px] border-white/10 relative z-10 shadow-[0_0_30px_rgba(59,130,246,0.3)] group cursor-pointer transition-transform hover:scale-105 duration-300">
            {/* Glare effect using tailwind animation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent w-[150%] h-full z-20 opacity-0 group-hover:opacity-100 group-hover:animate-glare pointer-events-none" />
            <Image
              src="/profile.jpg"
              alt="Hari Krishnan"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Subtle glow behind the image */}
          <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-3xl z-0 animate-pulse-glow" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-8 border border-white/10"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-300">Available for new opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Hi, I'm <span className="gradient-text">Hari Krishnan</span>
          <br />
          Full Stack Developer | AI Enthusiast
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10"
        >
          I build intelligent web applications, AI-powered platforms,
          and scalable full-stack solutions that solve real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <a
            href="#projects"
            className="group px-8 py-4 bg-white text-black rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://drive.google.com/file/d/1JUltDLnnc5K0NrD3Zr89C4D2WcFp2NsW/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 glass text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10"
          >
            Download Resume
            <Download className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 glass text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10"
          >
            Contact Me
            <Mail className="w-4 h-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex gap-6"
        >
          {[
            { icon: Github, href: "https://github.com/Harikrishnan2k5" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/harikrishnan0/" },
            { icon: Mail, href: "mailto:harikrishnan12216942@gmail.com" },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full glass hover:bg-white/10 hover:-translate-y-1 transition-all text-gray-300 hover:text-white"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
