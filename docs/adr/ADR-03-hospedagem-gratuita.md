# ADR-03 · Hospedagem em camadas gratuitas (Vercel + Neon)

- **Status:** Proposto (adotado na implementação; aguarda confirmação do grupo)
- **Origem:** restrição de custo zero, prazo curto e equipe de estudantes; RNF03 (desempenho) e RNF04 (acesso por celular)

## Contexto
O projeto não tem orçamento e precisa estar acessível por link para o professor. A aplicação é um monólito modular (ADR-02) com banco relacional (ADR-01 depende de gatilhos e transações).

## Alternativas
| Opção | Prós | Contras |
|---|---|---|
| **A. Vercel (aplicação) + Neon (PostgreSQL)** | Gratuito sem cartão; deploy a cada push; Postgres real com transações e gatilhos; a integração injeta `DATABASE_URL` sem expor senha | Partida a frio após inatividade; limite de 4,5 MB por requisição (arquivos até 3,5 MB); sem armazenamento de objetos |
| B. Servidor próprio / VPS | Controle total, sem partida a frio | Custo, manutenção e segurança por conta da equipe |
| C. Banco NoSQL gerenciado | Gratuito e simples | Perde transações multi-tabela e gatilhos que sustentam RNF06 |

## Decisão
Opção A. Arquivos ficam no próprio Postgres (tamanho limitado); o esquema e os dados de exemplo são criados no primeiro acesso, sem etapa manual de migração.

## Consequências
- **Positivas:** custo zero; entrega contínua; o mesmo SQL roda em testes (PGlite) e em produção.
- **Negativas:** a primeira requisição após inatividade é mais lenta; arquivos grandes precisam de link externo; troca de provedor exige apenas mudar `DATABASE_URL` (o domínio e os serviços não conhecem o provedor).
- **Reavaliar** se o curso adotar a ferramenta de verdade (volume de arquivos, SLA, e-mail real).
