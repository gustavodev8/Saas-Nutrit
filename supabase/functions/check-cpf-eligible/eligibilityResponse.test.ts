import { strict as assert } from "node:assert";
import { test } from "node:test";

/**
 * SEC-2(b): o endpoint público `check-cpf-eligible` não pode revelar se um
 * CPF/e-mail já comprou — isso permitia enumerar a base de clientes.
 *
 * O contrato testado aqui é o da RESPOSTA: ela é sempre `{ eligible: true }`,
 * independentemente dos dados enviados. A verificação real de compra
 * duplicada acontece dentro de `create-pix-payment`, onde o cliente já está
 * pagando e não há vazamento para terceiros.
 *
 * O teste é estrutural sobre o arquivo da Edge Function (o módulo usa
 * `Deno.serve` no topo do arquivo e não é importável diretamente em Node),
 * então ele valida o contrato por análise do fonte. Complementa o teste
 * pgTAP em `supabase/tests-candidates/`.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, "index.ts"), "utf8");

test("check-cpf-eligible nunca revela elegibilidade real (anti-oráculo de enumeração)", () => {
  // A resposta pública é fixa em `eligible: true`.
  assert.match(
    source,
    /jsonResponse\(\{\s*eligible:\s*true\s*\},\s*200,\s*corsHeaders\s*\)/,
    "a resposta pública deve ser sempre { eligible: true }",
  );

  // Não pode haver nenhum caminho que devolva `eligible: false`.
  assert.doesNotMatch(
    source,
    /eligible:\s*false/,
    "nenhum caminho pode devolver eligible: false — isso permitiria enumerar a base",
  );
});

test("check-cpf-eligible não consulta payment_logs (não há como vazar PII)", () => {
  assert.doesNotMatch(
    source,
    /rest\/v1\/payment_logs/,
    "a função não pode ler payment_logs — a elegibilidade real é verificada no fluxo de pagamento",
  );
  assert.doesNotMatch(
    source,
    /customer_cpf_hash/,
    "a função não pode filtrar por hash de CPF — isso é o oráculo de enumeração",
  );
});

test("check-cpf-eligible mantém rate limit e delay uniforme (defesa em profundidade)", () => {
  assert.match(source, /enforceRateLimit\(/, "o rate limit deve ser mantido");
  assert.match(source, /delay\(/, "o delay uniforme deve ser mantido");
});

test("create-pix-payment verifica duplicidade no servidor, com CPF hasheado", () => {
  const paymentSource = readFileSync(
    join(here, "..", "create-pix-payment", "index.ts"),
    "utf8",
  );

  assert.match(
    paymentSource,
    /customer_cpf_hash=eq\./,
    "a checagem de duplicidade deve filtrar por customer_cpf_hash",
  );
  assert.doesNotMatch(
    paymentSource,
    /customer_cpf_hash=is\.null/,
    "CPF ausente NÃO pode virar filtro `is.null`: linhas antigas (sem hash) " +
      "casariam com qualquer comprador sem CPF e ele receberia 409 falso",
  );
  assert.doesNotMatch(
    paymentSource,
    /&or=\(/,
    "a query de duplicidade não deve usar o operador or= (sintaxi frágil)",
  );

  // Sem CPF não há identidade para comparar: a verificação é pulada por
  // inteiro, e não transformada em um filtro que casa com linhas legadas.
  assert.match(
    paymentSource,
    /if \(cpfDigits\)\s*\{/,
    "a checagem de duplicidade deve rodar apenas quando há CPF",
  );
});
