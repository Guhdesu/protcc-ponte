"use client";
import Link from "next/link";

export default function Erro({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-lg py-10 text-center" role="alert">
      <p className="rotulo-mono text-alerta-700">Algo deu errado</p>
      <h1 className="mt-1 text-3xl font-extrabold text-grafite-900">Não foi possível carregar esta página</h1>
      <p className="mt-2 text-sm text-aco">Foi um problema temporário do sistema. Nenhum dado foi perdido. Tente novamente em instantes.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="min-h-11 rounded-lg bg-verde-900 px-5 text-sm font-semibold text-white hover:bg-verde-700">
          Tentar novamente
        </button>
        <Link href="/" className="inline-flex min-h-11 items-center rounded-lg border border-gelo bg-white px-5 text-sm font-semibold text-grafite-700 hover:border-verde-700">
          Ir ao início
        </Link>
      </div>
    </div>
  );
}
