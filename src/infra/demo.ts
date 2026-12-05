import { getDb, __definirPronto } from "./db";
import { garantirPronto } from "./pronto";

export const SUFIXO_DEMO = "@protcc.demo";

/** O modo demonstração (dados de exemplo, login de um toque e reinício) pode ser desligado por variáveis de ambiente. */
export const demoAtiva = () => process.env.DEMO_SEED !== "false" && process.env.DEMO_RESET !== "false";
export const ehContaDemo = (email: string) => email.toLowerCase().endsWith(SUFIXO_DEMO);

let emAndamento: Promise<void> | null = null;

/**
 * Apaga todas as tabelas e recria o esquema e os dados de exemplo (com datas relativas a hoje).
 * Só deve ser chamada por uma conta de demonstração (a action confere). Os triggers de imutabilidade
 * (RNF06) continuam valendo: aqui o esquema inteiro é descartado, o que o fluxo normal nunca faz.
 */
export function reiniciarDemonstracao(): Promise<void> {
  if (!demoAtiva()) return Promise.reject(new Error("Modo demonstração desligado."));
  if (emAndamento) return emAndamento;
  emAndamento = (async () => {
    const db = await getDb();
    try {
      await db.exec(`
        DROP TABLE IF EXISTS notificacao, log_auditoria, avaliacao, entrega, etapa,
          convite_orientacao, convite_dupla, tcc_integrante, tcc, usuario CASCADE;
        DROP FUNCTION IF EXISTS bloquear_alteracao() CASCADE;`);
    } finally {
      // recria o esquema e, como não há usuários, semeia os dados de exemplo
      __definirPronto(undefined);
      await garantirPronto();
    }
  })().finally(() => {
    emAndamento = null;
  });
  return emAndamento;
}
