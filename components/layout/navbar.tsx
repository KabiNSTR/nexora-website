import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto mt-6 flex h-16 w-[90%] max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 backdrop-blur-xl">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-[0.3em] text-white"
        >
          NEXORA
        </Link>

        {/* Navigation */}
        <nav className="hidden gap-8 text-sm text-white/70 md:flex">
          <a href="#">Серверы</a>
          <a href="#">Новости</a>
          <a href="#">Wiki</a>
          <a href="#">Discord</a>
        </nav>

        {/* Status */}
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm">

          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />

          <span className="text-emerald-300">
            Network Online
          </span>

        </div>

      </div>
    </header>
  );
}