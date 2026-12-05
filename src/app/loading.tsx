export default function Carregando() {
  return (
    <div className="animate-pulse space-y-4" role="status" aria-label="Carregando">
      <div className="h-8 w-64 rounded bg-gelo" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-20 rounded-xl bg-gelo/70" />
        ))}
      </div>
      <div className="h-32 rounded-xl bg-gelo/70" />
      <div className="h-32 rounded-xl bg-gelo/70" />
    </div>
  );
}
