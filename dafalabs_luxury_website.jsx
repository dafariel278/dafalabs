import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, Send, Twitter } from "lucide-react";

export default function DafaLabsWebsite() {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden font-light">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/mnt/data/background.jpg')" }}
      />

      {/* Dark Premium Overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Gradient Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black opacity-90" />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center min-h-screen px-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text text-transparent drop-shadow-2xl"
          >
            DAFALABS
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "120px" }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-[2px] bg-white/40 my-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="max-w-3xl text-zinc-200 text-lg md:text-xl leading-relaxed"
          >
            A Luxury Creative Digital Studio Specializing in High-End Visual
            Identity for Web3, Crypto & Airdrop Projects.
            <br />
            We Craft Authority. We Design Perception. We Elevate Brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 flex flex-col md:flex-row gap-6"
          >
            <Button
              className="rounded-2xl px-10 py-6 text-lg bg-white text-black hover:bg-zinc-200 transition shadow-2xl"
              onClick={() => window.open("https://t.me/DaafarieL", "_blank")}
            >
              <Send className="mr-2" /> Contact via Telegram
            </Button>

            <Button
              variant="outline"
              className="rounded-2xl px-10 py-6 text-lg border-white/40 text-white hover:bg-white hover:text-black transition shadow-xl"
              onClick={() => window.open("https://x.com/0xDafariel", "_blank")}
            >
              <Twitter className="mr-2" /> DM on X
            </Button>
          </motion.div>
        </section>

        {/* Services Section */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-semibold text-center mb-20 text-white"
          >
            Our Expertise
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 hover:bg-white/10 transition duration-500 shadow-2xl">
                  <Sparkles className="mb-6 text-white/60 group-hover:text-white transition" />
                  <h3 className="text-2xl font-semibold mb-4 text-white">
                    {service.title}
                  </h3>
                  <p className="text-zinc-300 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Closing Section */}
        <section className="py-32 text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-semibold"
          >
            Designed for Leaders. Built for Impact.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-6 text-zinc-300 max-w-2xl mx-auto"
          >
            In a saturated digital market, premium branding is not optional —
            it is strategic positioning. DAFALABS delivers elite design systems
            for founders who refuse to look ordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-10"
          >
            <Button
              className="rounded-2xl px-12 py-6 text-lg bg-white text-black hover:bg-zinc-200 transition shadow-2xl"
              onClick={() => window.open("https://t.me/DaafarieL", "_blank")}
            >
              Start Your Project
            </Button>
          </motion.div>
        </section>

        <footer className="py-10 text-center text-white/40 text-sm border-t border-white/10">
          © {new Date().getFullYear()} DAFALABS — Luxury Creative Studio for Web3 & Crypto Projects
        </footer>
      </div>
    </div>
  );
}

const services = [
  {
    title: "Professional Logo Architecture",
    desc:
      "Exclusive, high-end logo systems crafted to build authority, recognition, and long-term brand equity in the Web3 ecosystem.",
  },
  {
    title: "Cinematic Promotional Videos",
    desc:
      "Investor-grade presentation videos, teaser campaigns, and premium motion graphics engineered to elevate perceived value.",
  },
  {
    title: "Strategic Meme Engineering",
    desc:
      "Data-driven, culturally aligned meme content designed to accelerate organic growth and maximize airdrop traction.",
  },
  {
    title: "Elite Graphic Design Systems",
    desc:
      "Comprehensive visual ecosystems including social assets, banners, launch kits, and brand guidelines with refined aesthetic direction.",
  },
  {
    title: "Airdrop Campaign Visual Suite",
    desc:
      "Premium participation cards, gamified engagement visuals, and conversion-focused campaign materials.",
  },
];
