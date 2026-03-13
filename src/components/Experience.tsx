"use client";

import { motion } from "framer-motion";
import { Briefcase, Rocket, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Web Developer Intern",
    company: "OMP Space Rocket & Exploration Pvt Ltd",
    date: "March 9, 2026 – Present",
    location: "Remote",
    icon: Rocket,
    gradient: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20",
    points: [
      "Developing and maintaining modern web applications using React, Node.js, and Express.",
      "Designing scalable backend APIs and improving system architecture.",
      "Working on responsive UI components and enhancing user experience.",
      "Implementing secure authentication and efficient data management systems.",
      "Collaborating with development teams to build production-ready web solutions.",
    ],
  },
  {
    role: "Full Stack Web Developer Intern",
    company: "Navodita Infotech",
    date: "Dec 2025 – Jan 2026",
    location: "Hybrid/Office",
    icon: Briefcase,
    gradient: "from-indigo-500 to-purple-500",
    shadow: "shadow-indigo-500/20",
    points: [
      "Contributed to the development of the organization’s Document Manager web application.",
      "Architected and implemented backend services using Node.js and Express.js with role-based access control for Admin, Employer, and Job Seeker.",
      "Developed modules for job posting, candidate applications, and profile management.",
      "Designed and optimized the MySQL database schema and implemented complete CRUD workflows with validation and exception handling.",
      "Utilized Git and GitHub for version control, collaboration, and deployment readiness.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 w-full bg-transparent relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
            Experience / Internship
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-6 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
          <p className="text-gray-400 max-w-2xl text-lg">
            My professional journey and industry experience in software development.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-indigo-500 to-transparent opacity-20 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`relative flex flex-col md:flex-row items-center justify-between ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot (Desktop) */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center z-20">
                  <div className={`w-4 h-4 rounded-full bg-black border-2 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]`} />
                </div>

                {/* Card */}
                <div className={`w-full md:w-[45%] group`}>
                  <div className="glass bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 hover:border-blue-500/30 transition-all duration-500 relative overflow-hidden group-hover:shadow-[0_20px_50px_rgba(59,130,246,0.1)] group-hover:-translate-y-2">
                    {/* Gradient Accent */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${exp.gradient} opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 blur-2xl rounded-full`} />
                    
                    <div className="relative z-10">
                      <div className="flex flex-col gap-4 mb-6">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                          <div className={`p-3 rounded-2xl bg-gradient-to-br ${exp.gradient} bg-opacity-10 flex items-center justify-center text-white shadow-lg ${exp.shadow}`}>
                            <exp.icon size={24} />
                          </div>
                          <div className="flex items-center gap-2 text-xs font-medium text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                            <Calendar size={14} className="text-blue-400" />
                            {exp.date}
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                            {exp.role}
                          </h3>
                          <p className="text-lg font-semibold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            {exp.company}
                          </p>
                          {exp.location && (
                            <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-1">
                              <MapPin size={14} className="text-gray-500" />
                              {exp.location}
                            </div>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {exp.points.map((point, i) => (
                          <li key={i} className="flex items-start gap-3 group/item">
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 group-hover/item:scale-125 transition-transform duration-300 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                            <p className="text-gray-400 text-sm leading-relaxed group-hover/item:text-gray-300 transition-colors duration-300">
                              {point}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for Desktop */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
