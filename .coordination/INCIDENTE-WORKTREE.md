# Incidente de Isolamento — Worktree Compartilhado

**Data:** 2026-12-01 · **Severidade:** alta (processo) · **Status:** contido

## O que aconteceu

Os grupos G2, G3 e G4 usaram **sequencialmente** o mesmo worktree
(`C:/Users/Lenovo/.codex/worktrees/booking-delete-feedback/nutri_ladingpage`), que é o
worktree **desta sessão do Magistral**. O protocolo previa um worktree por grupo, mas os
worktrees de G1/G2/G4 foram criados durante a execução e o G3 ficou no compartilhado.

Consequência observada: a deleção de `ShopSection.tsx` e `ScheduleSection.tsx`
(commit `9dc6ff51` do G2) apareceu na árvore do G3. O G4 detectou pelo reflog, criou
worktree próprio (`C:/Users/Lenovo/.codex/worktrees/g4-uiux`), reaplicou seus commits por
cherry-pick, removeu os arquivos do G2 do commit dele e moveu o ponteiro da branch do G3
de volta ao base `4f8a909d`.

## Verificação de integridade (feita pelo Magistral)

| Item | Resultado |
|---|---|
| Commits do G1 | 2 commits, íntegros (`de0bc5fa`) |
| Commits do G2 | 6 commits, íntegros (`9ec9bd9c`) |
| Commits do G4 | 7 commits, íntegros (`c8677e9e`) — recuperou 2 por cherry-pick, resto na branch |
| Trabalho do G3 | **Não perdido** — o reflog mostra que os 2 commits movidos (`ce455a25`, `b6e55649`) eram do **G4**, não do G3 |
| Branch do PR #33 | `545f4f85` local = remoto, intacta |
| Stashes | 2 stashes de outra sessão intactos (`6a680a87`, `76309259`) |
| Árvore compartilhada | Restaurada: `ShopSection.tsx` e `ScheduleSection.tsx` recuperados via `git checkout --` |
| Sobreposição de arquivos entre branches | **Nenhuma** (G1/G2, G1/G4, G2/G4 verificados por `comm -12`) |

## Correções aplicadas

1. Restaurados os 2 arquivos apagados na árvore compartilhada.
2. Enviado aviso urgente a **todos** os agentes ativos: proibido usar o worktree
   compartilhado; cada grupo usa exclusivamente o seu.
3. Verificado `git status --porcelain` antes de cada commit pelos próprios agentes.
4. Regra incorporada ao PROTOCOLO: **1 worktree por grupo, nunca o do Magistral.**

## Lições

- O worktree do Magistral não pode ser emprestado: `git checkout` de branch muda o HEAD
  da árvore e o `git add -A` de um grupo arrasta arquivos de outro.
- A detecção pelo reflog pelo próprio G4 evitou a perda de trabalho — vale como
  procedimento padrão: toda vez que um agente trocar de worktree, confirmar
  `git worktree list` e `git status` antes do próximo commit.
- Branch + worktree separados por grupo é o que impede sobreposição. O commit
  `9dc6ff51` do G2 e `c8677e9e` do G4 permanecem em branches distintas e não
  se sobrepõem — a integração é por merge, não por rebase forçado.
