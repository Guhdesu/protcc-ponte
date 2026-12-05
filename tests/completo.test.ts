import { beforeEach, describe, expect, it } from "vitest";
import type { Database } from "@/infra/db";
import { criarUsuarios, montarDuplaComOrientador, novoBanco } from "./helpers";
import { submeterEtapa, validarArquivo } from "@/services/submissao";
import { alterarSenha, autenticar, cadastrarUsuario } from "@/services/usuarios";
import { consultarAuditoria, dashboardCoordenacao } from "@/services/consultas";
import { reiniciarDemonstracao } from "@/infra/demo";
import { semearDemo } from "@/infra/seed";
import { ErroDeDominio } from "@/domain/erros";

let db: Database;
let u: Awaited<ReturnType<typeof criarUsuarios>>;
let dupla: Awaited<ReturnType<typeof montarDuplaComOrientador>>;

const codigo = async (p: Promise<unknown>) => {
  try {
    await p;
  } catch (e) {
    if (e instanceof ErroDeDominio) return e.codigo;
    throw e;
  }
  return "OK";
};

beforeEach(async () => {
  db = await novoBanco();
  u = await criarUsuarios();
  dupla = await montarDuplaComOrientador(db, u);
});

describe("Entregas: tipos de arquivo aceitos (segurança do UC05)", () => {
  it("aceita documentos e pacotes comuns e normaliza o nome", () => {
    expect(validarArquivo("TCC final.PDF")).toBe("TCC final.PDF");
    expect(validarArquivo("C:\\Users\\ana\\cap1.docx")).toBe("cap1.docx");
    expect(validarArquivo("../../codigo.zip")).toBe("codigo.zip");
  });

  it("recusa executáveis, scripts, páginas web e arquivos sem extensão", async () => {
    for (const nome of ["instalar.exe", "script.js", "pagina.html", "imagem.svg", "run.sh", "semextensao", ".htaccess"])
      expect(() => validarArquivo(nome), nome).toThrowError(ErroDeDominio);
    const c = await codigo(
      submeterEtapa({ tccId: dupla.tccId, etapaId: dupla.etapa(1), autorId: u.ana.id, arquivo: { nome: "virus.exe", tipo: "application/octet-stream", dados: new Uint8Array([1, 2, 3]) } }),
    );
    expect(c).toBe("ARQUIVO_INVALIDO");
  });

  it("uma submissão recusada não cria entrega nem muda a situação", async () => {
    await codigo(submeterEtapa({ tccId: dupla.tccId, etapaId: dupla.etapa(1), autorId: u.ana.id, arquivo: { nome: "x.bat", tipo: "text/plain", dados: new Uint8Array([1]) } }));
    const n = (await db.query<{ n: number }>(`SELECT count(*)::int AS n FROM entrega`)).rows[0].n;
    expect(n).toBe(0);
  });
});

describe("Minha conta: alterar senha (RNF01, RNF05)", () => {
  it("troca a senha, passa a autenticar com a nova e registra na auditoria", async () => {
    await alterarSenha(u.ana, "123456", "novaSenha9", "novaSenha9");
    expect(await autenticar(u.ana.email, "123456")).toBeNull();
    expect((await autenticar(u.ana.email, "novaSenha9"))?.id).toBe(u.ana.id);
    const { itens } = await consultarAuditoria({ acao: "ALTERACAO_SENHA" });
    expect(itens).toHaveLength(1);
    expect(itens[0].usuario_nome).toBe(u.ana.nome);
    expect(itens[0].detalhes ?? "").not.toMatch(/novaSenha9|123456/);
  });

  it("exige a senha atual e valida a nova", async () => {
    expect(await codigo(alterarSenha(u.ana, "errada", "novaSenha9", "novaSenha9"))).toBe("SENHA_INCORRETA");
    expect(await codigo(alterarSenha(u.ana, "123456", "123", "123"))).toBe("DADOS_INVALIDOS");
    expect(await codigo(alterarSenha(u.ana, "123456", "novaSenha9", "outraCoisa"))).toBe("DADOS_INVALIDOS");
    expect(await codigo(alterarSenha(u.ana, "123456", "123456", "123456"))).toBe("DADOS_INVALIDOS");
    expect((await autenticar(u.ana.email, "123456"))?.id).toBe(u.ana.id);
  });

  it("contas de demonstração mantêm a senha padrão", async () => {
    const demo = await cadastrarUsuario({ nome: "Conta Demo", email: "x@protcc.demo", senha: "protcc123", perfil: "ALUNO" });
    expect(await codigo(alterarSenha(demo, "protcc123", "outraSenha1", "outraSenha1"))).toBe("DADOS_INVALIDOS");
    expect((await autenticar(demo.email, "protcc123"))?.id).toBe(demo.id);
  });
});

