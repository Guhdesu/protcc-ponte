/**
 * Identidade visual do ProTCC.
 * Emblema ORIGINAL (não é o brasão oficial da UNIFAP): três degraus de progresso
 * encimados por um losango dourado — referência ao acompanhamento de etapas do TCC.
 * Para usar o brasão oficial, coloque o arquivo em /public e troque o <Emblema/> por uma <Image/>.
 */

export function Emblema({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="ProTCC" className={className}>
      <rect width="48" height="48" rx="12" fill="#064214" />
      <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.5" />
      <path d="M9 37 L19 27 L24 32 L34 22" fill="none" stroke="#B6D6BC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 31 L19 21 L24 26 L39 11" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="35.5" y="7.5" width="7" height="7" rx="1.2" transform="rotate(45 39 11)" fill="#D9A21B" />
    </svg>
  );
}

/** Lockup: emblema + nome do sistema, com a linha institucional. Para cabeçalho escuro ou claro. */
export function Marca({ tom = "escuro", size = 40 }: { tom?: "escuro" | "claro"; size?: number }) {
  const nome = tom === "escuro" ? "text-white" : "text-grafite-900";
  const sub = tom === "escuro" ? "text-gelo/75" : "text-aco";
  return (
    <span className="flex items-center gap-3">
      <Emblema size={size} />
      <span className="leading-tight">
        <span className={`block font-titulo text-xl font-extrabold tracking-tight ${nome}`}>ProTCC</span>
        <span className={`block text-[11px] font-medium ${sub}`}>Acompanhamento de TCC</span>
      </span>
    </span>
  );
}

/** Assinatura institucional da UNIFAP, em uma linha tipográfica (sem reproduzir o brasão oficial). */
export function AssinaturaUnifap({ tom = "escuro" }: { tom?: "escuro" | "claro" }) {
  const forte = tom === "escuro" ? "text-white" : "text-grafite-900";
  const fraco = tom === "escuro" ? "text-gelo/70" : "text-aco";
  return (
    <span className="flex items-center gap-2.5">
      <span className={`font-titulo text-sm font-extrabold tracking-wide ${forte}`}>UNIFAP</span>
      <span className={tom === "escuro" ? "text-gelo/30" : "text-gelo"} aria-hidden>|</span>
      <span className={`text-[11px] uppercase tracking-[0.14em] ${fraco}`}>Ciência da Computação</span>
    </span>
  );
}
