import { motion } from "framer-motion"

export default function About() {
  return (
    <section className="py-26 md:py-32 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-semibold leading-tight">
            We are a creative studio building digital products
          </h2>

          <p className="mt-6 text-white/60 text-sm">
            We combine design, engineering and motion.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            <div><p className="text-2xl">5+</p><p className="text-xs text-white/50">Years</p></div>
            <div><p className="text-2xl">120+</p><p className="text-xs text-white/50">Projects</p></div>
            <div><p className="text-2xl">40+</p><p className="text-xs text-white/50">Clients</p></div>
          </div>
        </motion.div>

        <div className="h-[420px] rounded-2xl overflow-hidden border border-white/10">
          <img
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200"
          />
        </div>

      </div>
    </section>
  )
}