describe("Auditoria: filtros e paginação (RNF05)", () => {
  beforeEach(async () => {
    await submeterEtapa({ tccId: dupla.tccId, etapaId: dupla.etapa(1), autorId: u.ana.id, linkExterno: "https://exemplo.com/v1" });
  });

  it("filtra por tipo de ação", async () => {
    const { itens } = await consultarAuditoria({ acao: "SUBMISSAO" });
    expect(itens.length).toBeGreaterThan(0);
    expect(itens.every((l: any) => l.acao === "SUBMISSAO")).toBe(true);
  });

  it("busca por pessoa ou título do TCC, sem diferenciar maiúsculas", async () => {
    const porPessoa = await consultarAuditoria({ busca: "ana souza" });
    expect(porPessoa.itens.length).toBeGreaterThan(0);
    expect(porPessoa.itens.every((l: any) => /ana souza/i.test(l.usuario_nome) || /ana souza/i.test(l.detalhes ?? "") || /ana souza/i.test(l.tcc_titulo ?? ""))).toBe(true);
    const porTcc = await consultarAuditoria({ busca: "SISTEMA DE TESTE" });
    expect(porTcc.itens.length).toBeGreaterThan(0);
    expect((await consultarAuditoria({ busca: "nada-parecido-com-isso" })).itens).toHaveLength(0);
  });

  it("trata % e _ da busca como texto, não como curinga", async () => {
    expect((await consultarAuditoria({ busca: "%" })).itens).toHaveLength(0);
  });

  it("indica quando há mais registros que o limite", async () => {
    const todos = (await consultarAuditoria({ limite: 1000 })).itens.length;
    const pag = await consultarAuditoria({ limite: 2 });
    expect(pag.itens).toHaveLength(2);
    expect(pag.temMais).toBe(todos > 2);
  });
});

describe("Coordenação: busca de TCC (UC10)", () => {
  it("encontra por título, aluno ou orientador, ignorando acentos e caixa", async () => {
    expect((await dashboardCoordenacao("todos", "sistema de TESTE")).linhas).toHaveLength(1);
    expect((await dashboardCoordenacao("todos", "ana")).linhas).toHaveLength(1);
    expect((await dashboardCoordenacao("todos", "rafael prof")).linhas).toHaveLength(1);
    expect((await dashboardCoordenacao("todos", "inexistente")).linhas).toHaveLength(0);
  });

  it("a busca respeita os filtros e não altera os indicadores gerais", async () => {
    const d = await dashboardCoordenacao("sem-orientador", "ana");
    expect(d.linhas).toHaveLength(0);
    expect(d.kpis.tccs).toBe(1);
  });
});

describe("Modo demonstração: restaurar dados", () => {
  it("apaga o que foi criado, recria as 12 contas e mantém a imutabilidade (RNF06)", async () => {
    await reiniciarDemonstracao();
    const contas = (await db.query<{ n: number }>(`SELECT count(*)::int AS n FROM usuario`)).rows[0].n;
    expect(contas).toBe(12);
    const antigo = (await db.query(`SELECT 1 FROM usuario WHERE email = $1`, [u.ana.email])).rows;
    expect(antigo).toHaveLength(0);
    expect((await dashboardCoordenacao()).kpis.tccs).toBe(5);
    await expect(db.query(`UPDATE entrega SET comentario = 'x'`)).rejects.toThrow(/imutável/i);
    await expect(db.query(`DELETE FROM log_auditoria`)).rejects.toThrow(/imutável/i);
  });

  it("as datas voltam a ser relativas a hoje (alertas coerentes depois de dias parado)", async () => {
    await reiniciarDemonstracao();
    const d = await dashboardCoordenacao("alertas");
    expect(d.linhas.length).toBeGreaterThanOrEqual(2);
    const maisRecente = (await db.query<{ m: Date }>(`SELECT max(criado_em) AS m FROM log_auditoria`)).rows[0].m;
    expect(Date.now() - new Date(maisRecente).getTime()).toBeLessThan(5 * 86_400_000);
  });

  it("não roda com o modo demonstração desligado", async () => {
    process.env.DEMO_SEED = "false";
    try {
      await expect(reiniciarDemonstracao()).rejects.toThrow(/desligado/);
    } finally {
      delete process.env.DEMO_SEED;
    }
  });

  it("semearDemo continua funcionando em banco novo", async () => {
    const outro = await novoBanco();
    await semearDemo(outro);
    expect((await outro.query<{ n: number }>(`SELECT count(*)::int AS n FROM usuario`)).rows[0].n).toBe(12);
  });
});
