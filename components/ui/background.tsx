export function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Основной фон */}
      <div className="absolute inset-0 bg-[#090B10]" />

      {/* Сетка */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Голубое свечение */}
      <div className="absolute left-1/2 top-32 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[150px]" />

      {/* Фиолетовый акцент */}
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-[120px]" />
    </div>
  );
}