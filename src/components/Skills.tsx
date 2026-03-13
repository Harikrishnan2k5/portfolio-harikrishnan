"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    items: ["JavaScript", "Python", "Java", "SQL"],
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "Node.js", "Express"],
  },
  {
    category: "Technologies",
    items: ["OpenCV", "MediaPipe", "Machine Learning"],
  },
  {
    category: "Tools",
    items: ["GitHub", "Docker", "MySQL"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 w-full bg-black/50 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Competencies</h2>
          <div className="w-20 h-1 bg-purple-500 rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl">
            A diverse toolkit enabling me to build seamless full-stack applications
            and integrate cutting-edge AI models.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] relative overflow-hidden group"
            >
              {/* Laser flow effect on top border */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5">
                <div className="w-[150%] h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-laser opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <h3 className="text-xl font-semibold mb-6 text-white">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 text-sm font-medium rounded-md bg-white/5 text-gray-300 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
