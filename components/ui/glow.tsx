export function Glow() {
  return (
    <>
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[180px]" />

      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[140px]" />
    </>
  );
}