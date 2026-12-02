# Handoff Codex — Ciclo 1, parte 2 (2026-12-02)

## Onde estamos

Branch: `grupo/g3-seguranca`  
Último commit: `13a903ef` (C-01 modais + A-07 is_admin_email)  
Suite: `npm test -- --run` → 484 testes passando  
tsc: `npx tsc --noEmit` → 0 erros

## ⚠️ LEIA ANTES DE COMEÇAR

**Todos os próximos itens são mudanças TypeScript/React no frontend.**  
**NÃO há Docker, psql, pgTAP, migrations candidatas nem CI para fazer agora.**  
Se você está pensando em rodar `docker`, `psql`, `supabase db push` ou qualquer
comando de banco — PARE. Nenhuma das tarefas abaixo precisa disso.

---

## Próximas tarefas — fazer nesta ordem

### 1. C-02 — `role="tabpanel"` / `aria-controls` nas abas

**Arquivos:**
- `src/pages/workspace/WorkspacePatientDetailPage.tsx` (~linha 481)
- `src/pages/workspace/WorkspaceAgendaPage.tsx` (~linha 67)

**O que fazer:**
1. Dar `id="tab-{nome}"` e `aria-controls="panel-{nome}"` em cada `<button role="tab">`
2. Envolver o conteúdo ativo de cada aba em `<div role="tabpanel" id="panel-{nome}" aria-labelledby="tab-{nome}">`
3. O contêiner pai das abas deve ter `role="tablist"` (adicionar se faltar)

---

### 2. A-05 — `role="alert"` nos erros de formulário

**Arquivos e linhas exatas:**
- `src/pages/admin/AdminLogin.tsx` linha ~108
- `src/pages/admin/patient-portal/PatientPortalLogin.tsx` linha ~68
- `src/pages/workspace/WorkspacePublicBookingPage.tsx` linha ~645

**O que fazer:** adicionar `role="alert"` ao elemento que exibe a mensagem de erro.
Nenhuma mudança de lógica ou layout — só o atributo.

---

### 3. A-06 — `ProtectedRoute` sem tela em branco durante auth

**Arquivo:** `src/components/admin/ProtectedRoute.tsx` linha ~13

**Problema:** renderiza `null` enquanto verifica autenticação → flash de tela branca.

**Referência de como fazer certo:** `src/components/workspace/WorkspaceProtectedRoute.tsx`
já usa `<LeafLoader />` durante a verificação — replicar o mesmo padrão.

---

### 4. M-01 — `rel="noopener noreferrer"` nos links externos

**Arquivos** (8 ocorrências — procurar `target="_blank"` em cada um):
```
src/components/admin/AdminLayout.tsx
src/components/admin/ClientGate.tsx
src/components/CTASection.tsx
src/components/Footer.tsx
src/components/PricingSection.tsx
src/components/ResultsSection.tsx
src/components/WhatsAppButton.tsx
src/pages/workspace/WorkspaceBookingSettingsTab.tsx
```

**O que fazer:** garantir `rel="noopener noreferrer"` em cada `<a target="_blank">`.

---

### 5. M-08 — `<div onClick>` → `<button>`

**Arquivos:**
- `src/components/admin/ExamLibraryManager.tsx` linha ~160
- `src/pages/workspace/BookingRecordsTab.tsx` linha ~144

**O que fazer:** trocar `<div ... onClick={...}>` por `<button type="button" ... onClick={...}>`.

---

## Verificação e commit

```bash
# Antes de cada commit:
npx tsc --noEmit   # deve ser 0 erros
npm test -- --run  # deve passar tudo
npm run lint       # 0 erros ESLint

# Commit:
git add <arquivos>
git commit -m "fix(a11y): descrição concisa

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"

git push
```

Trabalhar em `grupo/g3-seguranca`. Não fazer push para `main` nem abrir PR.

---

## NÃO fazer agora

- ❌ `supabase/migration-candidates/` — esforço grande, aguardar decisão do gestor
- ❌ SEC-5 (CSP unsafe-inline) — pode quebrar Mercado Pago
- ❌ SEC-8 (rewrite histórico git) — aguardar decisão
- ❌ CI/GitHub Actions — fora deste ciclo
- ❌ Editar `src/components/ui/` — componentes shadcn gerados, não tocar
