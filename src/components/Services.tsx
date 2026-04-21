import { motion } from "framer-motion"
import { PenTool, Code, Sparkles, Layout } from "lucide-react"

export default function Services() {
  const services = [
    {
      title: "Branding",
      desc: "Identity systems that make products memorable.",
      icon: PenTool,
      image:
        "https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=1200",
    },
    {
      title: "UI/UX Design",
      desc: "Clean and intuitive interfaces.",
      icon: Layout,
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200",
    },
    {
      title: "Web Development",
      desc: "Modern and scalable web apps.",
      icon: Code,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200",
    },
    {
      title: "Motion Design",
      desc: "Animations that bring interfaces to life.",
      icon: Sparkles,
      image:
        "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1200",
    },
  ]

  return (
    <section className="py-26 md:py-32 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold">What we do</h2>
          <p className="mt-4 text-white/60">
            We design and build digital experiences.
          </p>
        </div>

        {/* grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="relative h-[280px] rounded-2xl overflow-hidden border border-white/10 group"
            >

              {/* image */}
              <img
                src={s.image}
                className="absolute w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition" />

              {/* content */}
              <div className="absolute bottom-6 left-6">

                <div className="flex items-center gap-2 mb-2 text-white/80">
                  <s.icon size={16} />
                  <span className="text-xs uppercase tracking-wide">
                    {s.title}
                  </span>
                </div>

                <h3 className="text-xl font-semibold">
                  {s.title}
                </h3>

                <p className="text-white/60 text-sm mt-1 max-w-xs">
                  {s.desc}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}