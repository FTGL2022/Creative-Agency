export default function Navbar() {
  return (
    <header className="w-full fixed top-0 z-50 bg-black/40 backdrop-blur border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">

        <div className="font-semibold tracking-tight">
          Studio
        </div>

        <nav className="hidden md:flex gap-8 text-sm text-white/70">
          <a className="hover:text-white transition" href="#">Work</a>
          <a className="hover:text-white transition" href="#">Services</a>
          <a className="hover:text-white transition" href="#">About</a>
        </nav>

        <button className="bg-white text-black px-5 py-2.5 rounded-full text-sm hover:opacity-80 transition">
          Contact
        </button>

      </div>
    </header>
  )
}