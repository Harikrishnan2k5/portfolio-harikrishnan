"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Linkedin, Github, Send, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 w-full bg-black/50 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get in Touch</h2>
          <div className="w-20 h-1 bg-blue-500 rounded-full mb-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              Let's work together
            </h3>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Whether you have a project in mind, want to discuss an opportunity, or
              just want to say hi, my inbox is always open.
            </p>

            <div className="flex flex-col gap-6 mt-4">
              <a href="mailto:harikrishnan12216942@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-blue-500/20 transition-all group-hover:text-blue-400 border border-white/5 group-hover:border-blue-500/30">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-lg">harikrishnan12216942@gmail.com</span>
              </a>

              <a href="tel:+916369314118" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-all group-hover:text-blue-400">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-lg">+91 636931 4118</span>
              </a>

              <div className="flex items-center gap-4 text-gray-300 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-all group-hover:text-blue-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-lg">India</span>
              </div>

              <a href="https://www.linkedin.com/in/harikrishnan0/" target="_blank" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-all group-hover:text-blue-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="text-lg">LinkedIn Profile</span>
              </a>

              <a href="https://github.com/Harikrishnan2k5" target="_blank" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-all group-hover:text-blue-400">
                  <Github className="w-5 h-5" />
                </div>
                <span className="text-lg">GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form className="flex flex-col gap-6 glass p-8 rounded-3xl border border-white/10" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400" htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="John Doe"
                  className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all focus:border-transparent placeholder:text-gray-600"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="john@example.com"
                  className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all focus:border-transparent placeholder:text-gray-600"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400" htmlFor="msg">Message</label>
                <textarea
                  id="msg"
                  rows={5}
                  placeholder="How can I help you?"
                  className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none focus:border-transparent placeholder:text-gray-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-white text-black font-semibold rounded-xl px-4 py-4 flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
