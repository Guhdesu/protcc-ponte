/** Diagramas de arquitetura (Eixo 5) desenhados em SVG para acompanhar a explicação ao professor. */

function Caixa({ x, y, w, h, titulo, sub, tom = "verde" }: { x: number; y: number; w: number; h: number; titulo: string; sub?: string; tom?: "verde" | "ouro" | "aco" | "claro" }) {
  const cor = { verde: ["#e8f3ea", "#064214"], ouro: ["#fbf1d6", "#8a6200"], aco: ["#eef1f3", "#3d4a52"], claro: ["#ffffff", "#064214"] }[tom];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={cor[0]} stroke={cor[1]} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize={13} fontWeight={700} fill={cor[1]}>
        {titulo}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontSize={10.5} fill="#3d4a52">
          {sub}
        </text>
      )}
    </g>
  );
}

const Seta = ({ x1, y1, x2, y2, rotulo, tracejada }: { x1: number; y1: number; x2: number; y2: number; rotulo?: string; tracejada?: boolean }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3d4a52" strokeWidth={1.5} strokeDasharray={tracejada ? "5 4" : undefined} markerEnd="url(#ponta)" />
    {rotulo && (
      <text x={(x1 + x2) / 2 + 6} y={(y1 + y2) / 2 - 4} fontSize={10} fill="#3d4a52">
        {rotulo}
      </text>
    )}
  </g>
);

const Defs = () => (
  <defs>
    <marker id="ponta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#3d4a52" />
    </marker>
  </defs>
);

export function DiagramaComponentes() {
  return (
    <div className="overflow-x-auto rounded-xl border border-gelo bg-white p-3">
      <svg viewBox="0 0 760 430" role="img" aria-labelledby="t-comp d-comp" className="mx-auto h-auto min-w-[640px] w-full">
        <title id="t-comp">Diagrama de componentes</title>
        <desc id="d-comp">Camadas de interface, serviços, domínio, infraestrutura e banco, com dependências apontando para o domínio.</desc>
        <Defs />
        <rect x={10} y={10} width={740} height={60} rx={10} fill="none" stroke="#a9b6bd" strokeDasharray="4 4" />
        <text x={22} y={28} fontSize={10.5} fill="#5a6b76" fontWeight={700}>CAMADA DE INTERFACE (Next.js · src/app)</text>
        <Caixa x={30} y={36} w={150} h={28} titulo="Páginas (Server Components)" tom="claro" />
        <Caixa x={200} y={36} w={150} h={28} titulo="Server Actions" tom="claro" />
        <Caixa x={370} y={36} w={170} h={28} titulo="Sessão / controle de acesso" tom="claro" />

        <rect x={10} y={100} width={740} height={72} rx={10} fill="none" stroke="#a9b6bd" strokeDasharray="4 4" />
        <text x={22} y={118} fontSize={10.5} fill="#5a6b76" fontWeight={700}>CAMADA DE SERVIÇOS (src/services) — orquestra, não decide regra</text>
        <Caixa x={30} y={126} w={140} h={36} titulo="ServicoSubmissao" sub="UC05" />
        <Caixa x={180} y={126} w={140} h={36} titulo="ServicoAvaliacao" sub="UC06" />
        <Caixa x={330} y={126} w={140} h={36} titulo="ServicoVinculos" sub="UC02–UC04" />
        <Caixa x={480} y={126} w={130} h={36} titulo="Consultas" sub="UC07–UC10" />
        <Caixa x={620} y={126} w={120} h={36} titulo="Usuários" sub="UC01 · conta" />

        <rect x={10} y={205} width={450} height={100} rx={10} fill="#f5faf6" stroke="#064214" strokeWidth={1.5} />
        <text x={22} y={223} fontSize={10.5} fill="#064214" fontWeight={700}>DOMÍNIO (src/domain) — TypeScript puro, sem framework nem banco</text>
        <Caixa x={30} y={236} w={90} h={52} titulo="TCC" sub="RN01 RN06 RN13" tom="ouro" />
        <Caixa x={130} y={236} w={90} h={52} titulo="Etapa" sub="RN10 RN12" tom="ouro" />
        <Caixa x={230} y={236} w={90} h={52} titulo="Entrega" sub="imutável" tom="ouro" />
        <Caixa x={330} y={236} w={115} h={52} titulo="RepositorioTCC" sub="interface (porta)" tom="aco" />

        <rect x={490} y={205} width={260} height={100} rx={10} fill="none" stroke="#a9b6bd" strokeDasharray="4 4" />
        <text x={502} y={223} fontSize={10.5} fill="#5a6b76" fontWeight={700}>ADAPTADORES (src/infra)</text>
        <Caixa x={505} y={236} w={115} h={52} titulo="Repositório" sub="Postgres (insert-only)" tom="aco" />
        <Caixa x={630} y={236} w={110} h={52} titulo="Notificação" sub="sistema + e-mail simul." tom="aco" />

        <rect x={10} y={340} width={740} height={80} rx={10} fill="none" stroke="#a9b6bd" strokeDasharray="4 4" />
        <text x={22} y={358} fontSize={10.5} fill="#5a6b76" fontWeight={700}>PERSISTÊNCIA</text>
        <Caixa x={30} y={368} w={200} h={40} titulo="PostgreSQL (Neon)" sub="produção" />
        <Caixa x={250} y={368} w={200} h={40} titulo="PGlite (mesmo SQL)" sub="desenvolvimento e testes" tom="aco" />
        <Caixa x={470} y={368} w={270} h={40} titulo="Gatilhos do banco" sub="entrega, avaliação e auditoria imutáveis" tom="ouro" />

        <Seta x1={105} y1={64} x2={105} y2={126} />
        <Seta x1={275} y1={64} x2={250} y2={126} />
        <Seta x1={240} y1={162} x2={200} y2={236} rotulo="usa" />
        <Seta x1={100} y1={162} x2={90} y2={236} />
        <Seta x1={560} y1={288} x2={445} y2={275} tracejada rotulo="implementa" />
        <Seta x1={560} y1={288} x2={330} y2={368} />
        <Seta x1={390} y1={162} x2={680} y2={236} tracejada rotulo="eventos" />
      </svg>
      <p className="mt-2 text-xs text-aco">Regra de dependência: as setas apontam para o domínio. Um teste automatizado (arquitetura.test.ts) falha se o domínio importar infraestrutura, serviços, Next.js, React ou o driver do banco.</p>
    </div>
  );
}

export function DiagramaImplantacao() {
  return (
    <div className="overflow-x-auto rounded-xl border border-gelo bg-white p-3">
      <svg viewBox="0 0 760 260" role="img" aria-labelledby="t-impl d-impl" className="mx-auto h-auto min-w-[640px] w-full">
        <title id="t-impl">Diagrama de implantação</title>
        <desc id="d-impl">Navegador do usuário acessa a aplicação Next.js na Vercel, que se conecta ao PostgreSQL na Neon por conexão TLS.</desc>
        <Defs />
        <rect x={10} y={20} width={170} height={220} rx={10} fill="#eef1f3" stroke="#3d4a52" />
        <text x={22} y={40} fontSize={11} fontWeight={700} fill="#3d4a52">Dispositivo do usuário</text>
        <Caixa x={30} y={70} w={130} h={60} titulo="Navegador" sub="celular, tablet ou PC" tom="claro" />
        <text x={95} y={165} textAnchor="middle" fontSize={10.5} fill="#3d4a52">Aluno · Professor</text>
        <text x={95} y={181} textAnchor="middle" fontSize={10.5} fill="#3d4a52">Coordenação</text>

        <rect x={250} y={20} width={250} height={220} rx={10} fill="#f5faf6" stroke="#064214" strokeWidth={1.5} />
        <text x={262} y={40} fontSize={11} fontWeight={700} fill="#064214">Vercel (plano gratuito)</text>
        <Caixa x={270} y={60} w={210} h={70} titulo="Aplicação Next.js" sub="telas + Server Actions + regras" tom="verde" />
        <Caixa x={270} y={150} w={210} h={70} titulo="Funções serverless" sub="escala a zero · sem servidor fixo" tom="aco" />

        <rect x={570} y={20} width={180} height={220} rx={10} fill="#fbf1d6" stroke="#8a6200" />
        <text x={582} y={40} fontSize={11} fontWeight={700} fill="#8a6200">Neon (plano gratuito)</text>
        <Caixa x={585} y={90} w={150} h={80} titulo="PostgreSQL" sub="tabelas + gatilhos" tom="ouro" />

        <Seta x1={180} y1={100} x2={250} y2={100} rotulo="HTTPS" />
        <Seta x1={500} y1={100} x2={570} y2={130} rotulo="TLS" />
      </svg>
      <p className="mt-2 text-xs text-aco">Implantação contínua: cada alteração publicada no repositório GitHub gera uma nova versão na Vercel. A variável DATABASE_URL é injetada pela integração Vercel–Neon, sem senhas no código.</p>
    </div>
  );
}
