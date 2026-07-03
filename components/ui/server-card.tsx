export function ServerCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl">

      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">TECH</h3>

        <span className="flex items-center gap-2 text-emerald-400 text-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          ONLINE
        </span>
      </div>

      <div className="mt-8 space-y-5">

        <Info label="Version" value="Forge 1.20.1" />

        <Info label="Players" value="247" />

        <Info label="TPS" value="20.0" />

        <Info label="Mods" value="214" />

      </div>

      <button className="mt-8 w-full rounded-xl bg-cyan-400 py-3 font-semibold text-black transition hover:scale-105">
        Играть
      </button>

    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between border-b border-white/10 pb-3">
      <span className="text-white/50">{label}</span>
      <span>{value}</span>
    </div>
  );
}