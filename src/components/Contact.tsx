export default function Contact() {
  return (
    <section className="py-26 md:py-32 border-t border-white/10">
      <div className="max-w-[900px] mx-auto px-6 text-center">

        <h2 className="text-4xl font-semibold">
          Let’s build something great
        </h2>

        <p className="mt-6 text-white/60">
          Have an idea? Let’s talk.
        </p>

        <div className="mt-10 flex gap-4 justify-center">
          <button className="bg-white text-black px-5 py-2.5 rounded-full">
            Start a project
          </button>
          <button className="border border-white/20 px-5 py-2.5 rounded-full">
            Contact
          </button>
        </div>

      </div>
    </section>
  )
}