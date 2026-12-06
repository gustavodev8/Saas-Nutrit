# E-book pessoal: operacao e retencao candidata

Estado: proposta local, sem publicacao ou politica de retencao aprovada. Nao se aplica ao SaaS nem inscreve contatos no broadcast.

## Endpoint isolado candidato

Os formularios usam `send-free-ebook`; `send-material` permanece no blob da baseline. O endpoint novo exige `free_ebook`, cadastro e consentimento, rejeita tokens de usuario administrativo e nao atende agendamento. Seus buckets possuem nomes proprios. A migracao candidata e os controles de proxy, entrega ambigua e reconciliacao continuam necessarios. Confirmar em staging o comportamento JWT/gateway e a sequencia migration, configuracao, publicacao da funcao e frontend; nunca publicar parcialmente sem plano aprovado. Rollback de frontend volta a rota anterior, mas a rota legada nao entrega necessariamente o PDF nem registra o novo cadastro. Funcao nova mantem trechos herdados para caminhos que o gate torna inatingiveis; revisar antes de liberar.

## PDF embutido

O PDF e embutido em `ebook-natal.generated.ts` porque um probe manual com `static_files` retornou `NotFound` no caminho de `import.meta.url`. O resultado nao caracteriza todos os modos da CLI. Apos alterar o PDF fonte, executar `node scripts/generate-personal-ebook-module.mjs --write` e conferir `--check` e testes; nao editar o modulo gerado. A inclusao `static_files` redundante foi removida da candidata, sem apagar o PDF fonte. Bundle manual Docker v1.79.1 passou de 15.351.704 bytes com static para 11.216.511 sem static; avaliar limites, memoria e cold start no ambiente autorizado antes de qualquer publicacao. A CLI e o deploy real ainda nao foram validados.

## Politica de reenvio

- A mesma operacao (UUID) nunca inicia outra chamada ao provedor depois da reserva. Um retry apos confirmacao `sent` recebe sucesso sem reenviar. O navegador conserva o UUID em resposta ambigua; troca-o apos sucesso ou recusa confirmada.
- Apos `sent` ou `rejected`, uma nova solicitacao intencional pode iniciar nova operacao, sujeita aos limites. O botao apos sucesso apenas reabre o formulario: o visitante precisa confirmar outra vez. Nao existe regra de uma entrega vitalicia.
- Enquanto houver `pending` ou `unknown` para o mesmo hash, a restricao parcial bloqueia novas operacoes. Identificadores diferentes apos finalizacao sao pedidos distintos; isso nao e garantia de exatamente uma entrega entre pedidos distintos.
- Os buckets atuais sao 6 requisicoes por IP/hora, 6 por destinatario/hora e 120 globais/hora. Incluem tentativas que nao enviam; IP compartilhado pode limitar visitantes legitimos, e o global pode ser esgotado deliberadamente. Medir em staging, ajustar com aprovacao e apresentar erro 429 claro, sem indicar se um destinatario ja existe.

## Contrato do provedor

- A chave `personal-ebook/<uuid>` identifica a tentativa. A documentacao Resend informa retencao de chave por 24 horas: https://resend.com/changelog/idempotency-keys
- `409 invalid_idempotent_request` indica mesmo identificador com payload diferente; nao gerar nova chave nem reenviar cegamente. `409 concurrent_idempotent_requests` indica outra chamada em curso e o provedor descreve retry posterior com o mesmo payload como seguro dentro da janela. O codigo atual trata ambos como `unknown` e nao repete automaticamente: essa politica conservadora evita pressupor que consegue reconstruir payload/estado identico.
- Apos 24 horas a chave pode ter expirado. Nunca supor protecao contra duplicacao pelo provedor apos essa janela; obter evidencia antes de liberar nova tentativa. HTTP aceito nao e prova de entrega na caixa de entrada.
- 408, 409, 429, 5xx, timeout, excecao, resposta sem ID e falha de finalizacao sao ambiguos. O codigo trata outros 4xx como recusa conhecida; conferir a semantica de cada resposta com o provedor em ambiente autorizado antes de liberar em producao.

