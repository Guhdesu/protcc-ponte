/**
 * Identidade visual do ProTCC.
 * Emblema ORIGINAL (não é o brasão oficial da UNIFAP): três degraus de progresso
 * encimados por um losango dourado — referência ao acompanhamento de etapas do TCC.
 * A logo oficial da UNIFAP fica em /public/marca e é usada por <LogoUnifap/>.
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

/**
 * Logo oficial da UNIFAP (brasão + sigla), arquivos em /public/marca.
 * "claro" = versão colorida para fundo claro; "escuro" = sigla em branco para fundo escuro.
 */
export function LogoUnifap({ tom = "claro", altura = 40 }: { tom?: "escuro" | "claro"; altura?: number }) {
  const src = tom === "escuro" ? "/marca/unifap-horizontal-branco.png" : "/marca/unifap-horizontal.png";
  const proporcao = tom === "escuro" ? 319 / 120 : 531 / 200;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="UNIFAP — Universidade Federal do Amapá" width={Math.round(altura * proporcao)} height={altura} style={{ height: altura, width: "auto" }} />;
}

/** Assinatura institucional: logo da UNIFAP + curso. */
export function AssinaturaUnifap({ tom = "escuro" }: { tom?: "escuro" | "claro" }) {
  const fraco = tom === "escuro" ? "text-gelo/70" : "text-aco";
  return (
    <span className="flex items-center gap-3">
      <LogoUnifap tom={tom} altura={36} />
      <span className={tom === "escuro" ? "h-7 w-px bg-white/20" : "h-7 w-px bg-gelo"} aria-hidden />
      <span className={`text-[11px] uppercase leading-tight tracking-[0.14em] ${fraco}`}>
        Ciência da
        <br />
        Computação
      </span>
    </span>
  );
}
