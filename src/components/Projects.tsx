"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "GraviFi",
    desc: "An AI-powered financial intelligence platform that analyzes user spending patterns, tracks financial activities, and generates insights to improve financial decision-making.",
    tech: ["React", "Node.js", "Express", "MySQL", "AI analytics"],
    repo: "https://github.com/Harikrishnan2k5/smartan-fittech-assignment",
    demo: "https://example.com",
  },
  {
    title: "Finversion",
    desc: "An intelligent financial advisory system that helps users manage budgets, analyze expenses, and generate investment insights using AI-driven analytics.",
    tech: ["React", "Python", "Machine Learning", "MongoDB"],
    repo: "https://github.com/Harikrishnan2k5/HariKrishnanM_HighBar_V2",
    demo: "https://example.com",
  },
  {
    title: "PulseForge",
    desc: "PulseForge is a full-stack fitness intelligence platform designed to help users track workouts, monitor health goals, and analyze fitness performance through a personalized dashboard.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    repo: "https://github.com/Harikrishnan2k5/flutter-todo-list",
    demo: "https://example.com",
  },
  {
    title: "Sentilytics",
    desc: "Sentilytics is an AI-powered social media analytics engine that extracts insights from engagement data such as comments, likes, and shares to understand audience sentiment and content trends.",
    tech: ["Python", "Machine Learning", "Data Analysis", "NLP"],
    repo: "https://github.com/Harikrishnan2k5/kasparro-agentic-fb-analyst-hari-krishnan",
  },
  {
    title: "AirPointer",
    desc: "AirPointer is a computer vision system that enables users to control mouse movements and clicks using hand gestures. Uses MediaPipe for landmark detection.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    repo: "https://github.com/Harikrishnan2k5/Virtual-Mouse-Using-Hand-Gesture-Recognition",
  },
  {
    title: "TapNova",
    desc: "TapNova is an interactive gesture-controlled game that allows players to interact using real-time hand movements captured through a webcam.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    repo: "https://github.com/Harikrishnan2k5/tap-game",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 w-full relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work</h2>
          <div className="w-20 h-1 bg-green-500 rounded-full mb-6 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(280px,_auto)]">
          {projects.map((project, idx) => {
            // Bento Grid spanning logic
            const spanClass = 
              idx === 0 ? "lg:col-span-2 md:col-span-2" : 
              idx === 5 ? "lg:col-span-2 md:col-span-2" : 
              "col-span-1";

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group glass rounded-3xl p-8 flex flex-col h-full border border-white/10 hover:border-green-500/50 transition-all hover:-translate-y-2 relative overflow-hidden hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] ${spanClass}`}
              >
                {/* Subtle Glows */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-green-500/10 rounded-full blur-[60px] group-hover:bg-green-500/30 transition-colors" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[50px] group-hover:bg-blue-500/20 transition-colors" />

                <h3 className="text-3xl font-bold mb-3 text-white group-hover:text-green-400 transition-colors z-10 relative">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base mb-6 flex-grow leading-relaxed z-10 relative max-w-2xl">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-8 z-10 relative">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1.5 rounded-full bg-black/50 text-gray-300 border border-white/10 group-hover:border-green-500/30 group-hover:text-green-300 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-auto border-t border-white/10 pt-6 z-10 relative">
                  <a
                    href={project.repo}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group/link"
                  >
                    <div className="p-2 rounded-full glass group-hover/link:bg-white/10 transition-colors">
                      <Github className="w-4 h-4" />
                    </div>
                    Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-sm text-green-400 hover:text-green-300 transition-colors font-medium group/link"
                    >
                      Live Demo 
                      <div className="p-2 rounded-full glass bg-green-500/10 group-hover/link:bg-green-500/20 transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
