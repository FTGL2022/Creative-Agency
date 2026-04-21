export default function Button({
  children,
  variant = "primary",
}: {
  children: React.ReactNode
  variant?: "primary" | "secondary"
}) {
  const base =
    "px-5 py-2.5 rounded-full text-sm transition"

  const styles = {
    primary: "bg-white text-black hover:opacity-80",
    secondary: "border border-white/20 text-white hover:bg-white/10",
  }

  return <button className={`${base} ${styles[variant]}`}>{children}</button>
}