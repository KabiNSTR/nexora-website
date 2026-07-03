import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/ui/container";
import { Glow } from "@/components/ui/glow";
import { ServerCard } from "@/components/ui/server-card";

export function Hero() {
  return (
    <>
      <Navbar />

      <section className="relative flex min-h-screen items-center overflow-hidden bg-background">
        <Glow />

        <Container className="relative z-10">
          <div className="grid items-center gap-16 pt-24 lg:grid-cols-2">
            {/* Левая колонка */}
            <div>
              <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-400">
                🚀 Tech Server • Скоро открытие
              </span>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
                Next Generation Modded Network
              </p>

              <h1 className="mt-4 text-6xl font-black leading-none tracking-tight md:text-7xl lg:text-8xl">
                NEXORA
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
                Современный модовый Minecraft-проект нового поколения.
                <br />
                Создан для игроков, которые любят технологии,
                автоматизацию и большие индустриальные сборки.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-2xl bg-primary px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,207,255,.35)]">
                  Скачать лаунчер
                </button>

                <button className="rounded-2xl border border-border bg-card px-8 py-4 font-semibold transition-all duration-300 hover:border-cyan-400 hover:bg-card/80">
                  Discord
                </button>
              </div>
            </div>

            {/* Правая колонка */}
            <div className="flex justify-center lg:justify-end">
              <ServerCard />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}