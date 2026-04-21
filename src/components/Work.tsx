import { motion } from "framer-motion"

export default function Work() {
  const projects = [
    {
      title: "Nova Bank App",
      category: "UI/UX Design",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
    },
    {
      title: "Zenith Branding",
      category: "Brand Identity",
      image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=1200",
    },
    {
      title: "Pulse Dashboard",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
    },
    {
      title: "Orbit Studio",
      category: "Creative Website",
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1200",
    },
  ]

  return (
    <section className="py-26 md:py-32 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="mb-16 text-center">
          <h2 className="text-4xl font-semibold">Selected Work</h2>
          <p className="mt-4 text-white/60">
            A selection of projects focused on design and experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="relative h-[360px] rounded-2xl overflow-hidden border border-white/10 group"
            >
              <img
                src={project.image}
                className="absolute w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition" />

              <div className="absolute bottom-6 left-6">
                <p className="text-white/60 text-sm">{project.category}</p>
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}