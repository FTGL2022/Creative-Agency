import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center relative overflow-hidden">

      <div className="absolute w-[500px] h-[500px] bg-purple-500 blur-[160px] opacity-30 rounded-full top-[-200px] left-[-200px]" />
      <div className="absolute w-[500px] h-[500px] bg-blue-500 blur-[160px] opacity-20 rounded-full bottom-[-200px] right-[-200px]" />

      <div className="text-center max-w-3xl px-6">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-6xl md:text-7xl font-semibold leading-[1.05] tracking-tight"
        >
          We design digital experiences that matter
        </motion.h1>

        <p className="mt-6 text-white/60 text-base md:text-lg max-w-xl mx-auto">
          A creative studio focused on branding, UI/UX and motion design.
        </p>

        <div className="mt-10 flex gap-4 justify-center">
          <button className="bg-white text-black px-5 py-2.5 rounded-full hover:opacity-80 transition">
            View Work
          </button>
          <button className="border border-white/20 px-5 py-2.5 rounded-full hover:bg-white/10 transition">
            Contact
          </button>
        </div>

      </div>
    </section>
  )
}