"use client";

import { motion } from "framer-motion";
import { Code2, BrainCircuit, Rocket } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 w-full relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6 text-lg text-gray-400 leading-relaxed"
          >
            <p>
              I am a Computer Science Engineering student passionate about full-stack
              development, artificial intelligence, and financial technology. I enjoy
              building modern applications that combine intelligent systems with
              scalable web platforms.
            </p>
            <p>
              I build intelligent web applications, AI-powered platforms, and
              scalable full-stack solutions that solve real-world problems. My goal
              is to create technology that makes a meaningful impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {[
              {
                icon: Code2,
                title: "Full Stack",
                desc: "React, Next.js, Node, Express",
              },
              {
                icon: BrainCircuit,
                title: "AI Integration",
                desc: "OpenCV, ML, Data Analytics",
              },
              {
                icon: Rocket,
                title: "Performance",
                desc: "Scalable, secure & fast apps",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