## Reconciliação

1. Atendimento recebe solicitacao do titular sem confirmar publicamente a existencia de cadastro. Verificar identidade e autorizacao fora do canal publico; nao registrar nome, e-mail, tokens ou segredo HMAC em logs.
2. Ha prototipo local restrito a fixture em `scripts/personal-ebook-reconcile.mjs` e migration candidata adicional de auditoria. Nao esta aprovado para uso operacional real: identidade/autorizacao do operador, armazenamento da prova e acesso seguro ao banco ainda precisam de desenho e QA independente.
3. Verificar no provedor evidencia conclusiva para a mesma chave, payload e janela; registrar apenas referencia nao sensivel da evidencia. Ausencia de resultado em uma busca nao prova que o envio nao ocorreu. Confirmar que nao existe execucao ainda ativa.
4. Somente apos autorizacao operacional especifica, reconciliar `unknown` como `sent` com ID comprovado, ou `rejected` apenas com prova de nao aceite. `pending` so e elegivel apos 24 horas e as mesmas verificacoes; 24 horas isoladamente nao sao evidencia. O RPC candidato exige service_role e referencia, mas nao consegue verificar a evidencia por conta propria.
5. Se nao houver evidencia conclusiva, preservar `unknown`/`pending` e encaminhar atendimento; nao liberar ou reenviar automaticamente. Registrar revisao, responsavel e decisao em sistema de auditoria adequado, sem dados desnecessarios.

### Prototipo de reconciliacao, somente fixture local

- A candidata `20261219020000_personal_ebook_reconciliation_candidate.sql` depende da candidata original. Inclui consulta de `unknown`, decisao e auditoria atomicas e revoga do `service_role` o RPC antigo de reconciliacao. Nao altera `leads`, broadcast nem RLS existente. A rotina nova NAO aceita `pending`; seu tratamento exige desenho adicional, mesmo depois de 24 horas.
- A ferramenta aceita apenas HTTP em `127.0.0.1` com porta explicita; isso nao prova que o endpoint seja descartavel (pode ser proxy/tunel). Nao apontar para dados reais ou servicos existentes. Credenciais e HMAC sao lidos somente do ambiente do processo; o pedido JSON entra por stdin nao interativo, por canal privado, sem linha de comando, historico ou arquivo desprotegido. Nunca registrar stdin, variaveis, respostas RPC ou corpos HTTP. Logs de proxy, PostgREST e PostgreSQL podem conter parametros: devem ser avaliados e protegidos antes de qualquer uso real.
- O JSON de fixture exige `operationId`, `email`, `name`, `actorRef` (`OP-` seguido de numeros) e `caseRef` (`CASE-` seguido de numeros). Esses codigos nao podem conter dados pessoais. Primeiro calcula HMAC do destinatario e confere o HMAC do payload original, incluindo nome e versao de consentimento. Sem `apply: true`, apenas consulta. Para aplicar, exige `outcome`, `evidenceVerified: true`, `noActiveWorker: true`, e `evidenceType` igual a `provider_acceptance` para `sent` ou `provider_non_acceptance` para `rejected`; `sent` exige tambem `providerId`. A referencia deve apontar para evidencia guardada em sistema protegido; busca sem resultado nao comprova nao aceite.
- As referencias e marcacoes sao alegacoes do operador, nao prova criptografica, verificacao independente ou identidade autenticada. A ferramenta nao consulta o provedor nem valida o `providerId`; um ator com credencial privilegiada pode mentir ou contornar controles. O RPC privilegiado subjacente nao recalcula HMAC de e-mail/nome: essa verificacao existe apenas no prototipo. O dono/superusuario do banco pode contornar ACLs. Nunca alegar cadeia de custodia ou auditoria completa com base nessa tabela.
- A tabela candidata grava somente operacao, referencias opacas, tipo de evidencia, decisao e instante; seu prazo de retencao e acesso ainda nao foram aprovados. Falha de auditoria reverte a alteracao da operacao. Uma corrida entre reconciliacoes gera no maximo uma vencedora. Erros ou resultado incerto exigem nova revisao, nao reenvio automatico.
- Antes de qualquer eventual uso fora de fixture: revisao independente de seguranca e privacidade; identidade forte e autorizacao individual; prova de origem e guarda da evidencia; protecao contra logs de parametros; revisao dos privilegios reais, transporte e acesso ao segredo; tratamento de `pending`; testes HTTP PostgREST e concorrencia representativos; aprovacao explicita e plano de incidentes. Nenhuma dessas etapas esta demonstrada pelo teste local.
- Plano candidato de migracao: backup e aprovacao separados, verificar dependencias e aplicar primeiro a candidata original e depois a de auditoria em ambiente autorizado. Para reversao, suspender operacoes, preservar e exportar a auditoria segundo politica aprovada e revisar as dependencias; remover wrapper/consulta e tabela apenas depois de aprovada a preservacao, restaurando o grant anterior apenas com controle equivalente. Nao executar reversao ou descarte automatico de evidencias.

