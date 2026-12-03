-- ─────────────────────────────────────────────────────────────────────────────
-- SEC-9 — Policies de booking exigem membro com `status = 'active'`
--
-- Contexto:
--
--   As cinco policies `*_member_all` das tabelas de booking do workspace
--   (workspace_bookings, workspace_booking_settings, workspace_booking_services,
--   workspace_booking_availability, workspace_booking_blocked_dates) filtravam
--   apenas por:
--
--     workspace_id IN (SELECT workspace_id FROM workspace_members
--                      WHERE user_id = auth.uid())
--
--   ou seja, sem exigir `status = 'active'`. Um membro suspenso, removido ou
--   com assinatura encerrada continuava com acesso integral (SELECT/INSERT/
--   UPDATE/DELETE) aos agendamentos do workspace — que carregam nome, e-mail,
--   telefone e referência de pagamento do paciente.
--
--   O restante do schema já exige membro ativo (`diet_templates`,
--   `diet_template_meals`, `diet_template_foods`, `meal_plans`, `meals`,
--   `measurements`, `anamnesis`, `workspace_consultations`). O booking era a
--   exceção, por ter sido criado antes do padrão de status.
--
--   Verificado em produção (Supabase Management API, projeto
--   qwwltjaoftnsuvpgrsmm) antes de aplicar: as cinco policies existiam com
--   `roles = {authenticated}`, `cmd = ALL` e qual sem qualquer menção a
--   `status`; os 11 membros existentes estavam todos com `status = 'active'`.
--
-- Esta migration:
--   1. Recria as cinco policies com `TO authenticated`, `EXISTS (...)`
--      incluindo `wm.status = 'active'` e `WITH CHECK` explícito — o mesmo
--      desenho usado em `20261217000000_reinforce_clinical_rls_...`.
--
-- O que NÃO muda:
--   - O caminho anônimo do checkout público (`bookings_anon_insert`,
--     `bookings_anon_slots_read`) — policies distintas, não tocadas.
--   - O acesso de `service_role` (bypassa RLS por definição).
--   - O admin do site, que não depende destas policies.
--   - Nenhuma leitura legítima: os 11 membros atuais têm `status = 'active'`,
--     então o conjunto visível para eles é idêntico antes e depois.
--
-- Rollback: recriar as cinco policies originais, sem `status` e sem
-- `WITH CHECK` explícito:
--
--   USING (workspace_id IN (SELECT workspace_id FROM workspace_members
--                            WHERE user_id = auth.uid()))
--
-- ─────────────────────────────────────────────────────────────────────────────

-- ── workspace_bookings ──────────────────────────────────────────────────────

DROP POLICY IF EXISTS bookings_member_all ON public.workspace_bookings;

CREATE POLICY bookings_member_all ON public.workspace_bookings
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_bookings.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_bookings.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  );

-- ── workspace_booking_settings ──────────────────────────────────────────────

DROP POLICY IF EXISTS booking_settings_member_all ON public.workspace_booking_settings;

CREATE POLICY booking_settings_member_all ON public.workspace_booking_settings
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_settings.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_settings.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  );

-- ── workspace_booking_services ──────────────────────────────────────────────

DROP POLICY IF EXISTS booking_services_member_all ON public.workspace_booking_services;

CREATE POLICY booking_services_member_all ON public.workspace_booking_services
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_services.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_services.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  );

-- ── workspace_booking_availability ──────────────────────────────────────────

DROP POLICY IF EXISTS booking_availability_member_all ON public.workspace_booking_availability;

CREATE POLICY booking_availability_member_all ON public.workspace_booking_availability
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_availability.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_availability.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  );

-- ── workspace_booking_blocked_dates ─────────────────────────────────────────

DROP POLICY IF EXISTS blocked_dates_member_all ON public.workspace_booking_blocked_dates;

CREATE POLICY blocked_dates_member_all ON public.workspace_booking_blocked_dates
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_blocked_dates.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_booking_blocked_dates.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  );