## Retencao proposta

Prazos abaixo sao proposta para aprovacao de privacidade/produto, nao regras ja aplicadas nem parecer juridico. Nao ha rotina automatica de exclusao implementada.

- Inscricao isolada e comprovante de finalidade/versao/instante: revisar e eliminar apos 12 meses do consentimento original, salvo justificativa documentada para prazo diferente. Novas entregas nao atualizam cadastro anterior; o prazo nao e renovado implicitamente.
- Operacoes `sent` e `rejected` e evidencias de reconciliacao: eliminar apos 30 dias da finalizacao, sujeito a solicitacoes do titular e obrigacoes aplicaveis. Antes de executar qualquer limpeza, verificar que nao quebra reconciliacao ou auditoria pendente.
- `pending`/`unknown`: revisar apos 24 horas e escalar atendimento; nao eliminar automaticamente enquanto a ambiguidade puder provocar duplicacao. Revisar no maximo a cada 30 dias e escalar formalmente aos 90 dias; isso nao autoriza retencao indefinida nem confirma envio. Definir uma decisao de privacidade para casos sem evidencia antes do lancamento.
- Excluir ou atender pedidos de acesso/revogacao pelo canal de privacidade, com identidade verificada. Se uma solicitacao de exclusao conflitar com uma trava de envio ambiguo, decidir caso a caso e registrar justificativa para eventual marcador pseudonimo minimo e prazo definido.
- Criar rotina candidata separada, auditada e testada em banco descartavel, com aprovacao, backup e rollback antes de qualquer exclusao real. Nao modificar `leads`, audiencia de broadcast ou ACLs existentes.

## Controles e gates

- Garantir que somente proxy confiavel substitui `cf-connecting-ip`; `Origin` e CORS nao autenticam clientes diretos. Nao habilitar em self-hosted sem prova dessa fronteira.
- O segredo HMAC dedicado deve ser estavel e armazenado no servidor. Nao gira-lo sem plano versionado que mantenha a deduplicacao de operacoes pendentes; definir processo de incidente e rotacao antes do lancamento.
- Retencao de hashes e dados de consentimento exige tratamento de privacidade. Avaliar ataques que reservem enderecos alheios, captura automatizada e esgotamento de cotas; considerar verificacao de posse e mecanismos de recuperacao proporcionais, sem bloquear preventivamente usuarios comuns.
- Validar concorrencia e pgTAP em PostgreSQL representativo, RPC/PostgREST, Edge Runtime, bundle Docker com PDF e entrega controlada; executar QA independente e aprovar politica/operacao. Nenhum teste ao vivo ou publicacao foi feito por este runbook.
