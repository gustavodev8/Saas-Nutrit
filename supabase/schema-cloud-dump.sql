-- ================================================================
-- Schema dump do Supabase Cloud (projeto qwwltjaoftnsuvpgrsmm)
-- Schemas: public + private
-- Apenas estrutura — sem dados
-- Gerado em: 2026-12-21T11:38:20.199Z
-- ================================================================

SET check_function_bodies = off;
SET client_min_messages = warning;

-- ================================================================
-- SEQUENCES (public)
-- ================================================================
CREATE SEQUENCE IF NOT EXISTS "public"."anamnesis_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."availability_slots_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."blog_posts_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."bookings_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."catalog_alias_audit_logs_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."consultation_provider_observations_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."consultation_record_legacy_access_audit_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."consultation_records_id_seq" AS integer INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."diet_template_foods_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."diet_template_meals_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."diet_templates_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."exam_protocols_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."exams_catalog_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."foods_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."formula_items_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."global_exam_protocols_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."global_exams_catalog_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."lab_exams_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."lab_results_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."leads_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."master_foods_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."meal_foods_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."meal_plans_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."meal_preset_foods_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."meal_presets_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."meals_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."measurements_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patient_audit_logs_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patient_exam_request_items_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patient_exam_requests_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patient_exam_results_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patient_photos_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patient_portal_accounts_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patient_reports_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."patients_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."payment_logs_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."prescription_block_items_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."prescription_blocks_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."prescriptions_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."protocol_exams_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."public_request_rate_limits_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."ready_formulas_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."smart_substitutions_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."substrates_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_exercise_catalog_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_exercise_logs_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_exercise_presets_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_library_audit_logs_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_plan_exercises_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_plan_versions_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_plans_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_preset_exercises_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_preset_sessions_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_preset_versions_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_presets_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_session_logs_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workout_sessions_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workspace_consultations_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workspace_dietary_recalls_id_seq" AS bigint INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workspace_training_exercises_id_seq" AS integer INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START 1 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS "public"."workspace_training_plans_id_seq" AS integer INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START 1 NO CYCLE;

-- ================================================================
-- ENUM TYPES (public)
-- ================================================================

-- ================================================================
-- TABLES (private schema)
-- ================================================================

CREATE TABLE IF NOT EXISTS "private"."legacy_booking_group_session_keys" (
  "booking_group_id" text NOT NULL,
  "session_number" integer NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "legacy_booking_group_session_keys_pkey" PRIMARY KEY (booking_group_id, session_number)
);

CREATE TABLE IF NOT EXISTS "private"."workspace_consultation_completion_requests" (
  "request_key" uuid NOT NULL,
  "workspace_id" uuid NOT NULL,
  "booking_id" bigint NOT NULL,
  "actor_user_id" uuid NOT NULL,
  "payload_hash" bytea NOT NULL,
  "consultation_record_id" bigint NOT NULL,
  "created_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
  CONSTRAINT "workspace_consultation_completion_requests_payload_hash_check" CHECK (octet_length(payload_hash) = 32),
  CONSTRAINT "workspace_consultation_completion_requests_pkey" PRIMARY KEY (request_key),
  CONSTRAINT "workspace_consultation_completion_re_consultation_record_id_key" UNIQUE (consultation_record_id),
  CONSTRAINT "workspace_consultation_completion_workspace_booking_key" UNIQUE (workspace_id, booking_id)
);

-- ================================================================
-- TABLES (public schema) — sem FKs; veja seção ALTER TABLE ... ADD CONSTRAINT abaixo
-- ================================================================

CREATE TABLE IF NOT EXISTS "public"."admin_emails" (
  "email" text NOT NULL,
  "note" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "admin_emails_pkey" PRIMARY KEY (email)
);

CREATE TABLE IF NOT EXISTS "public"."anamnesis" (
  "id" bigint NOT NULL,
  "patient_id" bigint,
  "main_complaint" text,
  "medical_history" text,
  "medications" text,
  "allergies" text,
  "food_aversions" text,
  "food_preferences" text,
  "meals_per_day" integer,
  "water_intake" text,
  "physical_activity" text,
  "sleep_hours" numeric(3,1),
  "bowel_function" text,
  "goals" text,
  "updated_at" timestamp with time zone DEFAULT now(),
  "structured_data" jsonb DEFAULT '{}'::jsonb,
  "workspace_id" uuid,
  CONSTRAINT "anamnesis_workspace_requires_patient_check" CHECK (workspace_id IS NULL OR patient_id IS NOT NULL),
  CONSTRAINT "anamnesis_pkey" PRIMARY KEY (id),
  CONSTRAINT "anamnesis_patient_id_key" UNIQUE (patient_id)
);

CREATE TABLE IF NOT EXISTS "public"."availability_slots" (
  "id" bigint DEFAULT nextval('availability_slots_id_seq'::regclass) NOT NULL,
  "created_at" timestamp with time zone DEFAULT now(),
  "date" date NOT NULL,
  "start_time" text NOT NULL,
  "type" text NOT NULL,
  "active" boolean DEFAULT true,
  "city" text,
  CONSTRAINT "availability_slots_type_check" CHECK (type = ANY (ARRAY['online'::text, 'presencial'::text])),
  CONSTRAINT "availability_slots_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."blog_posts" (
  "id" bigint NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "title" text NOT NULL,
  "slug" text NOT NULL,
  "content" text NOT NULL,
  "cover_image_url" text,
  "font" text DEFAULT 'sans'::text,
  "published" boolean DEFAULT false NOT NULL,
  CONSTRAINT "blog_posts_pkey" PRIMARY KEY (id),
  CONSTRAINT "blog_posts_slug_key" UNIQUE (slug)
);

CREATE TABLE IF NOT EXISTS "public"."bookings" (
  "id" bigint DEFAULT nextval('bookings_id_seq'::regclass) NOT NULL,
  "created_at" timestamp with time zone DEFAULT now(),
  "booking_group_id" text NOT NULL,
  "session_number" integer DEFAULT 1 NOT NULL,
  "total_sessions" integer DEFAULT 1 NOT NULL,
  "client_name" text NOT NULL,
  "client_email" text NOT NULL,
  "client_phone" text,
  "plan_name" text,
  "plan_index" integer,
  "appointment_date" date NOT NULL,
  "appointment_time" text NOT NULL,
  "type" text NOT NULL,
  "status" text DEFAULT 'pending'::text,
  "notes" text,
  "completed_at" timestamp with time zone,
  "no_show_at" timestamp with time zone,
  "client_cpf" text,
  "patient_id" bigint,
  "payment_status" text DEFAULT 'pending'::text NOT NULL,
  "payment_method" text,
  "workspace_id" uuid,
  CONSTRAINT "bookings_group_session_key_check" CHECK (booking_group_id IS NOT NULL AND btrim(booking_group_id) <> ''::text AND session_number IS NOT NULL AND total_sessions IS NOT NULL AND session_number > 0 AND total_sessions >= session_number),
  CONSTRAINT "bookings_payment_method_check" CHECK (payment_method = ANY (ARRAY['pix'::text, 'card'::text, 'manual'::text, 'free'::text])),
  CONSTRAINT "bookings_payment_status_check" CHECK (payment_status = ANY (ARRAY['pending'::text, 'paid'::text, 'cancelled'::text, 'free'::text])),
  CONSTRAINT "bookings_status_check" CHECK (status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'completed'::text, 'no_show'::text, 'cancelled'::text])),
  CONSTRAINT "bookings_type_check" CHECK (type = ANY (ARRAY['online'::text, 'presencial'::text])),
  CONSTRAINT "bookings_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."catalog_alias_audit_logs" (
  "id" bigint DEFAULT nextval('catalog_alias_audit_logs_id_seq'::regclass) NOT NULL,
  "catalog_table" text NOT NULL,
  "record_id" text NOT NULL,
  "action" text NOT NULL,
  "old_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  "new_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  "actor_id" uuid,
  "actor_email" text,
  "changed_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "catalog_alias_audit_logs_action_check" CHECK (action = ANY (ARRAY['create'::text, 'update'::text, 'delete'::text])),
  CONSTRAINT "catalog_alias_audit_logs_catalog_table_check" CHECK (catalog_table = ANY (ARRAY['foods'::text, 'master_foods'::text, 'global_exams_catalog'::text, 'global_exam_protocols'::text, 'diet_templates'::text, 'meal_presets'::text])),
  CONSTRAINT "catalog_alias_audit_logs_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."consultation_payment_intents" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid,
  "booking_group_id" text NOT NULL,
  "amount_cents" bigint NOT NULL,
  "currency" text DEFAULT 'BRL'::text NOT NULL,
  "payment_method" text NOT NULL,
  "idempotency_key" text NOT NULL,
  "provider_payment_id" text,
  "status" text DEFAULT 'creating'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "provider_status" text,
  "booking_snapshot_hash" text,
  CONSTRAINT "consultation_payment_intents_amount_cents_check" CHECK (amount_cents > 0),
  CONSTRAINT "consultation_payment_intents_booking_group_id_check" CHECK (char_length(btrim(booking_group_id)) >= 8 AND char_length(btrim(booking_group_id)) <= 120),
  CONSTRAINT "consultation_payment_intents_booking_snapshot_hash_check" CHECK (booking_snapshot_hash IS NULL OR booking_snapshot_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "consultation_payment_intents_currency_check" CHECK (currency = 'BRL'::text),
  CONSTRAINT "consultation_payment_intents_idempotency_key_check" CHECK (idempotency_key ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "consultation_payment_intents_payment_method_check" CHECK (payment_method = ANY (ARRAY['pix'::text, 'card'::text])),
  CONSTRAINT "consultation_payment_intents_provider_payment_id_check" CHECK (provider_payment_id IS NULL OR char_length(btrim(provider_payment_id)) >= 1 AND char_length(btrim(provider_payment_id)) <= 120),
  CONSTRAINT "consultation_payment_intents_provider_status_check" CHECK (provider_status IS NULL OR (provider_status = ANY (ARRAY['pending'::text, 'in_process'::text, 'rejected'::text, 'cancelled'::text, 'approved'::text]))),
  CONSTRAINT "consultation_payment_intents_status_check" CHECK (status = ANY (ARRAY['creating'::text, 'pending'::text, 'approved'::text, 'rejected'::text, 'cancelled'::text, 'reconciliation_required'::text])),
  CONSTRAINT "consultation_payment_intents_pkey" PRIMARY KEY (id),
  CONSTRAINT "consultation_payment_intents_provider_payment_id_key" UNIQUE (provider_payment_id)
);

CREATE TABLE IF NOT EXISTS "public"."consultation_provider_observations" (
  "id" bigint NOT NULL,
  "intent_id" uuid NOT NULL,
  "provider_event_key_hash" text NOT NULL,
  "observation_fingerprint" text NOT NULL,
  "provider_payment_id" text NOT NULL,
  "observed_status" text NOT NULL,
  "amount_cents" bigint NOT NULL,
  "currency" text NOT NULL,
  "payment_method" text NOT NULL,
  "provider_observed_at" timestamp with time zone NOT NULL,
  "disposition" text NOT NULL,
  "observed_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "consultation_provider_observation_observation_fingerprint_check" CHECK (observation_fingerprint ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "consultation_provider_observation_provider_event_key_hash_check" CHECK (provider_event_key_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "consultation_provider_observations_amount_cents_check" CHECK (amount_cents > 0),
  CONSTRAINT "consultation_provider_observations_check" CHECK (provider_observed_at <= (observed_at + '00:05:00'::interval)),
  CONSTRAINT "consultation_provider_observations_currency_check" CHECK (currency = 'BRL'::text),
  CONSTRAINT "consultation_provider_observations_disposition_check" CHECK (disposition = ANY (ARRAY['recorded'::text, 'duplicate'::text, 'conflict'::text, 'late_approval_after_terminal_state'::text])),
  CONSTRAINT "consultation_provider_observations_observed_status_check" CHECK (observed_status = ANY (ARRAY['pending'::text, 'in_process'::text, 'approved'::text, 'rejected'::text, 'cancelled'::text])),
  CONSTRAINT "consultation_provider_observations_payment_method_check" CHECK (payment_method = ANY (ARRAY['pix'::text, 'card'::text])),
  CONSTRAINT "consultation_provider_observations_provider_payment_id_check" CHECK (char_length(btrim(provider_payment_id)) >= 1 AND char_length(btrim(provider_payment_id)) <= 120),
  CONSTRAINT "consultation_provider_observations_pkey" PRIMARY KEY (id),
  CONSTRAINT "consultation_provider_observa_provider_event_key_hash_obser_key" UNIQUE (provider_event_key_hash, observation_fingerprint)
);

CREATE TABLE IF NOT EXISTS "public"."consultation_record_legacy_access_audit" (
  "id" bigint NOT NULL,
  "accessed_by" uuid NOT NULL,
  "accessed_at" timestamp with time zone DEFAULT now() NOT NULL,
  "record_ids" integer[] NOT NULL,
  CONSTRAINT "consultation_record_legacy_access_audit_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."consultation_record_legacy_booking_archive" (
  "consultation_record_id" integer NOT NULL,
  "original_booking_id" integer NOT NULL,
  "original_booking_group_id" text,
  "session_number" integer,
  "disposition" text NOT NULL,
  "authority" text DEFAULT 'owner-approved-legacy-disposition'::text NOT NULL,
  "recorded_at" timestamp with time zone DEFAULT now() NOT NULL,
  "migration_version" text DEFAULT '20261108000000'::text NOT NULL,
  CONSTRAINT "consultation_record_legacy_booking_archive_authority_check" CHECK (authority = 'owner-approved-legacy-disposition'::text),
  CONSTRAINT "consultation_record_legacy_booking_archive_disposition_check" CHECK (disposition = 'legacy_without_valid_booking'::text),
  CONSTRAINT "consultation_record_legacy_booking_archive_pkey" PRIMARY KEY (consultation_record_id)
);

CREATE TABLE IF NOT EXISTS "public"."consultation_records" (
  "id" integer DEFAULT nextval('consultation_records_id_seq'::regclass) NOT NULL,
  "booking_id" integer,
  "booking_group_id" text,
  "client_name" text,
  "client_email" text,
  "notes" text,
  "weight" numeric(5,2),
  "height" numeric(5,2),
  "next_return_date" date,
  "next_steps" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "session_number" integer,
  "files" jsonb,
  "booking_link_state" text DEFAULT 'linked'::text NOT NULL,
  "legacy_booking_id" integer,
  "workspace_id" uuid,
  CONSTRAINT "consultation_records_booking_link_state_check" CHECK (booking_link_state = 'linked'::text AND booking_id IS NOT NULL AND legacy_booking_id IS NULL OR booking_link_state = 'legacy_orphan'::text AND booking_id IS NULL AND legacy_booking_id IS NOT NULL),
  CONSTRAINT "consultation_records_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."diet_template_foods" (
  "id" bigint DEFAULT nextval('diet_template_foods_id_seq'::regclass) NOT NULL,
  "template_meal_id" bigint NOT NULL,
  "food_name" text NOT NULL,
  "quantity" numeric(8,2),
  "unit" text DEFAULT 'g'::text,
  "household_measure" text,
  "measure_amount" numeric(5,2),
  "kcal_per_100g" numeric(7,2),
  "protein_per_100g" numeric(6,2),
  "carbs_per_100g" numeric(6,2),
  "fat_per_100g" numeric(6,2),
  "order_index" smallint DEFAULT 0,
  "food_group" text,
  "notes" text,
  CONSTRAINT "diet_template_foods_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."diet_template_meals" (
  "id" bigint DEFAULT nextval('diet_template_meals_id_seq'::regclass) NOT NULL,
  "template_id" bigint NOT NULL,
  "meal_name" text NOT NULL,
  "time_suggestion" text,
  "order_index" smallint DEFAULT 0,
  "notes" text,
  "is_substitution_of" integer,
  "substitution_items" jsonb DEFAULT '[]'::jsonb NOT NULL,
  CONSTRAINT "diet_template_meals_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."diet_templates" (
  "id" bigint DEFAULT nextval('diet_templates_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "strategy" text,
  "total_kcal" numeric(7,1),
  "protein_g" numeric(6,1),
  "carbs_g" numeric(6,1),
  "fat_g" numeric(6,1),
  "is_active" boolean DEFAULT true,
  "created_at" timestamp with time zone DEFAULT now(),
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  "workspace_id" uuid,
  CONSTRAINT "diet_templates_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."exam_protocols" (
  "id" bigint DEFAULT nextval('exam_protocols_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "exam_protocols_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."exams_catalog" (
  "id" bigint DEFAULT nextval('exams_catalog_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "group_category" text DEFAULT 'Outros'::text NOT NULL,
  "unit" text,
  "ref_min" numeric(10,3),
  "ref_max" numeric(10,3),
  "target_male_min" numeric(10,3),
  "target_male_max" numeric(10,3),
  "target_female_min" numeric(10,3),
  "target_female_max" numeric(10,3),
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "exams_catalog_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."foods" (
  "id" bigint DEFAULT nextval('foods_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "category" text,
  "kcal_per_100g" numeric(7,2),
  "protein_per_100g" numeric(6,2),
  "carbs_per_100g" numeric(6,2),
  "fat_per_100g" numeric(7,2),
  "created_at" timestamp with time zone DEFAULT now(),
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  CONSTRAINT "foods_pkey" PRIMARY KEY (id),
  CONSTRAINT "foods_name_key" UNIQUE (name)
);

CREATE TABLE IF NOT EXISTS "public"."formula_items" (
  "id" bigint DEFAULT nextval('formula_items_id_seq'::regclass) NOT NULL,
  "formula_id" bigint NOT NULL,
  "substrate_id" bigint,
  "applied_dose" numeric(10,3) NOT NULL,
  "unit" text DEFAULT 'mg'::text NOT NULL,
  "sort_order" smallint DEFAULT 0 NOT NULL,
  "name" text,
  CONSTRAINT "formula_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "formula_items_formula_id_substrate_id_key" UNIQUE (formula_id, substrate_id)
);

CREATE TABLE IF NOT EXISTS "public"."global_exam_protocols" (
  "id" bigint DEFAULT nextval('global_exam_protocols_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  CONSTRAINT "global_exam_protocols_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."global_exams_catalog" (
  "id" bigint DEFAULT nextval('global_exams_catalog_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "category" text DEFAULT 'Geral'::text NOT NULL,
  "clinical_axis" text,
  "unit" text,
  "lab_ref_min" numeric(12,3),
  "lab_ref_max" numeric(12,3),
  "target_male_min" numeric(12,3),
  "target_male_max" numeric(12,3),
  "target_female_min" numeric(12,3),
  "target_female_max" numeric(12,3),
  "clinical_observation" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  CONSTRAINT "global_exams_catalog_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."global_protocol_items" (
  "protocol_id" bigint NOT NULL,
  "exam_id" bigint NOT NULL,
  "sort_order" smallint DEFAULT 0 NOT NULL,
  CONSTRAINT "global_protocol_items_pkey" PRIMARY KEY (protocol_id, exam_id)
);

CREATE TABLE IF NOT EXISTS "public"."lab_exams" (
  "id" bigint DEFAULT nextval('lab_exams_id_seq'::regclass) NOT NULL,
  "patient_id" bigint NOT NULL,
  "exam_date" date NOT NULL,
  "lab_name" text,
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "lab_exams_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."lab_results" (
  "id" bigint DEFAULT nextval('lab_results_id_seq'::regclass) NOT NULL,
  "exam_id" bigint NOT NULL,
  "exam_name" text NOT NULL,
  "value_num" double precision,
  "value_text" text,
  "unit" text,
  "ref_min" double precision,
  "ref_max" double precision,
  "ref_text" text,
  "status" text,
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "lab_results_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."leads" (
  "id" bigint DEFAULT nextval('leads_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "email" text NOT NULL,
  "source" text DEFAULT 'popup'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "leads_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."master_foods" (
  "id" bigint DEFAULT nextval('master_foods_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "category" text NOT NULL,
  "kcal_per_100g" numeric(7,2) NOT NULL,
  "protein_per_100g" numeric(6,2) NOT NULL,
  "carbs_per_100g" numeric(6,2) NOT NULL,
  "fat_per_100g" numeric(6,2) NOT NULL,
  "fiber_per_100g" numeric(6,2) DEFAULT 0,
  "created_at" timestamp with time zone DEFAULT now(),
  "source" text DEFAULT 'custom'::text NOT NULL,
  "source_ref" text,
  "source_code" text,
  "name_key" text NOT NULL,
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  CONSTRAINT "master_foods_pkey" PRIMARY KEY (id),
  CONSTRAINT "master_foods_name_key" UNIQUE (name)
);

CREATE TABLE IF NOT EXISTS "public"."meal_foods" (
  "id" bigint NOT NULL,
  "meal_id" bigint,
  "food_name" text NOT NULL,
  "quantity" numeric(8,2),
  "unit" text DEFAULT 'g'::text,
  "calories" numeric(6,1),
  "protein" numeric(5,1),
  "carbs" numeric(5,1),
  "fat" numeric(5,1),
  "notes" text,
  "sort_order" integer DEFAULT 0,
  "household_measure" text,
  "measure_amount" numeric(5,2),
  "food_group" text,
  "kcal_per_100g" numeric,
  "protein_per_100g" numeric,
  "carbs_per_100g" numeric,
  "fat_per_100g" numeric,
  "workspace_id" uuid,
  CONSTRAINT "meal_foods_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."meal_plans" (
  "id" bigint NOT NULL,
  "patient_id" bigint,
  "title" text DEFAULT 'Plano Alimentar'::text NOT NULL,
  "start_date" date,
  "end_date" date,
  "daily_calories" numeric(6,0),
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "strategy_type" text,
  "target_calories" numeric,
  "target_protein_g" numeric,
  "target_carbs_g" numeric,
  "target_fat_g" numeric,
  "measurement_id" bigint,
  "get_kcal" numeric(7,1),
  "workspace_id" uuid,
  CONSTRAINT "meal_plans_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."meal_preset_foods" (
  "id" bigint DEFAULT nextval('meal_preset_foods_id_seq'::regclass) NOT NULL,
  "preset_id" bigint NOT NULL,
  "food_name" text NOT NULL,
  "quantity" numeric(8,2),
  "unit" text DEFAULT 'g'::text,
  "calories" numeric(7,2),
  "protein" numeric(6,2),
  "carbs" numeric(6,2),
  "fat" numeric(6,2),
  "notes" text,
  "sort_order" smallint DEFAULT 0 NOT NULL,
  "household_measure" text,
  "measure_amount" numeric(5,2),
  "food_group" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "kcal_per_100g" numeric(8,3),
  "protein_per_100g" numeric(8,3),
  "carbs_per_100g" numeric(8,3),
  "fat_per_100g" numeric(8,3),
  CONSTRAINT "meal_preset_foods_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."meal_presets" (
  "id" bigint DEFAULT nextval('meal_presets_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "meal_name" text NOT NULL,
  "time_suggestion" text,
  "notes" text,
  "strategy" text,
  "total_kcal" numeric(7,1),
  "protein_g" numeric(6,1),
  "carbs_g" numeric(6,1),
  "fat_g" numeric(6,1),
  "is_active" boolean DEFAULT true NOT NULL,
  "source_template_id" bigint,
  "source_template_meal_id" bigint,
  "created_at" timestamp with time zone DEFAULT now(),
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  CONSTRAINT "meal_presets_pkey" PRIMARY KEY (id),
  CONSTRAINT "meal_presets_source_template_meal_id_key" UNIQUE (source_template_meal_id)
);

CREATE TABLE IF NOT EXISTS "public"."meals" (
  "id" bigint NOT NULL,
  "plan_id" bigint,
  "meal_name" text NOT NULL,
  "time_suggestion" text,
  "sort_order" integer DEFAULT 0,
  "notes" text,
  "substitution_items" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "alternative_meals" jsonb DEFAULT '[]'::jsonb,
  "workspace_id" uuid,
  CONSTRAINT "meals_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."measurements" (
  "id" bigint NOT NULL,
  "patient_id" bigint NOT NULL,
  "assessment_date" date DEFAULT CURRENT_DATE,
  "weight" numeric(5,2),
  "height" numeric(5,1),
  "waist" numeric(5,1),
  "hip" numeric(5,1),
  "arm" numeric(5,1),
  "neck" numeric(5,1),
  "body_fat" numeric(4,1),
  "lean_mass" numeric(5,2),
  "visceral_fat" numeric(4,1),
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "shoulder" double precision,
  "chest" double precision,
  "abdomen" double precision,
  "arm_relax_r" double precision,
  "arm_relax_l" double precision,
  "arm_contract_r" double precision,
  "arm_contract_l" double precision,
  "forearm_r" double precision,
  "forearm_l" double precision,
  "wrist_r" double precision,
  "wrist_l" double precision,
  "calf_r" double precision,
  "calf_l" double precision,
  "thigh_r" double precision,
  "thigh_l" double precision,
  "thigh_prox_r" double precision,
  "thigh_prox_l" double precision,
  "sf_pectoral" double precision,
  "sf_midaxillary" double precision,
  "sf_triceps" double precision,
  "sf_biceps" double precision,
  "sf_subscapular" double precision,
  "sf_suprailiac" double precision,
  "sf_abdominal" double precision,
  "sf_thigh_sf" double precision,
  "sf_calf_sf" double precision,
  "sf_protocol" text,
  "body_density" double precision,
  "biestyloid_diameter_mm" numeric,
  "biepicondylar_femur_diameter_mm" numeric,
  "four_component_reference" text,
  "workspace_id" uuid,
  CONSTRAINT "measurements_biepicondylar_femur_diameter_mm_check" CHECK (biepicondylar_femur_diameter_mm IS NULL OR biepicondylar_femur_diameter_mm >= 50::numeric AND biepicondylar_femur_diameter_mm <= 150::numeric),
  CONSTRAINT "measurements_biestyloid_diameter_mm_check" CHECK (biestyloid_diameter_mm IS NULL OR biestyloid_diameter_mm >= 30::numeric AND biestyloid_diameter_mm <= 100::numeric),
  CONSTRAINT "measurements_four_component_reference_check" CHECK (four_component_reference IS NULL OR (four_component_reference = ANY (ARRAY['M'::text, 'F'::text]))),
  CONSTRAINT "measurements_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_audit_logs" (
  "id" bigint DEFAULT nextval('patient_audit_logs_id_seq'::regclass) NOT NULL,
  "patient_id" bigint,
  "patient_name" text NOT NULL,
  "section_key" text NOT NULL,
  "section_label" text NOT NULL,
  "action" text NOT NULL,
  "entity_type" text NOT NULL,
  "entity_id" bigint,
  "summary" text NOT NULL,
  "actor_email" text,
  "changed_fields" text[] DEFAULT '{}'::text[] NOT NULL,
  "metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "workspace_id" uuid,
  CONSTRAINT "patient_audit_logs_action_check" CHECK (action = ANY (ARRAY['create'::text, 'update'::text, 'delete'::text])),
  CONSTRAINT "patient_audit_logs_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_exam_request_items" (
  "id" bigint DEFAULT nextval('patient_exam_request_items_id_seq'::regclass) NOT NULL,
  "request_id" bigint NOT NULL,
  "exam_id" bigint,
  "global_exam_id" bigint,
  "notes" text,
  "exam_name" text,
  "group_category" text,
  "unit" text,
  "ref_min" numeric(10,3),
  "ref_max" numeric(10,3),
  "target_male_min" numeric(10,3),
  "target_male_max" numeric(10,3),
  "target_female_min" numeric(10,3),
  "target_female_max" numeric(10,3),
  CONSTRAINT "patient_exam_request_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "patient_exam_request_items_request_global_exam_unique" UNIQUE (request_id, global_exam_id),
  CONSTRAINT "patient_exam_request_items_request_id_exam_id_key" UNIQUE (request_id, exam_id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_exam_requests" (
  "id" bigint DEFAULT nextval('patient_exam_requests_id_seq'::regclass) NOT NULL,
  "patient_id" bigint NOT NULL,
  "protocol_id" bigint,
  "status" text DEFAULT 'Pendente'::text NOT NULL,
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "global_protocol_id" bigint,
  "status_key" text DEFAULT 'pending'::text NOT NULL,
  "workspace_id" uuid,
  CONSTRAINT "patient_exam_requests_status_check" CHECK (status = ANY (ARRAY['Pendente'::text, 'Concluído'::text])),
  CONSTRAINT "patient_exam_requests_status_key_check" CHECK (status_key = ANY (ARRAY['pending'::text, 'completed'::text])),
  CONSTRAINT "patient_exam_requests_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_exam_results" (
  "id" bigint DEFAULT nextval('patient_exam_results_id_seq'::regclass) NOT NULL,
  "request_id" bigint NOT NULL,
  "exam_id" bigint,
  "result_value" numeric(12,4),
  "date_collected" date,
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "global_exam_id" bigint,
  CONSTRAINT "patient_exam_results_pkey" PRIMARY KEY (id),
  CONSTRAINT "patient_exam_results_request_global_exam_unique" UNIQUE (request_id, global_exam_id),
  CONSTRAINT "patient_exam_results_request_id_exam_id_key" UNIQUE (request_id, exam_id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_photos" (
  "id" bigint DEFAULT nextval('patient_photos_id_seq'::regclass) NOT NULL,
  "patient_id" bigint NOT NULL,
  "url" text,
  "label" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "workspace_id" uuid,
  "storage_bucket" text,
  "storage_path" text,
  "deletion_pending" boolean DEFAULT false NOT NULL,
  "deletion_path" text,
  CONSTRAINT "patient_photos_deletion_state_check" CHECK (NOT deletion_pending AND deletion_path IS NULL OR deletion_pending AND url IS NULL AND storage_bucket IS NULL AND storage_path IS NULL AND workspace_id IS NOT NULL AND deletion_path ~* (((('^clinical/'::text || workspace_id::text) || '/patients/'::text) || patient_id::text) || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$'::text)),
  CONSTRAINT "patient_photos_storage_metadata_pair_check" CHECK (storage_bucket IS NULL AND storage_path IS NULL OR storage_bucket = 'clinical-patient-photos'::text AND workspace_id IS NOT NULL AND url IS NULL AND storage_path ~* (((('^clinical/'::text || workspace_id::text) || '/patients/'::text) || patient_id::text) || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$'::text)),
  CONSTRAINT "patient_photos_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_portal_accounts" (
  "id" bigint DEFAULT nextval('patient_portal_accounts_id_seq'::regclass) NOT NULL,
  "patient_id" bigint NOT NULL,
  "auth_user_id" uuid,
  "login" text NOT NULL,
  "login_normalized" text NOT NULL,
  "auth_email" text NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "password_set_at" timestamp with time zone,
  "last_login_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_by" text,
  CONSTRAINT "patient_portal_accounts_pkey" PRIMARY KEY (id),
  CONSTRAINT "patient_portal_accounts_auth_email_key" UNIQUE (auth_email),
  CONSTRAINT "patient_portal_accounts_auth_user_id_key" UNIQUE (auth_user_id),
  CONSTRAINT "patient_portal_accounts_login_normalized_key" UNIQUE (login_normalized),
  CONSTRAINT "patient_portal_accounts_patient_id_key" UNIQUE (patient_id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_portal_link_identity_history" (
  "auth_user_id" uuid NOT NULL,
  "first_linked_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "patient_portal_link_identity_history_pkey" PRIMARY KEY (auth_user_id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_portal_link_invitations" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid NOT NULL,
  "patient_id" bigint NOT NULL,
  "created_by" uuid NOT NULL,
  "token_hash" text NOT NULL,
  "status" text DEFAULT 'pending'::text NOT NULL,
  "expires_at" timestamp with time zone NOT NULL,
  "accepted_by" uuid,
  "accepted_at" timestamp with time zone,
  "revoked_by" uuid,
  "revoked_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "patient_portal_link_invitations_expiry_check" CHECK (expires_at > created_at AND expires_at <= (created_at + '24:00:00'::interval)),
  CONSTRAINT "patient_portal_link_invitations_status_check" CHECK (status = 'pending'::text AND accepted_by IS NULL AND accepted_at IS NULL AND revoked_by IS NULL AND revoked_at IS NULL OR status = 'accepted'::text AND accepted_by IS NOT NULL AND accepted_at IS NOT NULL AND revoked_by IS NULL AND revoked_at IS NULL OR status = 'revoked'::text AND accepted_by IS NULL AND accepted_at IS NULL AND revoked_by IS NOT NULL AND revoked_at IS NOT NULL),
  CONSTRAINT "patient_portal_link_invitations_token_hash_check" CHECK (token_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "patient_portal_link_invitations_pkey" PRIMARY KEY (id),
  CONSTRAINT "patient_portal_link_invitations_token_hash_key" UNIQUE (token_hash)
);

CREATE TABLE IF NOT EXISTS "public"."patient_portal_settings" (
  "id" integer DEFAULT 1 NOT NULL,
  "settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_by" text,
  CONSTRAINT "patient_portal_settings_id_check" CHECK (id = 1),
  CONSTRAINT "patient_portal_settings_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_portal_workspace_links" (
  "auth_user_id" uuid NOT NULL,
  "workspace_id" uuid NOT NULL,
  "patient_id" bigint NOT NULL,
  "status" text DEFAULT 'active'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "revoked_at" timestamp with time zone,
  CONSTRAINT "patient_portal_workspace_links_status_check" CHECK (status = ANY (ARRAY['active'::text, 'revoked'::text])),
  CONSTRAINT "patient_portal_workspace_links_status_timestamp_check" CHECK (status = 'active'::text AND revoked_at IS NULL OR status = 'revoked'::text AND revoked_at IS NOT NULL),
  CONSTRAINT "patient_portal_workspace_links_pkey" PRIMARY KEY (auth_user_id, workspace_id, patient_id)
);

CREATE TABLE IF NOT EXISTS "public"."patient_reports" (
  "id" bigint DEFAULT nextval('patient_reports_id_seq'::regclass) NOT NULL,
  "patient_id" bigint NOT NULL,
  "title" text NOT NULL,
  "report_date" date DEFAULT CURRENT_DATE NOT NULL,
  "report_text" text DEFAULT ''::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "workspace_id" uuid,
  CONSTRAINT "patient_reports_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."patients" (
  "id" bigint NOT NULL,
  "name" text NOT NULL,
  "email" text,
  "phone" text,
  "birth_date" date,
  "gender" text,
  "occupation" text,
  "city" text,
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "cpf" text,
  "report_text" text,
  "workspace_id" uuid,
  "archived_at" timestamp with time zone,
  CONSTRAINT "patients_gender_check" CHECK (gender = ANY (ARRAY['M'::text, 'F'::text, 'outro'::text])),
  CONSTRAINT "patients_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."payment_logs" (
  "id" bigint DEFAULT nextval('payment_logs_id_seq'::regclass) NOT NULL,
  "created_at" timestamp with time zone DEFAULT now(),
  "payment_id" text NOT NULL,
  "customer_name" text,
  "customer_email" text,
  "product_name" text,
  "product_index" integer,
  "amount" numeric,
  "status" text DEFAULT 'approved'::text,
  "pdf_url" text,
  "customer_cpf_hash" text,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "payment_logs_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."personal_free_ebook_registrations" (
  "email_hash" text NOT NULL,
  "email_normalized" text NOT NULL,
  "recipient_name" text NOT NULL,
  "consent_purpose" text NOT NULL,
  "consent_version" text NOT NULL,
  "consented_at" timestamp with time zone NOT NULL,
  "phone" text,
  CONSTRAINT "personal_free_ebook_registrations_consent_purpose_check" CHECK (consent_purpose = 'ebook_delivery'::text),
  CONSTRAINT "personal_free_ebook_registrations_consent_version_check" CHECK (consent_version = 'ebook-delivery-v1'::text),
  CONSTRAINT "personal_free_ebook_registrations_email_hash_check" CHECK (email_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "personal_free_ebook_registrations_email_normalized_check" CHECK (email_normalized = lower(btrim(email_normalized))),
  CONSTRAINT "personal_free_ebook_registrations_phone_check" CHECK (phone IS NULL OR phone ~ '^[0-9]{10,15}$'::text),
  CONSTRAINT "personal_free_ebook_registrations_pkey" PRIMARY KEY (email_hash)
);

CREATE TABLE IF NOT EXISTS "public"."personal_free_ebook_requests" (
  "operation_id" uuid NOT NULL,
  "email_hash" text NOT NULL,
  "payload_hash" text NOT NULL,
  "consent_purpose" text NOT NULL,
  "consent_version" text NOT NULL,
  "consented_at" timestamp with time zone DEFAULT now() NOT NULL,
  "status" text NOT NULL,
  "provider_id" text,
  "reconciled_at" timestamp with time zone,
  "reconciliation_evidence" text,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "personal_free_ebook_requests_consent_purpose_check" CHECK (consent_purpose = 'ebook_delivery'::text),
  CONSTRAINT "personal_free_ebook_requests_consent_version_check" CHECK (consent_version = 'ebook-delivery-v1'::text),
  CONSTRAINT "personal_free_ebook_requests_email_hash_check" CHECK (email_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "personal_free_ebook_requests_payload_hash_check" CHECK (payload_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "personal_free_ebook_requests_status_check" CHECK (status = ANY (ARRAY['pending'::text, 'sent'::text, 'rejected'::text, 'unknown'::text])),
  CONSTRAINT "personal_free_ebook_requests_pkey" PRIMARY KEY (operation_id)
);

CREATE TABLE IF NOT EXISTS "public"."prescription_block_items" (
  "id" bigint DEFAULT nextval('prescription_block_items_id_seq'::regclass) NOT NULL,
  "block_id" bigint NOT NULL,
  "substrate_id" bigint,
  "name" text NOT NULL,
  "dose" numeric(10,3) NOT NULL,
  "unit" text DEFAULT 'mg'::text NOT NULL,
  "sort_order" smallint DEFAULT 0 NOT NULL,
  "workspace_id" uuid,
  CONSTRAINT "prescription_block_items_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."prescription_blocks" (
  "id" bigint DEFAULT nextval('prescription_blocks_id_seq'::regclass) NOT NULL,
  "prescription_id" bigint NOT NULL,
  "label" text DEFAULT 'Fórmula 1'::text NOT NULL,
  "pharmaceutical_form" text DEFAULT 'Cápsulas'::text NOT NULL,
  "posology" text,
  "sort_order" smallint DEFAULT 0 NOT NULL,
  "workspace_id" uuid,
  CONSTRAINT "prescription_blocks_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."prescriptions" (
  "id" bigint DEFAULT nextval('prescriptions_id_seq'::regclass) NOT NULL,
  "patient_id" bigint NOT NULL,
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "workspace_id" uuid,
  CONSTRAINT "prescriptions_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."protocol_exams" (
  "id" bigint DEFAULT nextval('protocol_exams_id_seq'::regclass) NOT NULL,
  "protocol_id" bigint NOT NULL,
  "exam_id" bigint NOT NULL,
  "sort_order" smallint DEFAULT 0 NOT NULL,
  CONSTRAINT "protocol_exams_pkey" PRIMARY KEY (id),
  CONSTRAINT "protocol_exams_protocol_id_exam_id_key" UNIQUE (protocol_id, exam_id)
);

CREATE TABLE IF NOT EXISTS "public"."public_booking_checkout_capabilities" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid,
  "booking_group_id" text NOT NULL,
  "capability_hash" text NOT NULL,
  "expires_at" timestamp with time zone NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "payment_intent_id" uuid,
  "guard_version" bigint DEFAULT 0 NOT NULL,
  CONSTRAINT "public_booking_checkout_capabilities_group_check" CHECK (char_length(btrim(booking_group_id)) >= 8 AND char_length(btrim(booking_group_id)) <= 120),
  CONSTRAINT "public_booking_checkout_capabilities_hash_check" CHECK (capability_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "public_booking_checkout_capabilities_pkey" PRIMARY KEY (id),
  CONSTRAINT "public_booking_checkout_capabilities_hash_key" UNIQUE (capability_hash)
);

CREATE TABLE IF NOT EXISTS "public"."public_booking_entitlements" (
  "payment_id" text NOT NULL,
  "token_hash" text NOT NULL,
  "customer_email" text NOT NULL,
  "customer_cpf_hash" text NOT NULL,
  "issued_at" timestamp with time zone DEFAULT now() NOT NULL,
  "consumed_at" timestamp with time zone,
  "booking_group_id" text,
  CONSTRAINT "public_booking_entitlements_customer_cpf_hash_check" CHECK (customer_cpf_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "public_booking_entitlements_token_hash_check" CHECK (token_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "public_booking_entitlements_pkey" PRIMARY KEY (payment_id),
  CONSTRAINT "public_booking_entitlements_booking_group_id_key" UNIQUE (booking_group_id),
  CONSTRAINT "public_booking_entitlements_token_hash_key" UNIQUE (token_hash)
);

CREATE TABLE IF NOT EXISTS "public"."public_request_rate_limits" (
  "id" bigint DEFAULT nextval('public_request_rate_limits_id_seq'::regclass) NOT NULL,
  "endpoint" text NOT NULL,
  "fingerprint_hash" text NOT NULL,
  "bucket_start" timestamp with time zone NOT NULL,
  "hit_count" integer DEFAULT 1 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "public_request_rate_limits_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."ready_formulas" (
  "id" bigint DEFAULT nextval('ready_formulas_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "objective" text DEFAULT 'Geral'::text NOT NULL,
  "posology" text,
  "pharmaceutical_form" text DEFAULT 'Cápsulas'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "ready_formulas_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."site_content" (
  "id" integer DEFAULT 1 NOT NULL,
  "content" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now(),
  CONSTRAINT "single_row" CHECK (id = 1),
  CONSTRAINT "site_content_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."smart_substitutions" (
  "id" bigint DEFAULT nextval('smart_substitutions_id_seq'::regclass) NOT NULL,
  "reference_food_name" text NOT NULL,
  "ref_amount" numeric(10,3) NOT NULL,
  "substitute_food_name" text NOT NULL,
  "sub_amount" numeric(10,3) NOT NULL,
  "category" text DEFAULT 'Geral'::text NOT NULL,
  "criteria" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "smart_substitutions_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."substrates" (
  "id" bigint DEFAULT nextval('substrates_id_seq'::regclass) NOT NULL,
  "name" text NOT NULL,
  "category" text DEFAULT 'Outros'::text NOT NULL,
  "min_dose" numeric(10,3),
  "ideal_dose" numeric(10,3),
  "max_dose" numeric(10,3),
  "unit" text DEFAULT 'mg'::text NOT NULL,
  "purpose" text,
  "interactions" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "substrates_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_exercise_catalog" (
  "id" bigint NOT NULL,
  "workspace_id" uuid,
  "name" text NOT NULL,
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  "category" text,
  "equipment" text DEFAULT ''::text NOT NULL,
  "instructions" text DEFAULT ''::text NOT NULL,
  "demo_url" text DEFAULT ''::text NOT NULL,
  "created_by" uuid DEFAULT auth.uid(),
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workout_exercise_catalog_name_check" CHECK (char_length(btrim(name)) >= 1 AND char_length(btrim(name)) <= 160),
  CONSTRAINT "workout_exercise_catalog_search_aliases_check" CHECK (array_position(search_aliases, NULL::text) IS NULL),
  CONSTRAINT "workout_exercise_catalog_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_exercise_favorites" (
  "workspace_id" uuid NOT NULL,
  "user_id" uuid DEFAULT auth.uid() NOT NULL,
  "exercise_id" bigint NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workout_exercise_favorites_pkey" PRIMARY KEY (workspace_id, user_id, exercise_id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_exercise_logs" (
  "id" bigint NOT NULL,
  "session_log_id" bigint NOT NULL,
  "exercise_id" bigint NOT NULL,
  "exercise_name" text NOT NULL,
  "load_used" text DEFAULT ''::text NOT NULL,
  "notes" text DEFAULT ''::text NOT NULL,
  CONSTRAINT "workout_exercise_logs_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_exercise_presets" (
  "id" bigint NOT NULL,
  "workspace_id" uuid NOT NULL,
  "catalog_exercise_id" bigint,
  "name" text NOT NULL,
  "search_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  "sets" text DEFAULT ''::text NOT NULL,
  "repetitions" text DEFAULT ''::text NOT NULL,
  "reference_load" text DEFAULT ''::text NOT NULL,
  "rest" text DEFAULT ''::text NOT NULL,
  "instructions" text DEFAULT ''::text NOT NULL,
  "demo_url" text DEFAULT ''::text NOT NULL,
  "created_by" uuid DEFAULT auth.uid(),
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "archived_at" timestamp with time zone,
  CONSTRAINT "workout_exercise_presets_name_check" CHECK (char_length(btrim(name)) >= 1 AND char_length(btrim(name)) <= 160),
  CONSTRAINT "workout_exercise_presets_search_aliases_check" CHECK (array_position(search_aliases, NULL::text) IS NULL),
  CONSTRAINT "workout_exercise_presets_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_library_audit_logs" (
  "id" bigint NOT NULL,
  "workspace_id" uuid,
  "actor_id" uuid,
  "actor_email" text,
  "action" text NOT NULL,
  "entity_type" text NOT NULL,
  "entity_id" bigint NOT NULL,
  "changed_fields" text[] DEFAULT '{}'::text[] NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workout_library_audit_logs_action_check" CHECK (action = ANY (ARRAY['create'::text, 'update'::text, 'delete'::text])),
  CONSTRAINT "workout_library_audit_logs_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_plan_exercises" (
  "id" bigint NOT NULL,
  "session_id" bigint NOT NULL,
  "workspace_id" uuid,
  "name" text NOT NULL,
  "sets" text DEFAULT ''::text NOT NULL,
  "repetitions" text DEFAULT ''::text NOT NULL,
  "reference_load" text DEFAULT ''::text NOT NULL,
  "rest" text DEFAULT ''::text NOT NULL,
  "instructions" text DEFAULT ''::text NOT NULL,
  "demo_url" text DEFAULT ''::text NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "workout_plan_exercises_name_check" CHECK (char_length(btrim(name)) >= 1 AND char_length(btrim(name)) <= 160),
  CONSTRAINT "workout_plan_exercises_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_plan_exercises_workspace_id_id_key" UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_plan_versions" (
  "id" bigint NOT NULL,
  "workout_plan_id" bigint NOT NULL,
  "workspace_id" uuid,
  "title" text NOT NULL,
  "goal" text DEFAULT ''::text NOT NULL,
  "frequency" text DEFAULT ''::text NOT NULL,
  "valid_from" date,
  "valid_until" date,
  "general_notes" text DEFAULT ''::text NOT NULL,
  "status" text DEFAULT 'draft'::text NOT NULL,
  "version" integer NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "published_at" timestamp with time zone,
  "parent_version_id" bigint,
  "origin_type" text DEFAULT 'manual'::text NOT NULL,
  "source_preset_version_id" bigint,
  "revision" bigint DEFAULT 0 NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workout_plan_versions_origin_type_check" CHECK (origin_type = ANY (ARRAY['manual'::text, 'preset'::text, 'version_copy'::text])),
  CONSTRAINT "workout_plan_versions_preset_origin_check" CHECK (origin_type <> 'preset'::text OR source_preset_version_id IS NOT NULL),
  CONSTRAINT "workout_plan_versions_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text])),
  CONSTRAINT "workout_plan_versions_title_check" CHECK (char_length(btrim(title)) >= 1 AND char_length(btrim(title)) <= 160),
  CONSTRAINT "workout_plan_versions_version_check" CHECK (version > 0),
  CONSTRAINT "workout_plan_versions_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_plan_versions_workout_plan_id_version_key" UNIQUE (workout_plan_id, version),
  CONSTRAINT "workout_plan_versions_workspace_id_id_key" UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_plans" (
  "id" bigint NOT NULL,
  "patient_id" bigint NOT NULL,
  "workspace_id" uuid,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workout_plans_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_plans_workspace_id_id_key" UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_preset_exercises" (
  "id" bigint NOT NULL,
  "workspace_id" uuid NOT NULL,
  "session_id" bigint NOT NULL,
  "catalog_exercise_id" bigint,
  "name" text NOT NULL,
  "sets" text DEFAULT ''::text NOT NULL,
  "repetitions" text DEFAULT ''::text NOT NULL,
  "reference_load" text DEFAULT ''::text NOT NULL,
  "rest" text DEFAULT ''::text NOT NULL,
  "instructions" text DEFAULT ''::text NOT NULL,
  "demo_url" text DEFAULT ''::text NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "workout_preset_exercises_name_check" CHECK (char_length(btrim(name)) >= 1 AND char_length(btrim(name)) <= 160),
  CONSTRAINT "workout_preset_exercises_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_preset_exercises_workspace_id_id_key" UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_preset_favorites" (
  "workspace_id" uuid NOT NULL,
  "user_id" uuid DEFAULT auth.uid() NOT NULL,
  "preset_id" bigint NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workout_preset_favorites_pkey" PRIMARY KEY (workspace_id, user_id, preset_id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_preset_sessions" (
  "id" bigint NOT NULL,
  "workspace_id" uuid NOT NULL,
  "version_id" bigint NOT NULL,
  "title" text NOT NULL,
  "notes" text DEFAULT ''::text NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "workout_preset_sessions_title_check" CHECK (char_length(btrim(title)) >= 1 AND char_length(btrim(title)) <= 120),
  CONSTRAINT "workout_preset_sessions_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_preset_sessions_workspace_id_id_key" UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_preset_versions" (
  "id" bigint NOT NULL,
  "workspace_id" uuid NOT NULL,
  "preset_id" bigint NOT NULL,
  "version" integer NOT NULL,
  "parent_version_id" bigint,
  "source_plan_version_id" bigint,
  "title" text NOT NULL,
  "goal" text DEFAULT ''::text NOT NULL,
  "frequency" text DEFAULT ''::text NOT NULL,
  "valid_from" date,
  "valid_until" date,
  "general_notes" text DEFAULT ''::text NOT NULL,
  "status" text DEFAULT 'draft'::text NOT NULL,
  "created_by" uuid DEFAULT auth.uid(),
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "published_at" timestamp with time zone,
  CONSTRAINT "workout_preset_versions_check" CHECK (parent_version_id IS NULL OR parent_version_id <> id),
  CONSTRAINT "workout_preset_versions_check1" CHECK (valid_until IS NULL OR valid_from IS NULL OR valid_until >= valid_from),
  CONSTRAINT "workout_preset_versions_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text])),
  CONSTRAINT "workout_preset_versions_title_check" CHECK (char_length(btrim(title)) >= 1 AND char_length(btrim(title)) <= 160),
  CONSTRAINT "workout_preset_versions_version_check" CHECK (version > 0),
  CONSTRAINT "workout_preset_versions_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_preset_versions_preset_id_version_key" UNIQUE (preset_id, version),
  CONSTRAINT "workout_preset_versions_workspace_id_id_key" UNIQUE (workspace_id, id),
  CONSTRAINT "workout_preset_versions_workspace_id_preset_id_id_key" UNIQUE (workspace_id, preset_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_presets" (
  "id" bigint NOT NULL,
  "workspace_id" uuid NOT NULL,
  "name" text NOT NULL,
  "description" text DEFAULT ''::text NOT NULL,
  "created_by" uuid DEFAULT auth.uid(),
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "archived_at" timestamp with time zone,
  CONSTRAINT "workout_presets_name_check" CHECK (char_length(btrim(name)) >= 1 AND char_length(btrim(name)) <= 160),
  CONSTRAINT "workout_presets_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_presets_workspace_id_id_key" UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_session_logs" (
  "id" bigint NOT NULL,
  "version_id" bigint NOT NULL,
  "workout_session_id" bigint NOT NULL,
  "patient_id" bigint NOT NULL,
  "workspace_id" uuid,
  "auth_user_id" uuid DEFAULT auth.uid() NOT NULL,
  "performed_at" timestamp with time zone DEFAULT now() NOT NULL,
  "perceived_difficulty" smallint,
  "notes" text DEFAULT ''::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "request_id" uuid,
  "request_fingerprint" text,
  CONSTRAINT "workout_session_logs_perceived_difficulty_check" CHECK (perceived_difficulty >= 1 AND perceived_difficulty <= 10),
  CONSTRAINT "workout_session_logs_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workout_sessions" (
  "id" bigint NOT NULL,
  "version_id" bigint NOT NULL,
  "workspace_id" uuid,
  "title" text NOT NULL,
  "notes" text DEFAULT ''::text NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "workout_sessions_title_check" CHECK (char_length(btrim(title)) >= 1 AND char_length(btrim(title)) <= 120),
  CONSTRAINT "workout_sessions_pkey" PRIMARY KEY (id),
  CONSTRAINT "workout_sessions_version_id_id_key" UNIQUE (version_id, id),
  CONSTRAINT "workout_sessions_workspace_id_id_key" UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_booking_availability" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid NOT NULL,
  "day_of_week" integer NOT NULL,
  "start_time" time without time zone NOT NULL,
  "end_time" time without time zone NOT NULL,
  "active" boolean DEFAULT true NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "workspace_booking_availability_day_of_week_check" CHECK (day_of_week >= 0 AND day_of_week <= 6),
  CONSTRAINT "workspace_booking_availability_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_booking_blocked_dates" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid NOT NULL,
  "blocked_date" date NOT NULL,
  "reason" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_booking_blocked_dates_pkey" PRIMARY KEY (id),
  CONSTRAINT "workspace_booking_blocked_dates_workspace_id_blocked_date_key" UNIQUE (workspace_id, blocked_date)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_booking_services" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "price_cents" integer NOT NULL,
  "duration_min" integer DEFAULT 60 NOT NULL,
  "active" boolean DEFAULT true NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_booking_services_duration_min_check" CHECK (duration_min > 0),
  CONSTRAINT "workspace_booking_services_price_cents_check" CHECK (price_cents > 0),
  CONSTRAINT "workspace_booking_services_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_booking_settings" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid NOT NULL,
  "slug" text NOT NULL,
  "pix_key" text,
  "pix_key_type" text DEFAULT 'cpf'::text NOT NULL,
  "active" boolean DEFAULT false NOT NULL,
  "presentation_name" text,
  "bio" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "buffer_minutes" integer DEFAULT 0 NOT NULL,
  "min_notice_hours" integer DEFAULT 2 NOT NULL,
  "max_advance_days" integer DEFAULT 60 NOT NULL,
  "slot_interval_min" integer DEFAULT 30 NOT NULL,
  CONSTRAINT "workspace_booking_settings_pkey" PRIMARY KEY (id),
  CONSTRAINT "workspace_booking_settings_slug_key" UNIQUE (slug),
  CONSTRAINT "workspace_booking_settings_workspace_id_key" UNIQUE (workspace_id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_bookings" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "workspace_id" uuid NOT NULL,
  "service_id" uuid NOT NULL,
  "patient_name" text NOT NULL,
  "patient_email" text NOT NULL,
  "patient_phone" text,
  "booking_date" date NOT NULL,
  "booking_time" time without time zone NOT NULL,
  "status" text DEFAULT 'pending_payment'::text NOT NULL,
  "mp_payment_id" text,
  "mp_payment_status" text,
  "total_amount_cents" integer NOT NULL,
  "platform_fee_cents" integer NOT NULL,
  "repasse_amount_cents" integer NOT NULL,
  "repasse_status" text DEFAULT 'pending'::text NOT NULL,
  "repasse_transfer_id" text,
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "service_duration_min" integer DEFAULT 60 NOT NULL,
  CONSTRAINT "workspace_bookings_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_consultations" (
  "id" bigint DEFAULT nextval('workspace_consultations_id_seq'::regclass) NOT NULL,
  "workspace_id" uuid NOT NULL,
  "patient_id" integer NOT NULL,
  "consulted_at" date DEFAULT CURRENT_DATE NOT NULL,
  "type" text DEFAULT 'retorno'::text NOT NULL,
  "status" text DEFAULT 'realizada'::text NOT NULL,
  "duration_min" integer,
  "notes" text,
  "private_notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_consultations_duration_min_check" CHECK (duration_min IS NULL OR duration_min > 0),
  CONSTRAINT "workspace_consultations_status_check" CHECK (status = ANY (ARRAY['agendada'::text, 'realizada'::text, 'cancelada'::text])),
  CONSTRAINT "workspace_consultations_type_check" CHECK (type = ANY (ARRAY['inicial'::text, 'retorno'::text, 'avaliacao'::text, 'outro'::text])),
  CONSTRAINT "workspace_consultations_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_dietary_recalls" (
  "id" bigint DEFAULT nextval('workspace_dietary_recalls_id_seq'::regclass) NOT NULL,
  "workspace_id" uuid NOT NULL,
  "patient_id" integer NOT NULL,
  "recall_date" date DEFAULT CURRENT_DATE NOT NULL,
  "meals" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "total_kcal" numeric(8,1),
  "total_protein_g" numeric(8,1),
  "total_carbs_g" numeric(8,1),
  "total_fat_g" numeric(8,1),
  "notes" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_dietary_recalls_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_invitations" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "invited_email" text NOT NULL,
  "workspace_name" text NOT NULL,
  "token_hash" text NOT NULL,
  "status" text DEFAULT 'pending'::text NOT NULL,
  "expires_at" timestamp with time zone NOT NULL,
  "accepted_by" uuid,
  "accepted_at" timestamp with time zone,
  "workspace_id" uuid,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_invitations_check" CHECK (status = 'accepted'::text AND accepted_by IS NOT NULL AND accepted_at IS NOT NULL AND workspace_id IS NOT NULL OR status <> 'accepted'::text AND accepted_by IS NULL AND accepted_at IS NULL AND workspace_id IS NULL),
  CONSTRAINT "workspace_invitations_invited_email_check" CHECK (invited_email = lower(btrim(invited_email)) AND invited_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'::text),
  CONSTRAINT "workspace_invitations_status_check" CHECK (status = ANY (ARRAY['pending'::text, 'accepted'::text, 'revoked'::text])),
  CONSTRAINT "workspace_invitations_token_hash_check" CHECK (token_hash ~ '^[a-f0-9]{64}$'::text),
  CONSTRAINT "workspace_invitations_workspace_name_check" CHECK (char_length(btrim(workspace_name)) >= 1 AND char_length(btrim(workspace_name)) <= 120),
  CONSTRAINT "workspace_invitations_pkey" PRIMARY KEY (id),
  CONSTRAINT "workspace_invitations_token_hash_key" UNIQUE (token_hash)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_members" (
  "workspace_id" uuid NOT NULL,
  "user_id" uuid NOT NULL,
  "role" text NOT NULL,
  "status" text DEFAULT 'active'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_members_role_check" CHECK (role = ANY (ARRAY['owner'::text, 'nutritionist'::text, 'assistant'::text])),
  CONSTRAINT "workspace_members_status_check" CHECK (status = ANY (ARRAY['invited'::text, 'active'::text, 'suspended'::text])),
  CONSTRAINT "workspace_members_pkey" PRIMARY KEY (workspace_id, user_id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_subscriptions" (
  "workspace_id" uuid NOT NULL,
  "plan" text DEFAULT 'starter'::text NOT NULL,
  "status" text DEFAULT 'trialing'::text NOT NULL,
  "trial_ends_at" timestamp with time zone NOT NULL,
  "mp_preapproval_id" text,
  "mp_customer_email" text,
  "next_payment_date" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_subscriptions_plan_check" CHECK (plan = 'starter'::text),
  CONSTRAINT "workspace_subscriptions_status_check" CHECK (status = ANY (ARRAY['trialing'::text, 'active'::text, 'past_due'::text, 'canceled'::text, 'suspended'::text])),
  CONSTRAINT "workspace_subscriptions_pkey" PRIMARY KEY (workspace_id),
  CONSTRAINT "workspace_subscriptions_mp_preapproval_id_key" UNIQUE (mp_preapproval_id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_training_exercises" (
  "id" integer DEFAULT nextval('workspace_training_exercises_id_seq'::regclass) NOT NULL,
  "workspace_id" uuid NOT NULL,
  "plan_id" integer NOT NULL,
  "day_label" text DEFAULT 'A'::text NOT NULL,
  "exercise_name" text NOT NULL,
  "sets" smallint,
  "reps" text,
  "load_kg" numeric(6,2),
  "rest_seconds" smallint,
  "notes" text,
  "position" smallint DEFAULT 0 NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "workspace_training_exercises_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workspace_training_plans" (
  "id" integer DEFAULT nextval('workspace_training_plans_id_seq'::regclass) NOT NULL,
  "workspace_id" uuid NOT NULL,
  "patient_id" integer NOT NULL,
  "name" text NOT NULL,
  "goal" text,
  "frequency_per_week" smallint,
  "duration_weeks" smallint,
  "notes" text,
  "status" text DEFAULT 'active'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "published_workout_plan_id" bigint,
  "published_at" timestamp with time zone,
  CONSTRAINT "workspace_training_plans_frequency_per_week_check" CHECK (frequency_per_week >= 1 AND frequency_per_week <= 7),
  CONSTRAINT "workspace_training_plans_goal_check" CHECK (goal = ANY (ARRAY['hipertrofia'::text, 'emagrecimento'::text, 'condicionamento'::text, 'saude'::text, 'forca'::text, 'reabilitacao'::text, 'outro'::text])),
  CONSTRAINT "workspace_training_plans_status_check" CHECK (status = ANY (ARRAY['active'::text, 'paused'::text, 'completed'::text])),
  CONSTRAINT "workspace_training_plans_pkey" PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "public"."workspaces" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "display_name" text,
  "crn" text,
  "specialty" text,
  "bio" text,
  "portal_accent" text,
  "portal_welcome_msg" text,
  "portal_tabs" jsonb DEFAULT '["plano", "treinos", "consultas", "documentos"]'::jsonb NOT NULL,
  "signature_path" text,
  CONSTRAINT "workspaces_bio_check" CHECK (char_length(btrim(bio)) <= 500),
  CONSTRAINT "workspaces_crn_check" CHECK (char_length(btrim(crn)) <= 20),
  CONSTRAINT "workspaces_display_name_check" CHECK (char_length(btrim(display_name)) <= 80),
  CONSTRAINT "workspaces_name_check" CHECK (char_length(btrim(name)) >= 1 AND char_length(btrim(name)) <= 120),
  CONSTRAINT "workspaces_portal_accent_check" CHECK (portal_accent ~ '^#[0-9a-fA-F]{6}$'::text),
  CONSTRAINT "workspaces_portal_welcome_msg_check" CHECK (char_length(btrim(portal_welcome_msg)) <= 300),
  CONSTRAINT "workspaces_signature_path_shape_check" CHECK (signature_path IS NULL OR signature_path ~* (('^signatures/'::text || id::text) || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpe?g|webp)$'::text)),
  CONSTRAINT "workspaces_specialty_check" CHECK (char_length(btrim(specialty)) <= 80),
  CONSTRAINT "workspaces_pkey" PRIMARY KEY (id)
);

-- ================================================================
-- SEQUENCE OWNERSHIP
-- ================================================================
ALTER SEQUENCE "public"."availability_slots_id_seq" OWNED BY "public"."availability_slots"."id";
ALTER SEQUENCE "public"."bookings_id_seq" OWNED BY "public"."bookings"."id";
ALTER SEQUENCE "public"."catalog_alias_audit_logs_id_seq" OWNED BY "public"."catalog_alias_audit_logs"."id";
ALTER SEQUENCE "public"."consultation_records_id_seq" OWNED BY "public"."consultation_records"."id";
ALTER SEQUENCE "public"."diet_template_foods_id_seq" OWNED BY "public"."diet_template_foods"."id";
ALTER SEQUENCE "public"."diet_template_meals_id_seq" OWNED BY "public"."diet_template_meals"."id";
ALTER SEQUENCE "public"."diet_templates_id_seq" OWNED BY "public"."diet_templates"."id";
ALTER SEQUENCE "public"."exam_protocols_id_seq" OWNED BY "public"."exam_protocols"."id";
ALTER SEQUENCE "public"."exams_catalog_id_seq" OWNED BY "public"."exams_catalog"."id";
ALTER SEQUENCE "public"."foods_id_seq" OWNED BY "public"."foods"."id";
ALTER SEQUENCE "public"."formula_items_id_seq" OWNED BY "public"."formula_items"."id";
ALTER SEQUENCE "public"."global_exam_protocols_id_seq" OWNED BY "public"."global_exam_protocols"."id";
ALTER SEQUENCE "public"."global_exams_catalog_id_seq" OWNED BY "public"."global_exams_catalog"."id";
ALTER SEQUENCE "public"."lab_exams_id_seq" OWNED BY "public"."lab_exams"."id";
ALTER SEQUENCE "public"."lab_results_id_seq" OWNED BY "public"."lab_results"."id";
ALTER SEQUENCE "public"."leads_id_seq" OWNED BY "public"."leads"."id";
ALTER SEQUENCE "public"."master_foods_id_seq" OWNED BY "public"."master_foods"."id";
ALTER SEQUENCE "public"."meal_preset_foods_id_seq" OWNED BY "public"."meal_preset_foods"."id";
ALTER SEQUENCE "public"."meal_presets_id_seq" OWNED BY "public"."meal_presets"."id";
ALTER SEQUENCE "public"."patient_audit_logs_id_seq" OWNED BY "public"."patient_audit_logs"."id";
ALTER SEQUENCE "public"."patient_exam_request_items_id_seq" OWNED BY "public"."patient_exam_request_items"."id";
ALTER SEQUENCE "public"."patient_exam_requests_id_seq" OWNED BY "public"."patient_exam_requests"."id";
ALTER SEQUENCE "public"."patient_exam_results_id_seq" OWNED BY "public"."patient_exam_results"."id";
ALTER SEQUENCE "public"."patient_photos_id_seq" OWNED BY "public"."patient_photos"."id";
ALTER SEQUENCE "public"."patient_portal_accounts_id_seq" OWNED BY "public"."patient_portal_accounts"."id";
ALTER SEQUENCE "public"."patient_reports_id_seq" OWNED BY "public"."patient_reports"."id";
ALTER SEQUENCE "public"."payment_logs_id_seq" OWNED BY "public"."payment_logs"."id";
ALTER SEQUENCE "public"."prescription_block_items_id_seq" OWNED BY "public"."prescription_block_items"."id";
ALTER SEQUENCE "public"."prescription_blocks_id_seq" OWNED BY "public"."prescription_blocks"."id";
ALTER SEQUENCE "public"."prescriptions_id_seq" OWNED BY "public"."prescriptions"."id";
ALTER SEQUENCE "public"."protocol_exams_id_seq" OWNED BY "public"."protocol_exams"."id";
ALTER SEQUENCE "public"."public_request_rate_limits_id_seq" OWNED BY "public"."public_request_rate_limits"."id";
ALTER SEQUENCE "public"."ready_formulas_id_seq" OWNED BY "public"."ready_formulas"."id";
ALTER SEQUENCE "public"."smart_substitutions_id_seq" OWNED BY "public"."smart_substitutions"."id";
ALTER SEQUENCE "public"."substrates_id_seq" OWNED BY "public"."substrates"."id";
ALTER SEQUENCE "public"."workspace_consultations_id_seq" OWNED BY "public"."workspace_consultations"."id";
ALTER SEQUENCE "public"."workspace_dietary_recalls_id_seq" OWNED BY "public"."workspace_dietary_recalls"."id";
ALTER SEQUENCE "public"."workspace_training_exercises_id_seq" OWNED BY "public"."workspace_training_exercises"."id";
ALTER SEQUENCE "public"."workspace_training_plans_id_seq" OWNED BY "public"."workspace_training_plans"."id";

-- ================================================================
-- INDEXES (public)
-- ================================================================
CREATE UNIQUE INDEX IF NOT EXISTS anamnesis_patient_id_key ON public.anamnesis USING btree (patient_id);
CREATE INDEX IF NOT EXISTS anamnesis_workspace_patient_idx ON public.anamnesis USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS uniq_slot_online ON public.availability_slots USING btree (date, start_time, type) WHERE (type = 'online'::text);
CREATE UNIQUE INDEX IF NOT EXISTS uniq_slot_presencial ON public.availability_slots USING btree (date, start_time, type, city) WHERE (type = 'presencial'::text);
CREATE UNIQUE INDEX IF NOT EXISTS blog_posts_slug_key ON public.blog_posts USING btree (slug);
CREATE UNIQUE INDEX IF NOT EXISTS bookings_workspace_group_session_uidx ON public.bookings USING btree (workspace_id, booking_group_id, session_number) WHERE (workspace_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS bookings_workspace_id_id_key ON public.bookings USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS bookings_workspace_patient_idx ON public.bookings USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS idx_bookings_client_cpf ON public.bookings USING btree (client_cpf);
CREATE INDEX IF NOT EXISTS idx_bookings_patient_id ON public.bookings USING btree (patient_id);
CREATE INDEX IF NOT EXISTS idx_bookings_payment_status ON public.bookings USING btree (payment_status);
CREATE UNIQUE INDEX IF NOT EXISTS uniq_confirmed_booking_slot_legacy ON public.bookings USING btree (appointment_date, appointment_time, type) WHERE ((status = 'confirmed'::text) AND (workspace_id IS NULL));
CREATE UNIQUE INDEX IF NOT EXISTS uniq_confirmed_booking_slot_workspace ON public.bookings USING btree (workspace_id, appointment_date, appointment_time, type) WHERE ((status = 'confirmed'::text) AND (workspace_id IS NOT NULL));
CREATE INDEX IF NOT EXISTS idx_catalog_alias_audit_changed_at ON public.catalog_alias_audit_logs USING btree (changed_at DESC);
CREATE INDEX IF NOT EXISTS idx_catalog_alias_audit_record ON public.catalog_alias_audit_logs USING btree (catalog_table, record_id, changed_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS consultation_payment_intents_legacy_active_group_uidx ON public.consultation_payment_intents USING btree (booking_group_id) WHERE ((workspace_id IS NULL) AND (status = ANY (ARRAY['creating'::text, 'pending'::text, 'reconciliation_required'::text])));
CREATE UNIQUE INDEX IF NOT EXISTS consultation_payment_intents_legacy_idempotency_uidx ON public.consultation_payment_intents USING btree (idempotency_key) WHERE (workspace_id IS NULL);
CREATE UNIQUE INDEX IF NOT EXISTS consultation_payment_intents_provider_payment_id_key ON public.consultation_payment_intents USING btree (provider_payment_id);
CREATE UNIQUE INDEX IF NOT EXISTS consultation_payment_intents_workspace_active_group_uidx ON public.consultation_payment_intents USING btree (workspace_id, booking_group_id) WHERE ((workspace_id IS NOT NULL) AND (status = ANY (ARRAY['creating'::text, 'pending'::text, 'reconciliation_required'::text])));
CREATE UNIQUE INDEX IF NOT EXISTS consultation_payment_intents_workspace_idempotency_uidx ON public.consultation_payment_intents USING btree (workspace_id, idempotency_key) WHERE (workspace_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS consultation_provider_observa_provider_event_key_hash_obser_key ON public.consultation_provider_observations USING btree (provider_event_key_hash, observation_fingerprint);
CREATE UNIQUE INDEX IF NOT EXISTS consultation_records_booking_id_uidx ON public.consultation_records USING btree (booking_id) WHERE (booking_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS consultation_records_workspace_booking_idx ON public.consultation_records USING btree (workspace_id, booking_id);
CREATE INDEX IF NOT EXISTS idx_dtm_substitution_of ON public.diet_template_meals USING btree (is_substitution_of);
CREATE INDEX IF NOT EXISTS diet_templates_workspace_id_idx ON public.diet_templates USING btree (workspace_id);
CREATE UNIQUE INDEX IF NOT EXISTS foods_name_key ON public.foods USING btree (name);
CREATE UNIQUE INDEX IF NOT EXISTS formula_items_formula_id_substrate_id_key ON public.formula_items USING btree (formula_id, substrate_id);
CREATE INDEX IF NOT EXISTS idx_exam_catalog_category ON public.global_exams_catalog USING btree (category);
CREATE INDEX IF NOT EXISTS idx_exam_catalog_name ON public.global_exams_catalog USING btree (lower(name));
CREATE INDEX IF NOT EXISTS idx_global_protocol_items_sort ON public.global_protocol_items USING btree (protocol_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_lab_exams_patient ON public.lab_exams USING btree (patient_id, exam_date DESC);
CREATE INDEX IF NOT EXISTS idx_lab_results_exam ON public.lab_results USING btree (exam_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_email ON public.leads USING btree (email);
CREATE INDEX IF NOT EXISTS idx_master_foods_lower_name ON public.master_foods USING btree (lower(name));
CREATE UNIQUE INDEX IF NOT EXISTS idx_master_foods_name_key ON public.master_foods USING btree (name_key);
CREATE INDEX IF NOT EXISTS idx_master_foods_source ON public.master_foods USING btree (source);
CREATE UNIQUE INDEX IF NOT EXISTS master_foods_name_key ON public.master_foods USING btree (name);
CREATE INDEX IF NOT EXISTS meal_foods_workspace_meal_idx ON public.meal_foods USING btree (workspace_id, meal_id) WHERE (workspace_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS meal_plans_workspace_id_id_key ON public.meal_plans USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS meal_plans_workspace_patient_idx ON public.meal_plans USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS idx_meal_preset_foods_preset_id ON public.meal_preset_foods USING btree (preset_id);
CREATE INDEX IF NOT EXISTS idx_meal_presets_name ON public.meal_presets USING btree (name);
CREATE UNIQUE INDEX IF NOT EXISTS meal_presets_source_template_meal_id_key ON public.meal_presets USING btree (source_template_meal_id);
CREATE UNIQUE INDEX IF NOT EXISTS meals_workspace_id_id_key ON public.meals USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS meals_workspace_plan_idx ON public.meals USING btree (workspace_id, plan_id) WHERE (workspace_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS measurements_workspace_patient_id_key ON public.measurements USING btree (workspace_id, patient_id, id);
CREATE INDEX IF NOT EXISTS measurements_workspace_patient_idx ON public.measurements USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS idx_patient_audit_logs_created_at ON public.patient_audit_logs USING btree (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_patient_audit_logs_patient_created ON public.patient_audit_logs USING btree (patient_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_patient_audit_logs_section_created ON public.patient_audit_logs USING btree (section_key, created_at DESC);
CREATE INDEX IF NOT EXISTS patient_audit_logs_workspace_patient_idx ON public.patient_audit_logs USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS idx_patient_exam_request_items_global_exam ON public.patient_exam_request_items USING btree (global_exam_id);
CREATE UNIQUE INDEX IF NOT EXISTS patient_exam_request_items_request_global_exam_unique ON public.patient_exam_request_items USING btree (request_id, global_exam_id);
CREATE UNIQUE INDEX IF NOT EXISTS patient_exam_request_items_request_id_exam_id_key ON public.patient_exam_request_items USING btree (request_id, exam_id);
CREATE INDEX IF NOT EXISTS idx_patient_exam_requests_global_protocol ON public.patient_exam_requests USING btree (global_protocol_id);
CREATE INDEX IF NOT EXISTS patient_exam_requests_workspace_patient_idx ON public.patient_exam_requests USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS idx_patient_exam_results_global_exam ON public.patient_exam_results USING btree (global_exam_id);
CREATE UNIQUE INDEX IF NOT EXISTS patient_exam_results_request_global_exam_unique ON public.patient_exam_results USING btree (request_id, global_exam_id);
CREATE UNIQUE INDEX IF NOT EXISTS patient_exam_results_request_id_exam_id_key ON public.patient_exam_results USING btree (request_id, exam_id);
CREATE INDEX IF NOT EXISTS patient_photos_workspace_patient_idx ON public.patient_photos USING btree (workspace_id, patient_id);
CREATE UNIQUE INDEX IF NOT EXISTS patient_portal_accounts_auth_email_key ON public.patient_portal_accounts USING btree (auth_email);
CREATE UNIQUE INDEX IF NOT EXISTS patient_portal_accounts_auth_user_id_key ON public.patient_portal_accounts USING btree (auth_user_id);
CREATE UNIQUE INDEX IF NOT EXISTS patient_portal_accounts_login_normalized_key ON public.patient_portal_accounts USING btree (login_normalized);
CREATE UNIQUE INDEX IF NOT EXISTS patient_portal_accounts_patient_id_key ON public.patient_portal_accounts USING btree (patient_id);
CREATE INDEX IF NOT EXISTS patient_portal_link_invitations_expiry_idx ON public.patient_portal_link_invitations USING btree (expires_at) WHERE (status = 'pending'::text);
CREATE UNIQUE INDEX IF NOT EXISTS patient_portal_link_invitations_one_pending_per_patient ON public.patient_portal_link_invitations USING btree (workspace_id, patient_id) WHERE (status = 'pending'::text);
CREATE UNIQUE INDEX IF NOT EXISTS patient_portal_link_invitations_token_hash_key ON public.patient_portal_link_invitations USING btree (token_hash);
CREATE UNIQUE INDEX IF NOT EXISTS patient_portal_workspace_links_one_active_account_per_patient ON public.patient_portal_workspace_links USING btree (workspace_id, patient_id) WHERE (status = 'active'::text);
CREATE INDEX IF NOT EXISTS patient_portal_workspace_links_patient_idx ON public.patient_portal_workspace_links USING btree (workspace_id, patient_id);
CREATE INDEX IF NOT EXISTS patient_reports_workspace_patient_idx ON public.patient_reports USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS idx_patients_active_by_workspace ON public.patients USING btree (workspace_id) WHERE (archived_at IS NULL);
CREATE UNIQUE INDEX IF NOT EXISTS patients_legacy_cpf_normalized_key ON public.patients USING btree (NULLIF(regexp_replace(cpf, '[^0-9]'::text, ''::text, 'g'::text), ''::text)) WHERE ((workspace_id IS NULL) AND (NULLIF(regexp_replace(cpf, '[^0-9]'::text, ''::text, 'g'::text), ''::text) IS NOT NULL));
CREATE UNIQUE INDEX IF NOT EXISTS patients_workspace_cpf_normalized_key ON public.patients USING btree (workspace_id, NULLIF(regexp_replace(cpf, '[^0-9]'::text, ''::text, 'g'::text), ''::text)) WHERE ((workspace_id IS NOT NULL) AND (NULLIF(regexp_replace(cpf, '[^0-9]'::text, ''::text, 'g'::text), ''::text) IS NOT NULL));
CREATE UNIQUE INDEX IF NOT EXISTS patients_workspace_id_id_key ON public.patients USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS idx_payment_logs_cpf_hash ON public.payment_logs USING btree (customer_cpf_hash);
CREATE UNIQUE INDEX IF NOT EXISTS idx_payment_logs_payment_id_unique ON public.payment_logs USING btree (payment_id);
CREATE UNIQUE INDEX IF NOT EXISTS personal_free_ebook_inflight_email_unique ON public.personal_free_ebook_requests USING btree (email_hash) WHERE (status = ANY (ARRAY['pending'::text, 'unknown'::text]));
CREATE INDEX IF NOT EXISTS prescriptions_workspace_patient_idx ON public.prescriptions USING btree (workspace_id, patient_id) WHERE (workspace_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS protocol_exams_protocol_id_exam_id_key ON public.protocol_exams USING btree (protocol_id, exam_id);
CREATE UNIQUE INDEX IF NOT EXISTS public_booking_checkout_capabilities_hash_key ON public.public_booking_checkout_capabilities USING btree (capability_hash);
CREATE UNIQUE INDEX IF NOT EXISTS public_booking_checkout_capabilities_legacy_group_uidx ON public.public_booking_checkout_capabilities USING btree (booking_group_id) WHERE (workspace_id IS NULL);
CREATE UNIQUE INDEX IF NOT EXISTS public_booking_checkout_capabilities_workspace_group_uidx ON public.public_booking_checkout_capabilities USING btree (workspace_id, booking_group_id) WHERE (workspace_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS public_booking_entitlements_booking_group_id_key ON public.public_booking_entitlements USING btree (booking_group_id);
CREATE UNIQUE INDEX IF NOT EXISTS public_booking_entitlements_cpf_unique ON public.public_booking_entitlements USING btree (customer_cpf_hash);
CREATE UNIQUE INDEX IF NOT EXISTS public_booking_entitlements_email_unique ON public.public_booking_entitlements USING btree (lower(customer_email));
CREATE UNIQUE INDEX IF NOT EXISTS public_booking_entitlements_token_hash_key ON public.public_booking_entitlements USING btree (token_hash);
CREATE UNIQUE INDEX IF NOT EXISTS idx_public_request_rate_limits_bucket ON public.public_request_rate_limits USING btree (endpoint, fingerprint_hash, bucket_start);
CREATE INDEX IF NOT EXISTS idx_public_request_rate_limits_created_at ON public.public_request_rate_limits USING btree (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_smart_sub_ref ON public.smart_substitutions USING btree (lower(reference_food_name));
CREATE INDEX IF NOT EXISTS workout_exercise_catalog_aliases_gin_idx ON public.workout_exercise_catalog USING gin (search_aliases);
CREATE UNIQUE INDEX IF NOT EXISTS workout_exercise_catalog_global_name_uidx ON public.workout_exercise_catalog USING btree (lower(name)) WHERE (workspace_id IS NULL);
CREATE INDEX IF NOT EXISTS workout_exercise_catalog_workspace_name_idx ON public.workout_exercise_catalog USING btree (workspace_id, lower(name));
CREATE UNIQUE INDEX IF NOT EXISTS workout_exercise_logs_session_exercise_uidx ON public.workout_exercise_logs USING btree (session_log_id, exercise_id);
CREATE INDEX IF NOT EXISTS workout_exercise_presets_workspace_name_idx ON public.workout_exercise_presets USING btree (workspace_id, lower(name)) WHERE (archived_at IS NULL);
CREATE INDEX IF NOT EXISTS workout_library_audit_workspace_created_idx ON public.workout_library_audit_logs USING btree (workspace_id, created_at DESC);
CREATE INDEX IF NOT EXISTS workout_exercises_session_idx ON public.workout_plan_exercises USING btree (session_id, sort_order);
CREATE UNIQUE INDEX IF NOT EXISTS workout_plan_exercises_workspace_id_id_key ON public.workout_plan_exercises USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS workout_plan_versions_parent_idx ON public.workout_plan_versions USING btree (parent_version_id) WHERE (parent_version_id IS NOT NULL);
CREATE INDEX IF NOT EXISTS workout_plan_versions_source_preset_idx ON public.workout_plan_versions USING btree (source_preset_version_id) WHERE (source_preset_version_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS workout_plan_versions_workout_plan_id_version_key ON public.workout_plan_versions USING btree (workout_plan_id, version);
CREATE UNIQUE INDEX IF NOT EXISTS workout_plan_versions_workspace_id_id_key ON public.workout_plan_versions USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS workout_versions_plan_idx ON public.workout_plan_versions USING btree (workout_plan_id, version DESC);
CREATE INDEX IF NOT EXISTS workout_plans_patient_idx ON public.workout_plans USING btree (workspace_id, patient_id);
CREATE UNIQUE INDEX IF NOT EXISTS workout_plans_workspace_id_id_key ON public.workout_plans USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS workout_preset_exercises_session_idx ON public.workout_preset_exercises USING btree (session_id, sort_order);
CREATE UNIQUE INDEX IF NOT EXISTS workout_preset_exercises_workspace_id_id_key ON public.workout_preset_exercises USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS workout_preset_sessions_version_idx ON public.workout_preset_sessions USING btree (version_id, sort_order);
CREATE UNIQUE INDEX IF NOT EXISTS workout_preset_sessions_workspace_id_id_key ON public.workout_preset_sessions USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS workout_preset_versions_latest_idx ON public.workout_preset_versions USING btree (workspace_id, preset_id, version DESC);
CREATE UNIQUE INDEX IF NOT EXISTS workout_preset_versions_preset_id_version_key ON public.workout_preset_versions USING btree (preset_id, version);
CREATE UNIQUE INDEX IF NOT EXISTS workout_preset_versions_workspace_id_id_key ON public.workout_preset_versions USING btree (workspace_id, id);
CREATE UNIQUE INDEX IF NOT EXISTS workout_preset_versions_workspace_id_preset_id_id_key ON public.workout_preset_versions USING btree (workspace_id, preset_id, id);
CREATE UNIQUE INDEX IF NOT EXISTS workout_presets_workspace_id_id_key ON public.workout_presets USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS workout_presets_workspace_name_idx ON public.workout_presets USING btree (workspace_id, lower(name)) WHERE (archived_at IS NULL);
CREATE INDEX IF NOT EXISTS workout_session_logs_patient_idx ON public.workout_session_logs USING btree (workspace_id, patient_id, performed_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS workout_session_logs_request_uidx ON public.workout_session_logs USING btree (auth_user_id, request_id) WHERE (request_id IS NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS workout_sessions_version_id_id_key ON public.workout_sessions USING btree (version_id, id);
CREATE INDEX IF NOT EXISTS workout_sessions_version_idx ON public.workout_sessions USING btree (version_id, sort_order);
CREATE UNIQUE INDEX IF NOT EXISTS workout_sessions_workspace_id_id_key ON public.workout_sessions USING btree (workspace_id, id);
CREATE INDEX IF NOT EXISTS idx_booking_availability_workspace ON public.workspace_booking_availability USING btree (workspace_id);
CREATE INDEX IF NOT EXISTS idx_booking_availability_ws_day ON public.workspace_booking_availability USING btree (workspace_id, day_of_week);
CREATE INDEX IF NOT EXISTS idx_blocked_dates_workspace ON public.workspace_booking_blocked_dates USING btree (workspace_id, blocked_date);
CREATE UNIQUE INDEX IF NOT EXISTS workspace_booking_blocked_dates_workspace_id_blocked_date_key ON public.workspace_booking_blocked_dates USING btree (workspace_id, blocked_date);
CREATE INDEX IF NOT EXISTS idx_booking_services_workspace ON public.workspace_booking_services USING btree (workspace_id, active);
CREATE INDEX IF NOT EXISTS idx_booking_settings_slug ON public.workspace_booking_settings USING btree (slug);
CREATE UNIQUE INDEX IF NOT EXISTS workspace_booking_settings_slug_key ON public.workspace_booking_settings USING btree (slug);
CREATE UNIQUE INDEX IF NOT EXISTS workspace_booking_settings_workspace_id_key ON public.workspace_booking_settings USING btree (workspace_id);
CREATE INDEX IF NOT EXISTS idx_bookings_mp_payment ON public.workspace_bookings USING btree (mp_payment_id);
CREATE INDEX IF NOT EXISTS idx_bookings_workspace_date ON public.workspace_bookings USING btree (workspace_id, booking_date);
CREATE INDEX IF NOT EXISTS workspace_consultations_date ON public.workspace_consultations USING btree (workspace_id, consulted_at DESC);
CREATE INDEX IF NOT EXISTS workspace_consultations_workspace_patient ON public.workspace_consultations USING btree (workspace_id, patient_id);
CREATE INDEX IF NOT EXISTS workspace_recalls_workspace_patient ON public.workspace_dietary_recalls USING btree (workspace_id, patient_id);
CREATE INDEX IF NOT EXISTS workspace_invitations_expires_at_idx ON public.workspace_invitations USING btree (expires_at) WHERE (status = 'pending'::text);
CREATE UNIQUE INDEX IF NOT EXISTS workspace_invitations_token_hash_key ON public.workspace_invitations USING btree (token_hash);
CREATE UNIQUE INDEX IF NOT EXISTS workspace_members_one_active_owner ON public.workspace_members USING btree (workspace_id) WHERE ((role = 'owner'::text) AND (status = 'active'::text));
CREATE UNIQUE INDEX IF NOT EXISTS workspace_members_one_active_workspace_per_user ON public.workspace_members USING btree (user_id) WHERE (status = 'active'::text);
CREATE INDEX IF NOT EXISTS workspace_members_user_status_workspace_idx ON public.workspace_members USING btree (user_id, status, workspace_id);
CREATE UNIQUE INDEX IF NOT EXISTS workspace_subscriptions_mp_preapproval_id_key ON public.workspace_subscriptions USING btree (mp_preapproval_id);
CREATE INDEX IF NOT EXISTS workspace_subscriptions_status_idx ON public.workspace_subscriptions USING btree (status);
CREATE INDEX IF NOT EXISTS workspace_subscriptions_trial_ends_idx ON public.workspace_subscriptions USING btree (trial_ends_at) WHERE (status = 'trialing'::text);
CREATE INDEX IF NOT EXISTS workspace_training_exercises_plan ON public.workspace_training_exercises USING btree (plan_id);
CREATE INDEX IF NOT EXISTS workspace_training_plans_ws_patient ON public.workspace_training_plans USING btree (workspace_id, patient_id);

-- ================================================================
-- FUNCTIONS (public + private)
-- ================================================================

CREATE OR REPLACE FUNCTION private.can_access_patient_photo_object(p_name text)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
DECLARE
  path_parts text[];
  target_workspace uuid;
  target_patient_id bigint;
BEGIN
  IF p_name IS NULL OR p_name !~* (
    '^clinical/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
    || '/patients/[0-9]{1,18}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$'
  ) THEN
    RETURN false;
  END IF;

  path_parts := string_to_array(p_name, '/');
  target_workspace := path_parts[2]::uuid;
  target_patient_id := path_parts[4]::bigint;

  RETURN public.can_manage_clinical_patient_scope(target_patient_id, target_workspace);
END
$function$


CREATE OR REPLACE FUNCTION private.can_read_workspace_consultation_record(p_booking_id bigint, p_record_workspace_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND (SELECT auth.uid()) IS NOT NULL
    AND p_booking_id IS NOT NULL
    AND p_record_workspace_id IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.bookings AS booking
      JOIN public.patients AS patient
        ON patient.id = booking.patient_id
       AND patient.workspace_id = booking.workspace_id
      JOIN public.patient_portal_workspace_links AS portal_link
        ON portal_link.workspace_id = patient.workspace_id
       AND portal_link.patient_id = patient.id
      WHERE booking.id = p_booking_id
        AND booking.workspace_id = p_record_workspace_id
        AND portal_link.auth_user_id = (SELECT auth.uid())
        AND portal_link.status = 'active'
    )
$function$


CREATE OR REPLACE FUNCTION private.can_read_workspace_signature_object(p_name text)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
DECLARE
  target_workspace uuid;
BEGIN
  target_workspace := private.workspace_signature_object_workspace(p_name);
  IF target_workspace IS NULL THEN
    RETURN false;
  END IF;
  RETURN public.can_manage_workspace_clinical(target_workspace);
END
$function$


CREATE OR REPLACE FUNCTION private.can_write_workspace_signature_object(p_name text)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
DECLARE
  target_workspace uuid;
BEGIN
  target_workspace := private.workspace_signature_object_workspace(p_name);
  IF target_workspace IS NULL THEN
    RETURN false;
  END IF;
  RETURN EXISTS (
    SELECT 1 FROM public.workspace_members
    WHERE workspace_id = target_workspace
      AND user_id = auth.uid()
      AND role = 'owner'
      AND status = 'active'
  );
END
$function$


CREATE OR REPLACE FUNCTION private.workspace_signature_object_workspace(p_name text)
 RETURNS uuid
 LANGUAGE plpgsql
 IMMUTABLE
 SET search_path TO ''
AS $function$
BEGIN
  IF p_name IS NULL OR p_name !~* (
    '^signatures/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
    || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpe?g|webp)$'
  ) THEN
    RETURN NULL;
  END IF;
  RETURN (string_to_array(p_name, '/'))[2]::uuid;
END
$function$


CREATE OR REPLACE FUNCTION public._public_booking_slot_is_available(p_date date, p_time text, p_type text, p_workspace_id uuid, p_group_id text, p_session_number integer, p_exclude_booking_id bigint)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_time time;
BEGIN
  IF p_date IS NULL
    OR p_time IS NULL
    OR p_time !~ '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$'
    OR p_type IS NULL THEN
    RETURN false;
  END IF;

  v_time := p_time::time;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(
      coalesce(p_workspace_id::text, 'legacy') || '|'
        || p_date::text || '|' || pg_catalog.to_char(v_time, 'HH24:MI') || '|' || p_type,
      0
    )
  );

  RETURN NOT EXISTS (
    SELECT 1
    FROM public.bookings AS occupied
    WHERE occupied.workspace_id IS NOT DISTINCT FROM p_workspace_id
      AND occupied.appointment_date = p_date
      AND CASE
        WHEN occupied.appointment_time::text ~ '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$'
          THEN pg_catalog.to_char(occupied.appointment_time::text::time, 'HH24:MI')
            = pg_catalog.to_char(v_time, 'HH24:MI')
        ELSE true
      END
      AND occupied.type = p_type
      AND NOT (
        (p_exclude_booking_id IS NOT NULL AND occupied.id = p_exclude_booking_id)
        OR (
          p_group_id IS NOT NULL
          AND occupied.booking_group_id = p_group_id
          AND occupied.session_number = p_session_number
        )
      )
      AND (occupied.status IS NULL OR occupied.status NOT IN ('cancelled', 'no_show'))
      AND (
        occupied.status IS DISTINCT FROM 'pending'
        OR occupied.created_at IS NULL
        OR occupied.created_at >= pg_catalog.now() - interval '30 minutes'
      )
  );
END;
$function$


CREATE OR REPLACE FUNCTION public._public_booking_slot_is_available(p_date date, p_time text, p_type text, p_group_id text, p_session_number integer, p_exclude_booking_id bigint)
 RETURNS boolean
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT public._public_booking_slot_is_available(
    p_date,
    p_time,
    p_type,
    NULL::uuid,
    p_group_id,
    p_session_number,
    p_exclude_booking_id
  );
$function$


CREATE OR REPLACE FUNCTION public.accept_patient_portal_link_invitation(p_token text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_auth_user_id uuid := auth.uid();
  v_token_hash text;
  v_invitation_id uuid;
  v_workspace_id uuid;
  v_patient_id bigint;
  v_invitation public.patient_portal_link_invitations%ROWTYPE;
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated'
    OR v_auth_user_id IS NULL
    OR p_token IS NULL
    OR p_token !~ '^[a-f0-9]{64}$' THEN
    RETURN NULL;
  END IF;

  v_token_hash := pg_catalog.encode(extensions.digest(p_token, 'sha256'), 'hex');

  SELECT invitation.id, invitation.workspace_id, invitation.patient_id
  INTO v_invitation_id, v_workspace_id, v_patient_id
  FROM public.patient_portal_link_invitations AS invitation
  WHERE invitation.token_hash = v_token_hash;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  PERFORM 1 FROM public.patients AS patient
  WHERE patient.id = v_patient_id
    AND patient.workspace_id = v_workspace_id
    AND patient.workspace_id IS NOT NULL
  FOR KEY SHARE;
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_workspace_id::text || ':' || v_patient_id::text, 0)
  );

  SELECT invitation.* INTO v_invitation
  FROM public.patient_portal_link_invitations AS invitation
  WHERE invitation.id = v_invitation_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  IF v_invitation.status = 'accepted' THEN
    IF v_invitation.accepted_by = v_auth_user_id AND EXISTS (
      SELECT 1 FROM public.patient_portal_workspace_links AS link
      WHERE link.auth_user_id = v_auth_user_id
        AND link.workspace_id = v_invitation.workspace_id
        AND link.patient_id = v_invitation.patient_id
        AND link.status = 'active'
    ) THEN
      RETURN v_invitation.workspace_id;
    END IF;
    RETURN NULL;
  END IF;

  IF v_invitation.status <> 'pending'
    OR v_invitation.expires_at <= pg_catalog.now()
    OR NOT EXISTS (
      SELECT 1 FROM public.workspaces AS workspace
      WHERE workspace.id = v_invitation.workspace_id
    )
    OR NOT EXISTS (
      SELECT 1 FROM public.patients AS patient
      WHERE patient.id = v_invitation.patient_id
        AND patient.workspace_id = v_invitation.workspace_id
        AND patient.workspace_id IS NOT NULL
    ) THEN
    RETURN NULL;
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.patient_portal_workspace_links AS link
    WHERE link.workspace_id = v_invitation.workspace_id
      AND link.patient_id = v_invitation.patient_id
      AND link.status = 'active'
      AND link.auth_user_id <> v_auth_user_id
  ) THEN
    RETURN NULL;
  END IF;

  INSERT INTO public.patient_portal_workspace_links (
    auth_user_id, workspace_id, patient_id, status, revoked_at, updated_at
  ) VALUES (
    v_auth_user_id, v_invitation.workspace_id, v_invitation.patient_id,
    'active', NULL, pg_catalog.now()
  )
  ON CONFLICT (auth_user_id, workspace_id, patient_id)
  DO UPDATE SET status = 'active', revoked_at = NULL, updated_at = pg_catalog.now();

  INSERT INTO public.patient_portal_link_identity_history (auth_user_id, first_linked_at)
  VALUES (v_auth_user_id, pg_catalog.now())
  ON CONFLICT (auth_user_id) DO NOTHING;

  UPDATE public.patient_portal_link_invitations
  SET status = 'accepted', accepted_by = v_auth_user_id,
      accepted_at = pg_catalog.now(), updated_at = pg_catalog.now()
  WHERE id = v_invitation.id AND status = 'pending';

  RETURN v_invitation.workspace_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.accept_workspace_invitation(p_token text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_email text;
  v_email_confirmed_at timestamptz;
  v_invitation public.workspace_invitations%ROWTYPE;
  v_workspace_id uuid;
  v_active_email_memberships integer;
  v_active_user_memberships integer;
  v_active_user_workspace text;
  v_role text := coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  );
BEGIN
  IF v_role IS DISTINCT FROM 'authenticated'
    OR v_user_id IS NULL
    OR p_token IS NULL
    OR p_token !~ '^[a-fA-F0-9]{64}$' THEN
    RETURN NULL;
  END IF;

  SELECT pg_catalog.lower(pg_catalog.btrim(user_record.email)), user_record.email_confirmed_at
  INTO v_email, v_email_confirmed_at
  FROM auth.users AS user_record
  WHERE user_record.id = v_user_id
  FOR SHARE;

  IF NOT FOUND OR v_email_confirmed_at IS NULL OR v_email IS NULL THEN
    RETURN NULL;
  END IF;

  -- Keep lock order stable: email first (shared with create RPC), then user.
  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('workspace-invitation:' || v_email, 0)
  );
  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('workspace-membership-user:' || v_user_id::text, 0)
  );

  SELECT * INTO v_invitation
  FROM public.workspace_invitations AS invitation
  WHERE invitation.token_hash = pg_catalog.encode(
    extensions.digest(pg_catalog.lower(p_token), 'sha256'), 'hex'
  )
  FOR UPDATE;

  IF NOT FOUND OR v_invitation.invited_email <> v_email THEN
    RETURN NULL;
  END IF;

  SELECT
    pg_catalog.count(*)::integer,
    pg_catalog.count(*) FILTER (WHERE member.user_id = v_user_id)::integer,
    pg_catalog.max(member.workspace_id::text) FILTER (WHERE member.user_id = v_user_id)
  INTO v_active_email_memberships, v_active_user_memberships, v_active_user_workspace
  FROM public.workspace_members AS member
  JOIN auth.users AS user_record ON user_record.id = member.user_id
  WHERE member.status = 'active'
    AND pg_catalog.lower(pg_catalog.btrim(user_record.email)) = v_email;

  IF v_invitation.status = 'accepted'
    AND v_invitation.accepted_by = v_user_id
    AND v_invitation.workspace_id IS NOT NULL
    AND v_active_email_memberships = 1
    AND v_active_user_memberships = 1
    AND v_active_user_workspace = v_invitation.workspace_id::text THEN
    RETURN v_invitation.workspace_id;
  END IF;

  IF v_invitation.status <> 'pending'
    OR v_invitation.expires_at <= pg_catalog.now()
    OR v_active_email_memberships <> 0 THEN
    RETURN NULL;
  END IF;

  BEGIN
    INSERT INTO public.workspaces (name)
    VALUES (v_invitation.workspace_name)
    RETURNING id INTO v_workspace_id;

    INSERT INTO public.workspace_members (workspace_id, user_id, role, status)
    VALUES (v_workspace_id, v_user_id, 'owner', 'active');
  EXCEPTION WHEN unique_violation THEN
    RETURN NULL;
  END;

  UPDATE public.workspace_invitations
  SET status = 'accepted',
      accepted_by = v_user_id,
      accepted_at = pg_catalog.now(),
      workspace_id = v_workspace_id
  WHERE id = v_invitation.id;

  UPDATE public.workspace_invitations
  SET status = 'revoked'
  WHERE invited_email = v_email
    AND id <> v_invitation.id
    AND status = 'pending';

  RETURN v_workspace_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.admin_delete_personal_free_ebook_lead(p_email_hash text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
BEGIN
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;

  DELETE FROM public.personal_free_ebook_registrations WHERE email_hash = p_email_hash;
  RETURN FOUND;
END;
$function$


CREATE OR REPLACE FUNCTION public.admin_list_personal_free_ebook_leads()
 RETURNS TABLE(email_hash text, name text, email text, phone text, created_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
BEGIN
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT r.email_hash, r.recipient_name, r.email_normalized, r.phone, r.consented_at
  FROM public.personal_free_ebook_registrations r
  ORDER BY r.consented_at DESC;
END;
$function$


CREATE OR REPLACE FUNCTION public.audit_catalog_search_aliases()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
DECLARE
  previous_aliases TEXT[] := '{}';
  current_aliases TEXT[] := '{}';
  affected_id TEXT;
  event_action TEXT;
BEGIN
  IF TG_OP = 'INSERT' THEN
    current_aliases := COALESCE(NEW.search_aliases, '{}');
    affected_id := NEW.id::TEXT;
    event_action := 'create';
    IF cardinality(current_aliases) = 0 THEN RETURN NEW; END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    previous_aliases := COALESCE(OLD.search_aliases, '{}');
    current_aliases := COALESCE(NEW.search_aliases, '{}');
    affected_id := NEW.id::TEXT;
    event_action := 'update';
    IF previous_aliases IS NOT DISTINCT FROM current_aliases THEN RETURN NEW; END IF;
  ELSE
    previous_aliases := COALESCE(OLD.search_aliases, '{}');
    affected_id := OLD.id::TEXT;
    event_action := 'delete';
    IF cardinality(previous_aliases) = 0 THEN RETURN OLD; END IF;
  END IF;

  INSERT INTO public.catalog_alias_audit_logs (
    catalog_table, record_id, action, old_aliases, new_aliases, actor_id, actor_email
  ) VALUES (
    TG_TABLE_NAME, affected_id, event_action, previous_aliases, current_aliases,
    auth.uid(), auth.jwt() ->> 'email'
  );

  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.audit_workout_library_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_row jsonb;
  v_old_row jsonb;
  v_workspace_id uuid;
  v_entity_id bigint;
  v_action text;
  v_fields text[];
BEGIN
  IF TG_OP = 'INSERT' THEN
    v_row := to_jsonb(NEW);
    v_workspace_id := NEW.workspace_id;
    v_entity_id := NEW.id;
    v_action := 'create';
    SELECT COALESCE(array_agg(key ORDER BY key), ARRAY[]::text[]) INTO v_fields
    FROM jsonb_object_keys(v_row) AS item(key)
    WHERE key NOT IN ('created_at', 'updated_at');
  ELSIF TG_OP = 'UPDATE' THEN
    v_row := to_jsonb(NEW);
    v_old_row := to_jsonb(OLD);
    v_workspace_id := NEW.workspace_id;
    v_entity_id := NEW.id;
    v_action := 'update';
    SELECT COALESCE(array_agg(item.key ORDER BY item.key), ARRAY[]::text[]) INTO v_fields
    FROM jsonb_each(v_row) AS item(key, value)
    WHERE item.key NOT IN ('created_at', 'updated_at')
      AND (v_old_row -> item.key) IS DISTINCT FROM item.value;
    IF cardinality(v_fields) = 0 THEN RETURN NEW; END IF;
  ELSE
    v_row := to_jsonb(OLD);
    v_workspace_id := OLD.workspace_id;
    v_entity_id := OLD.id;
    v_action := 'delete';
    SELECT COALESCE(array_agg(key ORDER BY key), ARRAY[]::text[]) INTO v_fields
    FROM jsonb_object_keys(v_row) AS item(key)
    WHERE key NOT IN ('created_at', 'updated_at');
  END IF;

  INSERT INTO public.workout_library_audit_logs(
    workspace_id, actor_id, actor_email, action, entity_type, entity_id, changed_fields
  ) VALUES (
    v_workspace_id, auth.uid(), auth.jwt() ->> 'email', v_action, TG_TABLE_NAME, v_entity_id, v_fields
  );

  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.can_access_workout_library(p_workspace_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND auth.uid() IS NOT NULL
    AND p_workspace_id IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM public.workspace_members AS member
      WHERE member.workspace_id = p_workspace_id
        AND member.user_id = auth.uid()
        AND member.status = 'active'
    )
    AND (SELECT count(*) FROM public.workspace_members AS active_member
         WHERE active_member.user_id = auth.uid() AND active_member.status = 'active') = 1
$function$


CREATE OR REPLACE FUNCTION public.can_manage_clinical_patient_scope(p_patient_id bigint, p_workspace_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND auth.uid() IS NOT NULL
    AND p_patient_id IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM public.patients AS patient
      WHERE patient.id = p_patient_id
        AND patient.workspace_id IS NOT DISTINCT FROM p_workspace_id
        AND (
          (p_workspace_id IS NULL AND public.is_admin_email())
          OR (p_workspace_id IS NOT NULL AND EXISTS (
            SELECT 1 FROM public.workspace_members AS member
            WHERE member.workspace_id = p_workspace_id
              AND member.user_id = auth.uid()
              AND member.role IN ('owner', 'nutritionist')
              AND member.status = 'active'
              AND (SELECT count(*) FROM public.workspace_members AS active_member
                   WHERE active_member.user_id = auth.uid()
                     AND active_member.status = 'active') = 1
          ))
        )
    )
$function$


CREATE OR REPLACE FUNCTION public.can_manage_consultation_record(p_booking_id bigint, p_record_workspace_id uuid, p_allow_unassigned boolean)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND p_booking_id IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.bookings AS booking
      WHERE booking.id = p_booking_id
        AND (
          (
            booking.workspace_id IS NOT NULL
            AND public.can_manage_workspace_clinical(booking.workspace_id)
            AND (
              p_record_workspace_id IS NOT DISTINCT FROM booking.workspace_id
              OR (p_allow_unassigned AND p_record_workspace_id IS NULL)
            )
          )
          OR (
            booking.workspace_id IS NULL
            AND p_allow_unassigned
            AND p_record_workspace_id IS NULL
            AND public.is_admin_email()
            AND (
              booking.patient_id IS NULL
              OR EXISTS (
                SELECT 1 FROM public.patients AS patient
                WHERE patient.id = booking.patient_id
                  AND patient.workspace_id IS NULL
              )
            )
          )
        )
    )
$function$


CREATE OR REPLACE FUNCTION public.can_manage_workout_library(p_workspace_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND auth.uid() IS NOT NULL
    AND p_workspace_id IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM public.workspace_members AS member
      WHERE member.workspace_id = p_workspace_id
        AND member.user_id = auth.uid()
        AND member.role IN ('owner', 'nutritionist')
        AND member.status = 'active'
    )
    AND (SELECT count(*) FROM public.workspace_members AS active_member
         WHERE active_member.user_id = auth.uid() AND active_member.status = 'active') = 1
$function$


CREATE OR REPLACE FUNCTION public.can_manage_workspace_clinical(p_workspace_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND auth.uid() IS NOT NULL
    AND p_workspace_id IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.workspace_members AS member
      WHERE member.workspace_id = p_workspace_id
        AND member.user_id = auth.uid()
        AND member.role IN ('owner', 'nutritionist')
        AND member.status = 'active'
        AND (SELECT count(*) FROM public.workspace_members AS active_member
             WHERE active_member.user_id = auth.uid()
               AND active_member.status = 'active') = 1
    )
$function$


CREATE OR REPLACE FUNCTION public.can_read_legacy_clinical_patient(p_patient_id bigint)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND p_patient_id IS NOT NULL
    AND p_patient_id = public.current_patient_id()
    AND NOT public.has_my_patient_portal_workspace_link_history()
    AND EXISTS (
      SELECT 1 FROM public.patients AS patient
      WHERE patient.id = p_patient_id AND patient.workspace_id IS NULL
    )
$function$


CREATE OR REPLACE FUNCTION public.can_read_legacy_consultation_record(p_booking_id bigint)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND p_booking_id IS NOT NULL
    AND public.current_patient_id() IS NOT NULL
    AND NOT public.has_my_patient_portal_workspace_link_history()
    AND EXISTS (
      SELECT 1
      FROM public.bookings AS booking
      JOIN public.patients AS patient ON patient.id = booking.patient_id
      WHERE booking.id = p_booking_id
        AND booking.workspace_id IS NULL
        AND patient.workspace_id IS NULL
        AND booking.patient_id = public.current_patient_id()
    )
$function$


CREATE OR REPLACE FUNCTION public.claim_payment_webhook(p_payment_id text, p_stale_after_seconds integer DEFAULT 900)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
DECLARE
  claimed BOOLEAN;
  current_status TEXT;
BEGIN
  IF p_payment_id IS NULL OR length(btrim(p_payment_id)) = 0 OR length(p_payment_id) > 120
     OR p_stale_after_seconds IS NULL OR p_stale_after_seconds < 60 OR p_stale_after_seconds > 3600 THEN
    RAISE EXCEPTION 'invalid payment claim input' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.payment_logs (payment_id, status, updated_at)
  VALUES (p_payment_id, 'processing', NOW())
  ON CONFLICT (payment_id)
  DO UPDATE SET
    status = 'processing',
    updated_at = NOW()
  WHERE public.payment_logs.status IS DISTINCT FROM 'approved'
    AND public.payment_logs.updated_at < NOW() - make_interval(secs => p_stale_after_seconds)
  RETURNING TRUE INTO claimed;

  IF claimed THEN RETURN 'claimed'; END IF;

  SELECT status INTO current_status
  FROM public.payment_logs
  WHERE payment_id = p_payment_id;

  IF current_status = 'approved' THEN RETURN 'approved'; END IF;
  RETURN 'processing';
END;
$function$


CREATE OR REPLACE FUNCTION public.complete_workspace_consultation(p_workspace_id uuid, p_booking_id bigint, p_booking_group_id text, p_request_key uuid, p_payload jsonb, p_contract_version smallint DEFAULT 1)
 RETURNS TABLE(consultation_record_id bigint, booking_status text, outcome text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_actor_user_id uuid := auth.uid();
  v_booking public.bookings%ROWTYPE;
  v_existing_request private.workspace_consultation_completion_requests%ROWTYPE;
  v_record_id bigint;
  v_notes text;
  v_next_steps text;
  v_weight numeric;
  v_height numeric;
  v_next_return_date date;
  v_canonical_payload jsonb;
  v_payload_hash bytea;
  v_updated_rows integer;
  v_key text;
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR v_actor_user_id IS NULL
     OR p_workspace_id IS NULL OR p_booking_id IS NULL
     OR p_booking_group_id IS NULL OR p_request_key IS NULL
     OR p_contract_version IS DISTINCT FROM 1 THEN
    RAISE EXCEPTION 'Consultation completion request is invalid or unauthorized'
      USING ERRCODE = '42501';
  END IF;

  IF p_payload IS NULL OR pg_catalog.jsonb_typeof(p_payload) IS DISTINCT FROM 'object' THEN
    RAISE EXCEPTION 'Consultation completion request is invalid'
      USING ERRCODE = '22023';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM pg_catalog.jsonb_object_keys(p_payload) AS payload_key(key)
    WHERE payload_key.key NOT IN (
      'notes', 'weight', 'height', 'next_return_date', 'next_steps'
    )
  ) THEN
    RAISE EXCEPTION 'Consultation completion request is invalid'
      USING ERRCODE = '22023';
  END IF;

  IF (p_payload ? 'notes'
      AND pg_catalog.jsonb_typeof(p_payload -> 'notes') NOT IN ('string', 'null'))
     OR (p_payload ? 'next_steps'
      AND pg_catalog.jsonb_typeof(p_payload -> 'next_steps') NOT IN ('string', 'null'))
     OR (p_payload ? 'weight'
      AND pg_catalog.jsonb_typeof(p_payload -> 'weight') NOT IN ('number', 'null'))
     OR (p_payload ? 'height'
      AND pg_catalog.jsonb_typeof(p_payload -> 'height') NOT IN ('number', 'null'))
     OR (p_payload ? 'next_return_date'
      AND pg_catalog.jsonb_typeof(p_payload -> 'next_return_date') NOT IN ('string', 'null')) THEN
    RAISE EXCEPTION 'Consultation completion request is invalid'
      USING ERRCODE = '22023';
  END IF;

  IF p_payload ? 'next_return_date'
     AND pg_catalog.jsonb_typeof(p_payload -> 'next_return_date') = 'string'
     AND (p_payload ->> 'next_return_date') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' THEN
    RAISE EXCEPTION 'Consultation completion request is invalid'
      USING ERRCODE = '22023';
  END IF;

  BEGIN
    v_notes := NULLIF(pg_catalog.btrim(p_payload ->> 'notes'), '');
    v_next_steps := NULLIF(pg_catalog.btrim(p_payload ->> 'next_steps'), '');
    v_weight := (p_payload ->> 'weight')::numeric;
    v_height := (p_payload ->> 'height')::numeric;
    v_next_return_date := (p_payload ->> 'next_return_date')::date;
  EXCEPTION
    WHEN invalid_text_representation OR invalid_datetime_format
      OR datetime_field_overflow OR numeric_value_out_of_range THEN
      RAISE EXCEPTION 'Consultation completion request is invalid'
        USING ERRCODE = '22023';
  END;

  IF v_weight IS NOT NULL AND v_weight <= 0
     OR v_weight IS NOT NULL AND (v_weight > 999.99 OR v_weight <> pg_catalog.round(v_weight, 2))
     OR v_height IS NOT NULL AND (v_height <= 0 OR v_height > 999.99 OR v_height <> pg_catalog.round(v_height, 2)) THEN
    RAISE EXCEPTION 'Consultation completion request is invalid'
      USING ERRCODE = '22023';
  END IF;

  v_weight := CASE WHEN v_weight IS NULL THEN NULL ELSE pg_catalog.round(v_weight, 2) END;
  v_height := CASE WHEN v_height IS NULL THEN NULL ELSE pg_catalog.round(v_height, 2) END;

  PERFORM 1
  FROM public.workspace_members AS member
  WHERE member.workspace_id = p_workspace_id
    AND member.user_id = v_actor_user_id
    AND member.role IN ('owner', 'nutritionist')
    AND member.status = 'active'
  FOR SHARE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Consultation completion request is invalid or unauthorized'
      USING ERRCODE = '42501';
  END IF;

  SELECT booking.*
    INTO v_booking
  FROM public.bookings AS booking
  WHERE booking.id = p_booking_id
    AND booking.workspace_id = p_workspace_id
    AND booking.booking_group_id = p_booking_group_id
  FOR UPDATE OF booking;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Consultation completion request is invalid or unauthorized'
      USING ERRCODE = '42501';
  END IF;

  IF v_booking.workspace_id IS NULL
     OR v_booking.booking_group_id IS DISTINCT FROM p_booking_group_id THEN
    RAISE EXCEPTION 'Consultation completion request is invalid or unauthorized'
      USING ERRCODE = '42501';
  END IF;

  IF v_booking.patient_id IS NOT NULL AND NOT EXISTS (
    SELECT 1
    FROM public.patients AS patient
    WHERE patient.id = v_booking.patient_id
      AND patient.workspace_id = v_booking.workspace_id
  ) THEN
    RAISE EXCEPTION 'Consultation completion request is invalid or unauthorized'
      USING ERRCODE = '42501';
  END IF;

  v_canonical_payload := pg_catalog.jsonb_build_object(
    'contract_version', p_contract_version,
    'workspace_id', v_booking.workspace_id,
    'booking_id', v_booking.id,
    'booking_group_id', v_booking.booking_group_id,
    'notes', v_notes,
    'weight', v_weight,
    'height', v_height,
    'next_return_date', v_next_return_date,
    'next_steps', v_next_steps
  );
  v_payload_hash := extensions.digest(v_canonical_payload::text, 'sha256');

  SELECT request.*
    INTO v_existing_request
  FROM private.workspace_consultation_completion_requests AS request
  WHERE request.request_key = p_request_key
  FOR UPDATE OF request;

  IF FOUND THEN
    IF v_existing_request.workspace_id IS DISTINCT FROM v_booking.workspace_id
       OR v_existing_request.booking_id IS DISTINCT FROM v_booking.id
       OR v_existing_request.actor_user_id IS DISTINCT FROM v_actor_user_id
       OR v_existing_request.payload_hash IS DISTINCT FROM v_payload_hash THEN
      RAISE EXCEPTION 'Consultation completion request conflicts with an existing operation'
        USING ERRCODE = '23505';
    END IF;

    IF v_booking.status IS DISTINCT FROM 'completed'
       OR v_booking.completed_at IS NULL
       OR NOT EXISTS (
         SELECT 1
         FROM public.consultation_records AS record
         WHERE record.id = v_existing_request.consultation_record_id
           AND record.booking_id = v_booking.id
           AND record.workspace_id = v_booking.workspace_id
       ) THEN
      RAISE EXCEPTION 'Consultation completion requires reconciliation'
        USING ERRCODE = '23514';
    END IF;

    consultation_record_id := v_existing_request.consultation_record_id;
    booking_status := v_booking.status;
    outcome := 'replayed';
    RETURN NEXT;
    RETURN;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.consultation_records AS record
    WHERE record.booking_id = v_booking.id
  ) THEN
    RAISE EXCEPTION 'A consultation already exists for this booking'
      USING ERRCODE = '23505';
  END IF;

  IF v_booking.status IS DISTINCT FROM 'confirmed'
     OR v_booking.completed_at IS NOT NULL THEN
    RAISE EXCEPTION 'Booking is not eligible for consultation completion'
      USING ERRCODE = '23514';
  END IF;

  INSERT INTO public.consultation_records (
    booking_id,
    booking_group_id,
    session_number,
    client_name,
    client_email,
    notes,
    weight,
    height,
    next_return_date,
    next_steps
  ) VALUES (
    v_booking.id,
    v_booking.booking_group_id,
    v_booking.session_number,
    v_booking.client_name,
    v_booking.client_email,
    v_notes,
    v_weight,
    v_height,
    v_next_return_date,
    v_next_steps
  )
  RETURNING id INTO v_record_id;

  IF NOT EXISTS (
    SELECT 1
    FROM public.consultation_records AS record
    WHERE record.id = v_record_id
      AND record.booking_id = v_booking.id
      AND record.booking_group_id = v_booking.booking_group_id
      AND record.workspace_id = v_booking.workspace_id
  ) THEN
    RAISE EXCEPTION 'Consultation completion scope could not be verified'
      USING ERRCODE = '23514';
  END IF;

  INSERT INTO private.workspace_consultation_completion_requests (
    request_key, workspace_id, booking_id, actor_user_id, payload_hash, consultation_record_id
  ) VALUES (
    p_request_key, v_booking.workspace_id, v_booking.id, v_actor_user_id, v_payload_hash, v_record_id
  );

  UPDATE public.bookings AS booking
  SET status = 'completed',
      completed_at = pg_catalog.clock_timestamp()
  WHERE booking.id = v_booking.id
    AND booking.workspace_id = v_booking.workspace_id
    AND booking.status = 'confirmed'
    AND booking.completed_at IS NULL;
  GET DIAGNOSTICS v_updated_rows = ROW_COUNT;
  IF v_updated_rows <> 1 THEN
    RAISE EXCEPTION 'Booking is not eligible for consultation completion'
      USING ERRCODE = '23514';
  END IF;

  consultation_record_id := v_record_id;
  booking_status := 'completed';
  outcome := 'created';
  RETURN NEXT;
EXCEPTION
  WHEN unique_violation THEN
    RAISE EXCEPTION 'Consultation completion conflicts with an existing operation'
      USING ERRCODE = '23505';
END
$function$


CREATE OR REPLACE FUNCTION public.confirm_consultation_payment_intent(p_intent_id uuid, p_provider_payment_id text, p_paid_amount_cents bigint, p_currency text, p_payment_method text)
 RETURNS TABLE(booking_group_id text, workspace_id uuid, client_name text, client_email text, plan_name text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_intent public.consultation_payment_intents%ROWTYPE;
  v_row_count bigint;
  v_workspace_count bigint;
  v_name_count bigint;
  v_email_count bigint;
  v_plan_count bigint;
  v_method_count bigint;
  v_pending_count bigint;
  v_workspace_id uuid;
  v_name text;
  v_email text;
  v_plan text;
  v_snapshot_hash text;
  v_previous_finalizing_intent_id text;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  ) IS DISTINCT FROM 'service_role'
    OR p_intent_id IS NULL
    OR p_provider_payment_id IS NULL
    OR pg_catalog.char_length(pg_catalog.btrim(p_provider_payment_id)) NOT BETWEEN 1 AND 120
    OR p_paid_amount_cents IS NULL OR p_paid_amount_cents <= 0
    OR p_currency IS DISTINCT FROM 'BRL'
    OR p_payment_method IS NULL OR p_payment_method NOT IN ('pix', 'card') THEN
    RETURN;
  END IF;

  SELECT intent.* INTO v_intent
  FROM public.consultation_payment_intents AS intent
  WHERE intent.id = p_intent_id;
  IF NOT FOUND THEN
    RETURN;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('consultation-checkout:' || v_intent.booking_group_id, 0)
  );

  SELECT intent.* INTO v_intent
  FROM public.consultation_payment_intents AS intent
  WHERE intent.id = p_intent_id
  FOR UPDATE;
  IF NOT FOUND
    OR v_intent.workspace_id IS NOT NULL
    OR (v_intent.provider_payment_id IS NOT NULL
      AND v_intent.provider_payment_id IS DISTINCT FROM pg_catalog.btrim(p_provider_payment_id))
    OR v_intent.amount_cents <> p_paid_amount_cents
    OR v_intent.currency IS DISTINCT FROM p_currency
    OR v_intent.payment_method IS DISTINCT FROM p_payment_method
    OR v_intent.provider_status IS DISTINCT FROM 'approved' THEN
    RETURN;
  END IF;

  PERFORM booking.id
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_intent.booking_group_id
  ORDER BY booking.id
  FOR UPDATE;

  SELECT
    pg_catalog.count(*),
    pg_catalog.count(DISTINCT coalesce(booking.workspace_id::text, '__legacy__')),
    pg_catalog.count(DISTINCT pg_catalog.lower(pg_catalog.btrim(booking.client_name))),
    pg_catalog.count(DISTINCT pg_catalog.lower(pg_catalog.btrim(booking.client_email))),
    pg_catalog.count(DISTINCT pg_catalog.btrim(booking.plan_name)),
    pg_catalog.count(DISTINCT booking.payment_method),
    pg_catalog.count(*) FILTER (
      WHERE booking.status = 'pending' AND booking.payment_status = 'pending'
    ),
    (pg_catalog.array_agg(booking.workspace_id))[1],
    (pg_catalog.array_agg(pg_catalog.btrim(booking.client_name) ORDER BY booking.id))[1],
    (pg_catalog.array_agg(pg_catalog.lower(pg_catalog.btrim(booking.client_email)) ORDER BY booking.id))[1],
    (pg_catalog.array_agg(pg_catalog.btrim(booking.plan_name) ORDER BY booking.id))[1]
  INTO v_row_count, v_workspace_count, v_name_count, v_email_count, v_plan_count,
    v_method_count, v_pending_count, v_workspace_id, v_name, v_email, v_plan
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_intent.booking_group_id;

  IF v_row_count = 0 OR v_workspace_count <> 1 OR v_name_count <> 1
    OR v_email_count <> 1 OR v_plan_count <> 1 OR v_method_count <> 1
    OR v_workspace_id IS DISTINCT FROM v_intent.workspace_id THEN
    RETURN;
  END IF;

  SELECT pg_catalog.encode(
    extensions.digest(
      pg_catalog.convert_to(
        coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
          'id', booking.id,
          'workspace_id', booking.workspace_id,
          'client_name', pg_catalog.lower(pg_catalog.btrim(booking.client_name)),
          'client_email', pg_catalog.lower(pg_catalog.btrim(booking.client_email)),
          'plan_name', pg_catalog.btrim(booking.plan_name),
          'payment_method', booking.payment_method,
          'appointment_date', booking.appointment_date,
          'appointment_time', booking.appointment_time,
          'type', booking.type,
          'session_number', booking.session_number
        ) ORDER BY booking.id)::text, '[]'),
        'UTF8'
      ),
      'sha256'
    ), 'hex'
  ) INTO v_snapshot_hash
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_intent.booking_group_id;

  IF v_intent.booking_snapshot_hash IS NULL
    OR v_intent.booking_snapshot_hash IS DISTINCT FROM v_snapshot_hash THEN
    RETURN;
  END IF;

  IF v_intent.status = 'approved' THEN
    IF v_pending_count <> 0 OR EXISTS (
      SELECT 1 FROM public.bookings AS booking
      WHERE booking.booking_group_id = v_intent.booking_group_id
        AND (booking.status IS DISTINCT FROM 'confirmed'
          OR booking.payment_status IS DISTINCT FROM 'paid'
          OR booking.payment_method IS DISTINCT FROM v_intent.payment_method)
    ) THEN
      RETURN;
    END IF;
    RETURN QUERY SELECT v_intent.booking_group_id, v_intent.workspace_id,
      v_name, v_email, v_plan;
    RETURN;
  END IF;

  IF v_intent.status NOT IN ('creating', 'pending')
    OR v_intent.provider_status IS DISTINCT FROM 'approved'
    OR v_pending_count <> v_row_count
    OR EXISTS (
      SELECT 1 FROM public.bookings AS booking
      WHERE booking.booking_group_id = v_intent.booking_group_id
        AND booking.payment_method IS DISTINCT FROM v_intent.payment_method
    ) THEN
    RETURN;
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.consultation_payment_intents AS other_intent
    WHERE other_intent.provider_payment_id = pg_catalog.btrim(p_provider_payment_id)
      AND other_intent.id <> p_intent_id
  ) THEN
    RETURN;
  END IF;

  v_previous_finalizing_intent_id := pg_catalog.current_setting(
    'nutri.finalizing_consultation_payment_intent', true
  );
  PERFORM pg_catalog.set_config(
    'nutri.finalizing_consultation_payment_intent', p_intent_id::text, true
  );
  UPDATE public.bookings AS booking
  SET status = 'confirmed', payment_status = 'paid',
      payment_method = v_intent.payment_method
  WHERE booking.booking_group_id = v_intent.booking_group_id
    AND booking.workspace_id IS NOT DISTINCT FROM v_intent.workspace_id
    AND booking.status = 'pending' AND booking.payment_status = 'pending';
  IF NOT FOUND THEN
    PERFORM pg_catalog.set_config(
      'nutri.finalizing_consultation_payment_intent',
      coalesce(v_previous_finalizing_intent_id, ''), true
    );
    RETURN;
  END IF;
  PERFORM pg_catalog.set_config(
    'nutri.finalizing_consultation_payment_intent',
    coalesce(v_previous_finalizing_intent_id, ''), true
  );

  UPDATE public.consultation_payment_intents AS intent
  SET provider_payment_id = pg_catalog.btrim(p_provider_payment_id),
      status = 'approved', updated_at = pg_catalog.now()
  WHERE intent.id = p_intent_id;

  RETURN QUERY SELECT v_intent.booking_group_id, v_intent.workspace_id,
    v_name, v_email, v_plan;
END;
$function$


CREATE OR REPLACE FUNCTION public.consultation_payment_reconciliation_report()
 RETURNS TABLE(issue_code text, affected_count bigint, oldest_age_seconds bigint)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_role text := coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  );
BEGIN
  IF v_role IS DISTINCT FROM 'service_role' THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  WITH diagnostics AS (
    SELECT 'approved_intent_without_confirmed_booking'::text AS code,
      intent.updated_at AS observed_at
    FROM public.consultation_payment_intents AS intent
    WHERE intent.status = 'approved'
      AND (
        NOT EXISTS (SELECT 1 FROM public.bookings b WHERE b.booking_group_id = intent.booking_group_id
          AND b.workspace_id IS NOT DISTINCT FROM intent.workspace_id)
        OR EXISTS (SELECT 1 FROM public.bookings b WHERE b.booking_group_id = intent.booking_group_id
          AND b.workspace_id IS NOT DISTINCT FROM intent.workspace_id
          AND (b.status IS DISTINCT FROM 'confirmed' OR b.payment_status IS DISTINCT FROM 'paid'))
      )
    UNION ALL
    SELECT 'confirmed_booking_without_approved_intent', pg_catalog.min(b.created_at)
    FROM public.bookings b
    WHERE b.status = 'confirmed' AND b.payment_status = 'paid'
      AND EXISTS (SELECT 1 FROM public.public_booking_checkout_capabilities c
        WHERE c.booking_group_id = b.booking_group_id
          AND c.workspace_id IS NOT DISTINCT FROM b.workspace_id)
    GROUP BY b.booking_group_id, b.workspace_id
    HAVING NOT EXISTS (SELECT 1 FROM public.consultation_payment_intents i
      WHERE i.booking_group_id = b.booking_group_id
        AND i.workspace_id IS NOT DISTINCT FROM b.workspace_id
        AND i.status = 'approved')
    UNION ALL
    SELECT 'capability_intent_link_inconsistent', c.updated_at
    FROM public.public_booking_checkout_capabilities c
    LEFT JOIN public.consultation_payment_intents i ON i.id = c.payment_intent_id
    WHERE c.payment_intent_id IS NOT NULL
      AND (i.id IS NULL OR i.booking_group_id IS DISTINCT FROM c.booking_group_id
        OR i.workspace_id IS DISTINCT FROM c.workspace_id)
    UNION ALL
    SELECT CASE WHEN i.status = 'creating' THEN 'intent_stuck_creating'
      WHEN i.status = 'pending' THEN 'intent_stuck_pending'
      ELSE 'intent_reconciliation_required' END,
      i.updated_at
    FROM public.consultation_payment_intents i
    WHERE i.status IN ('creating', 'pending', 'reconciliation_required')
      AND i.updated_at < pg_catalog.now() - interval '30 minutes'
    UNION ALL
    SELECT 'booking_snapshot_diverged', i.updated_at
    FROM public.consultation_payment_intents i
    WHERE i.booking_snapshot_hash IS NOT NULL
      AND EXISTS (SELECT 1 FROM public.bookings b WHERE b.booking_group_id = i.booking_group_id
        AND b.workspace_id IS NOT DISTINCT FROM i.workspace_id)
      AND i.booking_snapshot_hash IS DISTINCT FROM (
        SELECT pg_catalog.encode(extensions.digest(pg_catalog.convert_to(
          coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
            'id', b.id, 'workspace_id', b.workspace_id,
            'client_name', pg_catalog.lower(pg_catalog.btrim(b.client_name)),
            'client_email', pg_catalog.lower(pg_catalog.btrim(b.client_email)),
            'plan_name', pg_catalog.btrim(b.plan_name), 'payment_method', b.payment_method,
            'appointment_date', b.appointment_date, 'appointment_time', b.appointment_time,
            'type', b.type, 'session_number', b.session_number
          ) ORDER BY b.id)::text, '[]'), 'UTF8'), 'sha256'), 'hex')
        FROM public.bookings b WHERE b.booking_group_id = i.booking_group_id
          AND b.workspace_id IS NOT DISTINCT FROM i.workspace_id)
    UNION ALL
    SELECT 'stale_processing_log_linked_to_intent', l.created_at
    FROM public.payment_logs l
    WHERE l.status = 'processing'
      AND l.created_at < pg_catalog.now() - interval '30 minutes'
      AND l.payment_id IS NOT NULL
      AND EXISTS (SELECT 1 FROM public.consultation_payment_intents i
        WHERE i.provider_payment_id = l.payment_id)
    UNION ALL
    SELECT 'late_provider_approval_after_terminal_state', observation.observed_at
    FROM public.consultation_provider_observations AS observation
    WHERE observation.disposition = 'late_approval_after_terminal_state'
    UNION ALL
    SELECT 'provider_observation_conflict', observation.observed_at
    FROM public.consultation_provider_observations AS observation
    WHERE observation.disposition = 'conflict'
  )
  SELECT d.code, pg_catalog.count(*)::bigint,
    floor(extract(epoch FROM (pg_catalog.now() - pg_catalog.min(d.observed_at))))::bigint
  FROM diagnostics d
  GROUP BY d.code
  ORDER BY d.code;
END;
$function$


CREATE OR REPLACE FUNCTION public.consume_public_rate_limit(p_endpoint text, p_fingerprint_hash text, p_bucket_start timestamp with time zone, p_hit_limit integer)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
DECLARE
  allowed BOOLEAN;
BEGIN
  IF p_endpoint IS NULL OR length(p_endpoint) = 0 OR length(p_endpoint) > 120
     OR p_fingerprint_hash IS NULL OR p_fingerprint_hash !~ '^[a-f0-9]{64}$'
     OR p_bucket_start IS NULL OR p_hit_limit IS NULL OR p_hit_limit < 1 OR p_hit_limit > 100000 THEN
    RAISE EXCEPTION 'invalid rate limit input' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.public_request_rate_limits (
    endpoint, fingerprint_hash, bucket_start, hit_count, updated_at
  )
  VALUES (p_endpoint, p_fingerprint_hash, p_bucket_start, 1, NOW())
  ON CONFLICT (endpoint, fingerprint_hash, bucket_start)
  DO UPDATE SET
    hit_count = public.public_request_rate_limits.hit_count + 1,
    updated_at = NOW()
  RETURNING hit_count <= p_hit_limit INTO allowed;

  RETURN allowed;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_consultation_payment_intent(p_booking_group_id text, p_capability_hash text, p_idempotency_key text, p_expected_amount_cents bigint, p_payment_method text)
 RETURNS TABLE(intent_id uuid, workspace_id uuid, booking_group_id text, amount_cents bigint, currency text, payment_method text, status text, provider_payment_id text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_group_id text := pg_catalog.btrim(p_booking_group_id);
  v_now timestamptz := pg_catalog.now();
  v_row_count bigint;
  v_workspace_count bigint;
  v_email_count bigint;
  v_plan_count bigint;
  v_method_count bigint;
  v_group_payable boolean;
  v_workspace_id uuid;
  v_capability public.public_booking_checkout_capabilities%ROWTYPE;
  v_existing public.consultation_payment_intents%ROWTYPE;
  v_existing_count bigint;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  ) IS DISTINCT FROM 'service_role'
    OR v_group_id IS NULL
    OR pg_catalog.char_length(v_group_id) NOT BETWEEN 8 AND 120
    OR p_capability_hash IS NULL
    OR p_capability_hash !~ '^[a-f0-9]{64}$'
    OR p_idempotency_key IS NULL
    OR p_idempotency_key !~ '^[a-f0-9]{64}$'
    OR p_expected_amount_cents IS NULL
    OR p_expected_amount_cents <= 0
    OR p_payment_method IS NULL
    OR p_payment_method NOT IN ('pix', 'card') THEN
    RETURN;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('consultation-checkout:' || v_group_id, 0)
  );

  -- Idempotent retries return the persisted result before checking capability
  -- expiry or current booking state. A reused key with changed fields fails.
  SELECT pg_catalog.count(*) INTO v_existing_count
  FROM public.consultation_payment_intents AS intent
  WHERE intent.booking_group_id = v_group_id
    AND intent.idempotency_key = p_idempotency_key;

  IF v_existing_count > 1 THEN
    RETURN;
  ELSIF v_existing_count = 1 THEN
    SELECT intent.* INTO v_existing
    FROM public.consultation_payment_intents AS intent
    WHERE intent.booking_group_id = v_group_id
      AND intent.idempotency_key = p_idempotency_key;

    IF v_existing.amount_cents <> p_expected_amount_cents
      OR v_existing.payment_method <> p_payment_method THEN
      RETURN;
    END IF;

    RETURN QUERY
    SELECT v_existing.id, v_existing.workspace_id, v_existing.booking_group_id,
      v_existing.amount_cents, v_existing.currency, v_existing.payment_method,
      v_existing.status, v_existing.provider_payment_id;
    RETURN;
  END IF;

  SELECT capability.* INTO v_capability
  FROM public.public_booking_checkout_capabilities AS capability
  WHERE capability.booking_group_id = v_group_id
    AND capability.capability_hash = p_capability_hash
    AND capability.expires_at > v_now
  FOR UPDATE;
  IF NOT FOUND THEN
    RETURN;
  END IF;

  SELECT
    pg_catalog.count(*),
    pg_catalog.count(DISTINCT coalesce(booking.workspace_id::text, '__legacy__')),
    pg_catalog.count(DISTINCT pg_catalog.lower(pg_catalog.btrim(booking.client_email))),
    pg_catalog.count(DISTINCT pg_catalog.btrim(booking.plan_name)),
    pg_catalog.count(DISTINCT booking.payment_method),
    pg_catalog.bool_and(
      booking.status = 'pending'
      AND booking.payment_status = 'pending'
      AND booking.payment_method IN ('pix', 'card')
      AND nullif(pg_catalog.btrim(booking.client_email), '') IS NOT NULL
      AND nullif(pg_catalog.btrim(booking.plan_name), '') IS NOT NULL
    ),
    (pg_catalog.array_agg(booking.workspace_id))[1]
  INTO v_row_count, v_workspace_count, v_email_count, v_plan_count, v_method_count,
    v_group_payable, v_workspace_id
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_group_id;

  IF v_row_count = 0 OR v_workspace_count <> 1 OR v_email_count <> 1
    OR v_plan_count <> 1 OR v_method_count <> 1
    OR v_group_payable IS DISTINCT FROM true
    OR v_workspace_id IS NOT NULL
    OR v_capability.workspace_id IS DISTINCT FROM v_workspace_id THEN
    RETURN;
  END IF;

  INSERT INTO public.consultation_payment_intents (
    workspace_id, booking_group_id, amount_cents, currency, payment_method,
    idempotency_key, status, created_at, updated_at
  ) VALUES (
    v_workspace_id, v_group_id, p_expected_amount_cents, 'BRL', p_payment_method,
    p_idempotency_key, 'creating', v_now, v_now
  ) RETURNING * INTO v_existing;

  RETURN QUERY
  SELECT v_existing.id, v_existing.workspace_id, v_existing.booking_group_id,
    v_existing.amount_cents, v_existing.currency, v_existing.payment_method,
    v_existing.status, v_existing.provider_payment_id;
EXCEPTION
  WHEN unique_violation THEN
    -- Covers a concurrent/replayed key or another active intent. Only return
    -- the exact matching persisted request; never convert a collision to success.
    SELECT intent.* INTO v_existing
    FROM public.consultation_payment_intents AS intent
    WHERE intent.booking_group_id = v_group_id
      AND intent.idempotency_key = p_idempotency_key
      AND intent.amount_cents = p_expected_amount_cents
      AND intent.payment_method = p_payment_method;
    IF FOUND THEN
      RETURN QUERY
      SELECT v_existing.id, v_existing.workspace_id, v_existing.booking_group_id,
        v_existing.amount_cents, v_existing.currency, v_existing.payment_method,
        v_existing.status, v_existing.provider_payment_id;
    END IF;
    RETURN;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_consultation_payment_intent_v2(p_booking_group_id text, p_capability_hash text, p_idempotency_key text, p_expected_amount_cents bigint, p_payment_method text, p_expected_plan_name text)
 RETURNS TABLE(intent_id uuid, workspace_id uuid, booking_group_id text, amount_cents bigint, currency text, payment_method text, status text, provider_payment_id text, customer_email text, customer_name text, plan_name text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_group_id text := pg_catalog.btrim(p_booking_group_id);
  v_expected_plan text := pg_catalog.btrim(p_expected_plan_name);
  v_now timestamptz := pg_catalog.now();
  v_row_count bigint;
  v_workspace_count bigint;
  v_email_count bigint;
  v_name_count bigint;
  v_plan_count bigint;
  v_method_count bigint;
  v_existing_count bigint;
  v_snapshot_hash text;
  v_group_payable boolean;
  v_has_existing boolean := false;
  v_workspace_id uuid;
  v_email text;
  v_name text;
  v_plan text;
  v_capability public.public_booking_checkout_capabilities%ROWTYPE;
  v_intent public.consultation_payment_intents%ROWTYPE;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  ) IS DISTINCT FROM 'service_role'
    OR v_group_id IS NULL
    OR pg_catalog.char_length(v_group_id) NOT BETWEEN 8 AND 120
    OR p_capability_hash IS NULL OR p_capability_hash !~ '^[a-f0-9]{64}$'
    OR p_idempotency_key IS NULL OR p_idempotency_key !~ '^[a-f0-9]{64}$'
    OR p_expected_amount_cents IS NULL OR p_expected_amount_cents <= 0
    OR p_payment_method IS NULL OR p_payment_method NOT IN ('pix', 'card')
    OR v_expected_plan IS NULL OR v_expected_plan = '' THEN
    RETURN;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('consultation-checkout:' || v_group_id, 0)
  );

  -- Use the same intent-then-bookings lock order as finalization to avoid a
  -- deadlock between an idempotent checkout retry and a concurrent webhook.
  SELECT pg_catalog.count(*) INTO v_existing_count
  FROM public.consultation_payment_intents AS intent
  WHERE intent.booking_group_id = v_group_id
    AND intent.idempotency_key = p_idempotency_key;
  IF v_existing_count > 1 THEN
    RETURN;
  ELSIF v_existing_count = 1 THEN
    SELECT intent.* INTO v_intent
    FROM public.consultation_payment_intents AS intent
    WHERE intent.booking_group_id = v_group_id
      AND intent.idempotency_key = p_idempotency_key
    FOR UPDATE;
    v_has_existing := true;
  END IF;

  -- Lock and validate the source group before creating any intent. All customer
  -- fields in the response are derived from these rows, never caller input.
  PERFORM booking.id
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_group_id
  ORDER BY booking.id
  FOR UPDATE;

  SELECT
    pg_catalog.count(*),
    pg_catalog.count(DISTINCT coalesce(booking.workspace_id::text, '__legacy__')),
    pg_catalog.count(DISTINCT pg_catalog.lower(pg_catalog.btrim(booking.client_email))),
    pg_catalog.count(DISTINCT pg_catalog.lower(pg_catalog.btrim(booking.client_name))),
    pg_catalog.count(DISTINCT pg_catalog.btrim(booking.plan_name)),
    pg_catalog.count(DISTINCT booking.payment_method),
    pg_catalog.bool_and(
      booking.status = 'pending'
      AND booking.payment_status = 'pending'
      AND booking.payment_method IN ('pix', 'card')
      AND nullif(pg_catalog.btrim(booking.client_email), '') IS NOT NULL
      AND nullif(pg_catalog.btrim(booking.client_name), '') IS NOT NULL
      AND nullif(pg_catalog.btrim(booking.plan_name), '') IS NOT NULL
    ),
    (pg_catalog.array_agg(booking.workspace_id))[1],
    (pg_catalog.array_agg(pg_catalog.lower(pg_catalog.btrim(booking.client_email)) ORDER BY booking.id))[1],
    (pg_catalog.array_agg(pg_catalog.btrim(booking.client_name) ORDER BY booking.id))[1],
    (pg_catalog.array_agg(pg_catalog.btrim(booking.plan_name) ORDER BY booking.id))[1]
  INTO v_row_count, v_workspace_count, v_email_count, v_name_count, v_plan_count,
    v_method_count,
    v_group_payable, v_workspace_id, v_email, v_name, v_plan
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_group_id;

  IF v_row_count = 0 OR v_workspace_count <> 1 OR v_email_count <> 1
    OR v_name_count <> 1 OR v_plan_count <> 1 OR v_method_count <> 1
    OR v_group_payable IS DISTINCT FROM true
    OR v_workspace_id IS NOT NULL
    OR v_plan IS DISTINCT FROM v_expected_plan THEN
    RETURN;
  END IF;

  SELECT pg_catalog.encode(
    extensions.digest(
      pg_catalog.convert_to(
        coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
          'id', booking.id,
          'workspace_id', booking.workspace_id,
          'client_name', pg_catalog.lower(pg_catalog.btrim(booking.client_name)),
          'client_email', pg_catalog.lower(pg_catalog.btrim(booking.client_email)),
          'plan_name', pg_catalog.btrim(booking.plan_name),
          'payment_method', booking.payment_method,
          'appointment_date', booking.appointment_date,
          'appointment_time', booking.appointment_time,
          'type', booking.type,
          'session_number', booking.session_number
        ) ORDER BY booking.id)::text, '[]'),
        'UTF8'
      ),
      'sha256'
    ), 'hex'
  ) INTO v_snapshot_hash
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_group_id;

  IF v_has_existing THEN
    IF v_intent.workspace_id IS DISTINCT FROM v_workspace_id THEN
      RETURN;
    END IF;
    SELECT capability.* INTO v_capability
    FROM public.public_booking_checkout_capabilities AS capability
    WHERE capability.booking_group_id = v_group_id
      AND capability.workspace_id IS NOT DISTINCT FROM v_workspace_id
      AND capability.capability_hash = p_capability_hash
    FOR UPDATE;
    IF NOT FOUND THEN
      RETURN;
    END IF;
    IF v_intent.amount_cents <> p_expected_amount_cents
      OR v_intent.payment_method <> p_payment_method
      OR v_intent.booking_snapshot_hash IS NULL
      OR v_intent.booking_snapshot_hash IS DISTINCT FROM v_snapshot_hash
      OR v_capability.payment_intent_id IS DISTINCT FROM v_intent.id THEN
      RETURN;
    END IF;
  ELSE
    SELECT capability.* INTO v_capability
    FROM public.public_booking_checkout_capabilities AS capability
    WHERE capability.booking_group_id = v_group_id
      AND capability.capability_hash = p_capability_hash
      AND capability.expires_at > v_now
    FOR UPDATE;
    IF NOT FOUND OR v_capability.workspace_id IS DISTINCT FROM v_workspace_id THEN
      RETURN;
    END IF;
    IF v_capability.payment_intent_id IS NOT NULL THEN
      RETURN;
    END IF;

    INSERT INTO public.consultation_payment_intents (
      workspace_id, booking_group_id, amount_cents, currency,
      payment_method, idempotency_key, status, booking_snapshot_hash,
      created_at, updated_at
    ) VALUES (
      v_workspace_id, v_group_id, p_expected_amount_cents, 'BRL',
      p_payment_method, p_idempotency_key, 'creating', v_snapshot_hash,
      v_now, v_now
    ) RETURNING * INTO v_intent;

    UPDATE public.public_booking_checkout_capabilities AS capability
    SET payment_intent_id = v_intent.id, updated_at = v_now
    WHERE capability.id = v_capability.id
      AND capability.payment_intent_id IS NULL;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'checkout capability was claimed concurrently'
        USING ERRCODE = '40001';
    END IF;
  END IF;

  RETURN QUERY SELECT v_intent.id, v_intent.workspace_id, v_intent.booking_group_id,
    v_intent.amount_cents, v_intent.currency, v_intent.payment_method,
    v_intent.status, v_intent.provider_payment_id, v_email, v_name, v_plan;
EXCEPTION
  WHEN unique_violation THEN
    RETURN;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_patient_portal_link_invitation(p_workspace_id uuid, p_patient_id bigint, p_created_by uuid, p_token_hash text, p_expires_at timestamp with time zone)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_invitation_id uuid;
BEGIN
  IF auth.role() IS DISTINCT FROM 'service_role'
    OR p_workspace_id IS NULL
    OR p_patient_id IS NULL
    OR p_created_by IS NULL
    OR p_token_hash IS NULL
    OR p_token_hash !~ '^[a-f0-9]{64}$'
    OR p_expires_at IS NULL
    OR p_expires_at <= pg_catalog.now()
    OR p_expires_at > pg_catalog.now() + interval '24 hours' THEN
    RETURN NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.workspaces AS workspace
    WHERE workspace.id = p_workspace_id
  ) THEN
    RETURN NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.workspace_members AS member
    WHERE member.workspace_id = p_workspace_id
      AND member.user_id = p_created_by
      AND member.role = 'owner'
      AND member.status = 'active'
  ) THEN
    RETURN NULL;
  END IF;

  PERFORM 1 FROM public.patients AS patient
  WHERE patient.id = p_patient_id
    AND patient.workspace_id = p_workspace_id
    AND patient.workspace_id IS NOT NULL
  FOR KEY SHARE;
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_workspace_id::text || ':' || p_patient_id::text, 0)
  );

  IF EXISTS (
    SELECT 1 FROM public.patient_portal_workspace_links AS link
    WHERE link.workspace_id = p_workspace_id
      AND link.patient_id = p_patient_id
      AND link.status = 'active'
  ) THEN
    RETURN NULL;
  END IF;

  UPDATE public.patient_portal_link_invitations AS invitation
  SET status = 'revoked', revoked_by = p_created_by,
      revoked_at = pg_catalog.now(), updated_at = pg_catalog.now()
  WHERE invitation.workspace_id = p_workspace_id
    AND invitation.patient_id = p_patient_id
    AND invitation.status = 'pending';

  INSERT INTO public.patient_portal_link_invitations (
    workspace_id, patient_id, created_by, token_hash, expires_at
  ) VALUES (
    p_workspace_id, p_patient_id, p_created_by, p_token_hash, p_expires_at
  )
  RETURNING id INTO v_invitation_id;

  RETURN v_invitation_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workout_plan_from_preset(p_patient_id bigint, p_preset_version_id bigint)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_preset public.workout_preset_versions%ROWTYPE;
  v_patient_workspace uuid;
  v_plan_id bigint;
  v_plan_version_id bigint;
  v_source_session record;
  v_target_session_id bigint;
BEGIN
  SELECT * INTO v_preset FROM public.workout_preset_versions
  WHERE id = p_preset_version_id AND status = 'published';
  SELECT workspace_id INTO v_patient_workspace FROM public.patients WHERE id = p_patient_id;
  IF NOT FOUND OR v_preset.id IS NULL OR NOT public.can_manage_workout_library(v_preset.workspace_id)
     OR v_patient_workspace IS DISTINCT FROM v_preset.workspace_id
     OR NOT public.can_manage_clinical_patient_scope(p_patient_id, v_patient_workspace) THEN
    RAISE EXCEPTION 'published preset and patient must share an authorized workspace';
  END IF;

  INSERT INTO public.workout_plans(patient_id) VALUES (p_patient_id) RETURNING id INTO v_plan_id;
  INSERT INTO public.workout_plan_versions(
    workout_plan_id, title, goal, frequency, valid_from, valid_until, general_notes,
    status, version, origin_type, source_preset_version_id
  ) VALUES (
    v_plan_id, v_preset.title, v_preset.goal, v_preset.frequency, v_preset.valid_from,
    v_preset.valid_until, v_preset.general_notes, 'draft', 1, 'preset', v_preset.id
  ) RETURNING id INTO v_plan_version_id;

  FOR v_source_session IN
    SELECT * FROM public.workout_preset_sessions WHERE version_id = p_preset_version_id ORDER BY sort_order, id
  LOOP
    INSERT INTO public.workout_sessions(version_id, title, notes, sort_order)
      VALUES (v_plan_version_id, v_source_session.title, v_source_session.notes, v_source_session.sort_order)
      RETURNING id INTO v_target_session_id;
    INSERT INTO public.workout_plan_exercises(
      session_id, name, sets, repetitions, reference_load, rest, instructions, demo_url, sort_order
    )
    SELECT v_target_session_id, exercise.name, exercise.sets, exercise.repetitions,
           exercise.reference_load, exercise.rest, exercise.instructions, exercise.demo_url, exercise.sort_order
    FROM public.workout_preset_exercises AS exercise WHERE exercise.session_id = v_source_session.id;
  END LOOP;
  RETURN v_plan_version_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workout_preset(p_workspace_id uuid, p_name text, p_description text DEFAULT ''::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE v_preset_id bigint;
BEGIN
  IF NOT public.can_manage_workout_library(p_workspace_id) THEN
    RAISE EXCEPTION 'active workspace manager required';
  END IF;
  INSERT INTO public.workout_presets(workspace_id, name, description, created_by)
    VALUES (p_workspace_id, btrim(p_name), coalesce(p_description, ''), auth.uid())
    RETURNING id INTO v_preset_id;
  INSERT INTO public.workout_preset_versions(workspace_id, preset_id, version, title, created_by)
    VALUES (p_workspace_id, v_preset_id, 1, btrim(p_name), auth.uid());
  RETURN v_preset_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workout_preset_from_plan_version(p_source_plan_version_id bigint, p_name text DEFAULT NULL::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_source record;
  v_preset_id bigint;
  v_preset_version_id bigint;
  v_source_session record;
  v_target_session_id bigint;
BEGIN
  SELECT version_row.id, version_row.title, version_row.goal, version_row.frequency,
         version_row.valid_from, version_row.valid_until, version_row.general_notes,
         plan.patient_id, plan.workspace_id
    INTO v_source
  FROM public.workout_plan_versions AS version_row
  JOIN public.workout_plans AS plan ON plan.id = version_row.workout_plan_id
    AND plan.workspace_id IS NOT DISTINCT FROM version_row.workspace_id
  WHERE version_row.id = p_source_plan_version_id AND version_row.status IN ('draft', 'published')
  FOR SHARE OF version_row;
  IF NOT FOUND OR v_source.workspace_id IS NULL
     OR NOT public.can_manage_workout_library(v_source.workspace_id)
     OR NOT public.can_manage_clinical_patient_scope(v_source.patient_id, v_source.workspace_id) THEN
     RAISE EXCEPTION 'editable or published workout version in an authorized workspace required';
  END IF;

  INSERT INTO public.workout_presets(workspace_id, name, description, created_by)
  VALUES (v_source.workspace_id, coalesce(nullif(btrim(p_name), ''), v_source.title),
          format('Criado a partir da versão %s da ficha.', p_source_plan_version_id), auth.uid())
  RETURNING id INTO v_preset_id;
  INSERT INTO public.workout_preset_versions(
    workspace_id, preset_id, version, source_plan_version_id, title, goal,
    frequency, valid_from, valid_until, general_notes, created_by
  ) VALUES (
    v_source.workspace_id, v_preset_id, 1, p_source_plan_version_id, v_source.title,
    v_source.goal, v_source.frequency, v_source.valid_from, v_source.valid_until,
    v_source.general_notes, auth.uid()
  ) RETURNING id INTO v_preset_version_id;

  FOR v_source_session IN
    SELECT * FROM public.workout_sessions WHERE version_id = p_source_plan_version_id ORDER BY sort_order, id
  LOOP
    INSERT INTO public.workout_preset_sessions(workspace_id, version_id, title, notes, sort_order)
      VALUES (v_source.workspace_id, v_preset_version_id, v_source_session.title, v_source_session.notes, v_source_session.sort_order)
      RETURNING id INTO v_target_session_id;
    INSERT INTO public.workout_preset_exercises(
      workspace_id, session_id, name, sets, repetitions, reference_load, rest, instructions, demo_url, sort_order
    )
    SELECT v_source.workspace_id, v_target_session_id, exercise.name, exercise.sets, exercise.repetitions,
           exercise.reference_load, exercise.rest, exercise.instructions, exercise.demo_url, exercise.sort_order
    FROM public.workout_plan_exercises AS exercise WHERE exercise.session_id = v_source_session.id;
  END LOOP;
  RETURN v_preset_version_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workout_preset_version(p_preset_id bigint)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_preset public.workout_presets%ROWTYPE;
  v_parent public.workout_preset_versions%ROWTYPE;
  v_new_version_id bigint;
  v_source_session record;
  v_target_session_id bigint;
BEGIN
  SELECT * INTO v_preset FROM public.workout_presets WHERE id = p_preset_id FOR UPDATE;
  IF NOT FOUND OR v_preset.archived_at IS NOT NULL
     OR NOT public.can_manage_workout_library(v_preset.workspace_id) THEN
    RAISE EXCEPTION 'active preset in an authorized workspace required';
  END IF;
  SELECT * INTO v_parent FROM public.workout_preset_versions
  WHERE preset_id = p_preset_id AND workspace_id = v_preset.workspace_id
    AND status IN ('published', 'archived')
  ORDER BY version DESC LIMIT 1;
  IF NOT FOUND THEN RAISE EXCEPTION 'a published preset version is required before creating a new version'; END IF;

  INSERT INTO public.workout_preset_versions(
    workspace_id, preset_id, version, parent_version_id, source_plan_version_id,
    title, goal, frequency, valid_from, valid_until, general_notes, created_by
  ) VALUES (
    v_parent.workspace_id, v_parent.preset_id, v_parent.version + 1, v_parent.id,
    v_parent.source_plan_version_id, v_parent.title, v_parent.goal, v_parent.frequency,
    v_parent.valid_from, v_parent.valid_until, v_parent.general_notes, auth.uid()
  ) RETURNING id INTO v_new_version_id;

  FOR v_source_session IN
    SELECT * FROM public.workout_preset_sessions WHERE version_id = v_parent.id ORDER BY sort_order, id
  LOOP
    INSERT INTO public.workout_preset_sessions(workspace_id, version_id, title, notes, sort_order)
      VALUES (v_parent.workspace_id, v_new_version_id, v_source_session.title, v_source_session.notes, v_source_session.sort_order)
      RETURNING id INTO v_target_session_id;
    INSERT INTO public.workout_preset_exercises(
      workspace_id, session_id, catalog_exercise_id, name, sets, repetitions, reference_load, rest, instructions, demo_url, sort_order
    )
    SELECT v_parent.workspace_id, v_target_session_id, exercise.catalog_exercise_id, exercise.name,
           exercise.sets, exercise.repetitions, exercise.reference_load, exercise.rest,
           exercise.instructions, exercise.demo_url, exercise.sort_order
    FROM public.workout_preset_exercises AS exercise WHERE exercise.session_id = v_source_session.id;
  END LOOP;
  RETURN v_new_version_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workout_session_log(p_workout_session_id bigint, p_performed_at timestamp with time zone, p_difficulty smallint, p_notes text, p_exercises jsonb)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE v_log_id bigint; v_session record; v_item jsonb;
BEGIN
  SELECT s.id AS session_id, s.workspace_id, v.id AS version_id, v.status, p.patient_id
    INTO v_session FROM public.workout_sessions s
    JOIN public.workout_plan_versions v ON v.id=s.version_id AND v.workspace_id IS NOT DISTINCT FROM s.workspace_id
    JOIN public.workout_plans p ON p.id=v.workout_plan_id AND p.workspace_id IS NOT DISTINCT FROM v.workspace_id
    WHERE s.id=p_workout_session_id;
  IF NOT FOUND OR v_session.status <> 'published' THEN RAISE EXCEPTION 'published workout session not found'; END IF;
  INSERT INTO public.workout_session_logs(version_id,workout_session_id,patient_id,workspace_id,auth_user_id,performed_at,perceived_difficulty,notes)
    VALUES(v_session.version_id,v_session.session_id,v_session.patient_id,v_session.workspace_id,auth.uid(),COALESCE(p_performed_at,now()),p_difficulty,COALESCE(p_notes,''))
    RETURNING id INTO v_log_id;
  FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_exercises,'[]'::jsonb)) LOOP
    INSERT INTO public.workout_exercise_logs(session_log_id,exercise_id,exercise_name,load_used,notes)
      SELECT v_log_id,e.id,e.name,COALESCE(v_item->>'load_used',''),COALESCE(v_item->>'notes','')
      FROM public.workout_plan_exercises e JOIN public.workout_sessions s ON s.id=e.session_id AND s.workspace_id IS NOT DISTINCT FROM e.workspace_id
      WHERE e.id=(v_item->>'exercise_id')::bigint AND s.id=v_session.session_id;
    IF NOT FOUND THEN RAISE EXCEPTION 'exercise does not belong to workout session'; END IF;
  END LOOP;
  RETURN v_log_id;
END; $function$


CREATE OR REPLACE FUNCTION public.create_workout_session_log_v2(p_workout_session_id bigint, p_performed_at timestamp with time zone, p_difficulty smallint, p_notes text, p_exercises jsonb, p_request_id uuid)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_log_id bigint;
  v_session record;
  v_item jsonb;
  v_fingerprint text;
  v_existing_fingerprint text;
BEGIN
  IF auth.uid() IS NULL OR p_request_id IS NULL THEN
    RAISE EXCEPTION 'authenticated request id required';
  END IF;
  IF jsonb_typeof(coalesce(p_exercises, '[]'::jsonb)) <> 'array' THEN
    RAISE EXCEPTION 'exercises must be a JSON array';
  END IF;
  IF jsonb_array_length(coalesce(p_exercises, '[]'::jsonb)) > 250 THEN
    RAISE EXCEPTION 'too many exercise logs';
  END IF;

  v_fingerprint := md5(concat_ws('|',
    p_workout_session_id::text,
    coalesce(p_performed_at::text, ''),
    coalesce(p_difficulty::text, ''),
    coalesce(p_notes, ''),
    coalesce(p_exercises, '[]'::jsonb)::text
  ));

  SELECT id, request_fingerprint INTO v_log_id, v_existing_fingerprint
  FROM public.workout_session_logs
  WHERE auth_user_id = auth.uid() AND request_id = p_request_id;
  IF FOUND THEN
    IF v_existing_fingerprint IS DISTINCT FROM v_fingerprint THEN
      RAISE EXCEPTION 'request id already used with different workout payload';
    END IF;
    RETURN v_log_id;
  END IF;

  SELECT session_row.id AS session_id,
         session_row.workspace_id,
         version_row.id AS version_id,
         version_row.status,
         plan_row.patient_id
  INTO v_session
  FROM public.workout_sessions AS session_row
  JOIN public.workout_plan_versions AS version_row
    ON version_row.id = session_row.version_id
    AND version_row.workspace_id IS NOT DISTINCT FROM session_row.workspace_id
  JOIN public.workout_plans AS plan_row
    ON plan_row.id = version_row.workout_plan_id
    AND plan_row.workspace_id IS NOT DISTINCT FROM version_row.workspace_id
  WHERE session_row.id = p_workout_session_id;

  IF NOT FOUND OR v_session.status <> 'published' THEN
    RAISE EXCEPTION 'published workout session not found';
  END IF;

  INSERT INTO public.workout_session_logs(
    version_id, workout_session_id, patient_id, workspace_id, auth_user_id,
    performed_at, perceived_difficulty, notes, request_id, request_fingerprint
  ) VALUES (
    v_session.version_id, v_session.session_id, v_session.patient_id,
    v_session.workspace_id, auth.uid(), coalesce(p_performed_at, now()),
    p_difficulty, left(coalesce(p_notes, ''), 4000), p_request_id, v_fingerprint
  )
  ON CONFLICT (auth_user_id, request_id) WHERE request_id IS NOT NULL DO NOTHING
  RETURNING id INTO v_log_id;

  IF v_log_id IS NULL THEN
    SELECT id, request_fingerprint INTO v_log_id, v_existing_fingerprint
    FROM public.workout_session_logs
    WHERE auth_user_id = auth.uid() AND request_id = p_request_id;
    IF v_existing_fingerprint IS DISTINCT FROM v_fingerprint THEN
      RAISE EXCEPTION 'request id already used with different workout payload';
    END IF;
    RETURN v_log_id;
  END IF;

  FOR v_item IN
    SELECT DISTINCT ON (value->>'exercise_id') value
    FROM jsonb_array_elements(coalesce(p_exercises, '[]'::jsonb))
    ORDER BY value->>'exercise_id'
  LOOP
    INSERT INTO public.workout_exercise_logs(
      session_log_id, exercise_id, exercise_name, load_used, notes
    )
    SELECT v_log_id, exercise_row.id, exercise_row.name,
           left(coalesce(v_item->>'load_used', ''), 200),
           left(coalesce(v_item->>'notes', ''), 2000)
    FROM public.workout_plan_exercises AS exercise_row
    JOIN public.workout_sessions AS session_row
      ON session_row.id = exercise_row.session_id
      AND session_row.workspace_id IS NOT DISTINCT FROM exercise_row.workspace_id
    WHERE exercise_row.id = (v_item->>'exercise_id')::bigint
      AND session_row.id = v_session.session_id;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'exercise does not belong to workout session';
    END IF;
  END LOOP;

  RETURN v_log_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workspace_booking_atomic(p_workspace_id uuid, p_service_id uuid, p_patient_name text, p_patient_email text, p_patient_phone text, p_booking_date date, p_booking_time time without time zone, p_service_duration_min integer, p_total_amount_cents integer, p_platform_fee_cents integer, p_repasse_amount_cents integer, p_pending_ttl_min integer DEFAULT 15)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
DECLARE
  v_settings public.workspace_booking_settings%ROWTYPE;
  v_service public.workspace_booking_services%ROWTYPE;
  v_new_start integer;
  v_new_end integer;
  v_buffer_minutes integer;
  v_expected_fee integer;
  v_id uuid;
BEGIN
  IF p_workspace_id IS NULL
    OR p_service_id IS NULL
    OR p_booking_date IS NULL
    OR p_booking_time IS NULL
    OR p_pending_ttl_min NOT BETWEEN 1 AND 60
    OR p_patient_name IS NULL OR length(btrim(p_patient_name)) NOT BETWEEN 1 AND 160
    OR p_patient_email IS NULL OR length(btrim(p_patient_email)) NOT BETWEEN 3 AND 254
  THEN
    RAISE EXCEPTION 'BOOKING_UNAVAILABLE' USING ERRCODE = 'P0001';
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_workspace_id::text || p_booking_date::text, 0)
  );

  SELECT setting.*
  INTO v_settings
  FROM public.workspace_booking_settings AS setting
  WHERE setting.workspace_id = p_workspace_id
    AND setting.active = true
  FOR KEY SHARE;

  IF NOT FOUND
    OR p_booking_date < CURRENT_DATE
    OR p_booking_date > CURRENT_DATE + v_settings.max_advance_days
    OR p_booking_date + p_booking_time < now() + make_interval(hours => v_settings.min_notice_hours)
  THEN
    RAISE EXCEPTION 'BOOKING_UNAVAILABLE' USING ERRCODE = 'P0001';
  END IF;

  SELECT service.*
  INTO v_service
  FROM public.workspace_booking_services AS service
  WHERE service.id = p_service_id
    AND service.workspace_id = p_workspace_id
    AND service.active = true
  FOR KEY SHARE;

  IF NOT FOUND
    OR p_service_duration_min IS DISTINCT FROM v_service.duration_min
    OR p_total_amount_cents IS DISTINCT FROM v_service.price_cents
  THEN
    RAISE EXCEPTION 'BOOKING_UNAVAILABLE' USING ERRCODE = 'P0001';
  END IF;

  v_expected_fee := round(v_service.price_cents * 0.05)::integer;
  IF p_platform_fee_cents IS DISTINCT FROM v_expected_fee
    OR p_repasse_amount_cents IS DISTINCT FROM v_service.price_cents - v_expected_fee
  THEN
    RAISE EXCEPTION 'BOOKING_UNAVAILABLE' USING ERRCODE = 'P0001';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.workspace_booking_blocked_dates AS blocked
    WHERE blocked.workspace_id = p_workspace_id
      AND blocked.blocked_date = p_booking_date
  ) OR NOT EXISTS (
    SELECT 1
    FROM public.workspace_booking_availability AS availability
    WHERE availability.workspace_id = p_workspace_id
      AND availability.active = true
      AND availability.day_of_week = extract(dow FROM p_booking_date)::integer
      AND p_booking_time >= availability.start_time
      AND p_booking_time + make_interval(mins => v_service.duration_min) <= availability.end_time
      AND mod(
        extract(hour FROM p_booking_time)::integer * 60
        + extract(minute FROM p_booking_time)::integer
        - extract(hour FROM availability.start_time)::integer * 60
        - extract(minute FROM availability.start_time)::integer,
        GREATEST(COALESCE(v_settings.slot_interval_min, v_service.duration_min), 1)
      ) = 0
  ) THEN
    RAISE EXCEPTION 'BOOKING_UNAVAILABLE' USING ERRCODE = 'P0001';
  END IF;

  v_new_start := extract(hour FROM p_booking_time)::integer * 60 + extract(minute FROM p_booking_time)::integer;
  v_new_end := v_new_start + v_service.duration_min;
  v_buffer_minutes := GREATEST(COALESCE(v_settings.buffer_minutes, 0), 0);

  IF EXISTS (
    SELECT 1
    FROM public.workspace_bookings AS booking
    WHERE booking.workspace_id = p_workspace_id
      AND booking.booking_date = p_booking_date
      AND (
        booking.status IN ('paid', 'confirmed', 'completed')
        OR (
          booking.status = 'pending_payment'
          AND booking.created_at > now() - make_interval(mins => p_pending_ttl_min)
        )
      )
      AND v_new_start < (
        extract(hour FROM booking.booking_time)::integer * 60
        + extract(minute FROM booking.booking_time)::integer
        + COALESCE(booking.service_duration_min, 60)
        + v_buffer_minutes
      )
      AND v_new_end + v_buffer_minutes > (
        extract(hour FROM booking.booking_time)::integer * 60
        + extract(minute FROM booking.booking_time)::integer
      )
  ) THEN
    RAISE EXCEPTION 'BOOKING_CONFLICT' USING ERRCODE = 'P0001';
  END IF;

  INSERT INTO public.workspace_bookings(
    workspace_id,
    service_id,
    patient_name,
    patient_email,
    patient_phone,
    booking_date,
    booking_time,
    status,
    total_amount_cents,
    platform_fee_cents,
    repasse_amount_cents,
    service_duration_min
  ) VALUES (
    p_workspace_id,
    p_service_id,
    btrim(p_patient_name),
    lower(btrim(p_patient_email)),
    nullif(btrim(p_patient_phone), ''),
    p_booking_date,
    p_booking_time,
    'pending_payment',
    v_service.price_cents,
    v_expected_fee,
    v_service.price_cents - v_expected_fee,
    v_service.duration_min
  )
  RETURNING id INTO v_id;

  RETURN v_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workspace_diet_template(p_workspace_id uuid, p_template jsonb, p_meals jsonb)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_template_id bigint; v_meal jsonb; v_meal_id bigint; v_sub jsonb; v_sub_id bigint; v_food jsonb; v_meal_order int := 0; v_sub_order int; v_food_order int; v_items jsonb;
BEGIN
  IF p_workspace_id IS NULL THEN RAISE EXCEPTION 'workspace_id obrigatorio'; END IF;
  IF NOT EXISTS (SELECT 1 FROM workspace_members WHERE workspace_id = p_workspace_id AND user_id = auth.uid() AND status = 'active') THEN RAISE EXCEPTION 'nao e membro ativo'; END IF;
  INSERT INTO diet_templates (name, description, strategy, total_kcal, protein_g, carbs_g, fat_g, workspace_id, is_active) VALUES (coalesce(nullif(btrim(p_template->>'name'), ''), 'Modelo'), nullif(p_template->>'description', ''), nullif(p_template->>'strategy', ''), (p_template->>'total_kcal')::numeric, (p_template->>'protein_g')::numeric, (p_template->>'carbs_g')::numeric, (p_template->>'fat_g')::numeric, p_workspace_id, true) RETURNING id INTO v_template_id;
  FOR v_meal IN SELECT * FROM jsonb_array_elements(coalesce(p_meals, '[]'::jsonb)) LOOP
    v_items := CASE WHEN jsonb_typeof(v_meal->'substitution_items') = 'array' THEN v_meal->'substitution_items' ELSE '[]'::jsonb END;
    INSERT INTO diet_template_meals (template_id, meal_name, time_suggestion, order_index, notes, substitution_items) VALUES (v_template_id, coalesce(nullif(btrim(v_meal->>'meal_name'), ''), 'Refeicao'), nullif(v_meal->>'time_suggestion', ''), v_meal_order, nullif(v_meal->>'notes', ''), v_items) RETURNING id INTO v_meal_id;
    v_food_order := 0;
    FOR v_food IN SELECT * FROM jsonb_array_elements(coalesce(v_meal->'foods', '[]'::jsonb)) LOOP
      IF coalesce(btrim(v_food->>'food_name'), '') <> '' THEN
        INSERT INTO diet_template_foods (template_meal_id, food_name, quantity, unit, household_measure, measure_amount, kcal_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, order_index, food_group, notes) VALUES (v_meal_id, btrim(v_food->>'food_name'), coalesce((v_food->>'quantity')::numeric, 0), coalesce(nullif(v_food->>'unit', ''), 'g'), nullif(v_food->>'household_measure', ''), (v_food->>'measure_amount')::numeric, coalesce((v_food->>'kcal_per_100g')::numeric, 0), coalesce((v_food->>'protein_per_100g')::numeric, 0), coalesce((v_food->>'carbs_per_100g')::numeric, 0), coalesce((v_food->>'fat_per_100g')::numeric, 0), v_food_order, nullif(v_food->>'food_group', ''), nullif(v_food->>'notes', ''));
        v_food_order := v_food_order + 1;
      END IF;
    END LOOP;
    v_sub_order := 0;
    FOR v_sub IN SELECT * FROM jsonb_array_elements(CASE WHEN jsonb_typeof(v_meal->'substitutions') = 'array' THEN v_meal->'substitutions' ELSE '[]'::jsonb END) LOOP
      INSERT INTO diet_template_meals (template_id, meal_name, time_suggestion, order_index, notes, is_substitution_of) VALUES (v_template_id, coalesce(nullif(btrim(v_sub->>'meal_name'), ''), 'Alternativa'), nullif(v_sub->>'time_suggestion', ''), v_sub_order, nullif(v_sub->>'notes', ''), v_meal_id) RETURNING id INTO v_sub_id;
      v_food_order := 0;
      FOR v_food IN SELECT * FROM jsonb_array_elements(coalesce(v_sub->'foods', '[]'::jsonb)) LOOP
        IF coalesce(btrim(v_food->>'food_name'), '') <> '' THEN
          INSERT INTO diet_template_foods (template_meal_id, food_name, quantity, unit, household_measure, measure_amount, kcal_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, order_index, food_group, notes) VALUES (v_sub_id, btrim(v_food->>'food_name'), coalesce((v_food->>'quantity')::numeric, 0), coalesce(nullif(v_food->>'unit', ''), 'g'), nullif(v_food->>'household_measure', ''), (v_food->>'measure_amount')::numeric, coalesce((v_food->>'kcal_per_100g')::numeric, 0), coalesce((v_food->>'protein_per_100g')::numeric, 0), coalesce((v_food->>'carbs_per_100g')::numeric, 0), coalesce((v_food->>'fat_per_100g')::numeric, 0), v_food_order, nullif(v_food->>'food_group', ''), nullif(v_food->>'notes', ''));
          v_food_order := v_food_order + 1;
        END IF;
      END LOOP;
      v_sub_order := v_sub_order + 1;
    END LOOP;
    v_meal_order := v_meal_order + 1;
  END LOOP;
  RETURN v_template_id;
END
$function$


CREATE OR REPLACE FUNCTION public.create_workspace_exam_request(p_workspace_id uuid, p_patient_id bigint, p_global_protocol_id bigint, p_items jsonb, p_notes text DEFAULT NULL::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$ DECLARE v_request_id bigint; v_patient_name text; v_item jsonb; v_count int := 0; BEGIN IF p_workspace_id IS NULL OR p_patient_id IS NULL OR p_items IS NULL OR jsonb_typeof(p_items) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'workspace, patient and items array are required'; END IF; IF jsonb_array_length(p_items) > 200 THEN RAISE EXCEPTION 'too many exam items'; END IF; IF NOT public.can_manage_workspace_clinical(p_workspace_id) THEN RAISE EXCEPTION 'active workspace membership required' USING ERRCODE = '42501'; END IF; SELECT patient.name INTO v_patient_name FROM public.patients patient WHERE patient.id = p_patient_id AND patient.workspace_id = p_workspace_id FOR SHARE; IF NOT FOUND THEN RAISE EXCEPTION 'patient does not belong to workspace'; END IF; IF p_global_protocol_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.global_exam_protocols gp WHERE gp.id = p_global_protocol_id) THEN RAISE EXCEPTION 'protocol not found'; END IF; INSERT INTO public.patient_exam_requests(patient_id, workspace_id, protocol_id, global_protocol_id, notes, status, status_key) VALUES (p_patient_id, p_workspace_id, NULL, p_global_protocol_id, nullif(btrim(coalesce(p_notes, '')), ''), 'Pendente', 'pending') RETURNING id INTO v_request_id; FOR v_item IN SELECT value FROM jsonb_array_elements(p_items) LOOP IF nullif(btrim(v_item->>'exam_name'), '') IS NULL OR nullif(v_item->>'global_exam_id', '') IS NULL THEN CONTINUE; END IF; INSERT INTO public.patient_exam_request_items(request_id, exam_id, global_exam_id, notes, exam_name, group_category, unit, ref_min, ref_max, target_male_min, target_male_max, target_female_min, target_female_max) VALUES (v_request_id, NULL, (v_item->>'global_exam_id')::bigint, nullif(btrim(coalesce(v_item->>'notes', '')), ''), btrim(v_item->>'exam_name'), nullif(v_item->>'group_category', ''), nullif(v_item->>'unit', ''), nullif(v_item->>'ref_min', '')::numeric, nullif(v_item->>'ref_max', '')::numeric, nullif(v_item->>'target_male_min', '')::numeric, nullif(v_item->>'target_male_max', '')::numeric, nullif(v_item->>'target_female_min', '')::numeric, nullif(v_item->>'target_female_max', '')::numeric) ON CONFLICT (request_id, global_exam_id) DO NOTHING; v_count := v_count + 1; END LOOP; INSERT INTO public.patient_audit_logs(workspace_id, patient_id, patient_name, section_key, section_label, action, entity_type, entity_id, summary, actor_email, changed_fields, metadata) VALUES (p_workspace_id, p_patient_id, v_patient_name, 'protocolos_exames', 'Protocolos de exames', 'create', 'exam_request', v_request_id, v_count::text || ' exame(s) solicitado(s).', auth.jwt() ->> 'email', ARRAY['items', 'notes', 'status'], jsonb_build_object('exams_count', v_count, 'global_protocol_id', p_global_protocol_id)); RETURN v_request_id; END $function$


CREATE OR REPLACE FUNCTION public.create_workspace_invitation(p_email text, p_workspace_name text, p_token_hash text, p_expires_at timestamp with time zone)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_email text := pg_catalog.lower(pg_catalog.btrim(coalesce(p_email, '')));
  v_invitation_id uuid;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  ) IS DISTINCT FROM 'service_role'
    OR v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    OR p_workspace_name IS NULL
    OR pg_catalog.char_length(pg_catalog.btrim(p_workspace_name)) NOT BETWEEN 1 AND 120
    OR p_token_hash IS NULL
    OR p_token_hash !~ '^[a-f0-9]{64}$'
    OR p_expires_at IS NULL
    OR p_expires_at < pg_catalog.now() + interval '1 minute'
    OR p_expires_at > pg_catalog.now() + interval '30 days' THEN
    RETURN NULL;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('workspace-invitation:' || v_email, 0)
  );

  IF EXISTS (
    SELECT 1
    FROM public.workspace_members AS member
    JOIN auth.users AS user_record ON user_record.id = member.user_id
    WHERE member.status = 'active'
      AND pg_catalog.lower(pg_catalog.btrim(user_record.email)) = v_email
  ) THEN
    RETURN NULL;
  END IF;

  INSERT INTO public.workspace_invitations (
    invited_email, workspace_name, token_hash, expires_at
  ) VALUES (
    v_email, pg_catalog.btrim(p_workspace_name), p_token_hash, p_expires_at
  )
  RETURNING id INTO v_invitation_id;

  RETURN v_invitation_id;
EXCEPTION WHEN unique_violation THEN
  RETURN NULL;
END;
$function$


CREATE OR REPLACE FUNCTION public.create_workspace_self_signup(p_workspace_name text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_user_id      uuid := auth.uid();
  v_workspace_id uuid;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'not_authenticated: usuário não autenticado';
  END IF;

  SELECT wm.workspace_id INTO v_workspace_id
  FROM workspace_members wm
  WHERE wm.user_id = v_user_id AND wm.role = 'owner' AND wm.status = 'active'
  LIMIT 1;

  IF v_workspace_id IS NOT NULL THEN
    RETURN v_workspace_id;
  END IF;

  IF char_length(trim(coalesce(p_workspace_name, ''))) NOT BETWEEN 1 AND 120 THEN
    RAISE EXCEPTION 'invalid_name: nome da clínica deve ter entre 1 e 120 caracteres';
  END IF;

  INSERT INTO workspaces (name)
  VALUES (trim(p_workspace_name))
  RETURNING id INTO v_workspace_id;

  INSERT INTO workspace_members (workspace_id, user_id, role, status)
  VALUES (v_workspace_id, v_user_id, 'owner', 'active');

  INSERT INTO workspace_subscriptions (workspace_id, plan, status, trial_ends_at)
  VALUES (v_workspace_id, 'starter', 'trialing', now() + interval '30 days');

  RETURN v_workspace_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.current_patient_can_access_booking_group(group_id text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.bookings b
    WHERE b.booking_group_id = group_id
      AND (
        b.patient_id = public.current_patient_id()
        OR lower(coalesce(b.client_email, '')) = public.current_patient_contact_email()
      )
  )
$function$


CREATE OR REPLACE FUNCTION public.current_patient_contact_email()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT lower(coalesce(p.email, ''))
  FROM public.patients p
  WHERE p.id = public.current_patient_id()
  LIMIT 1
$function$


CREATE OR REPLACE FUNCTION public.current_patient_id()
 RETURNS bigint
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT ppa.patient_id::bigint
  FROM public.patient_portal_accounts ppa
  WHERE ppa.auth_user_id = auth.uid()
    AND ppa.is_active = true
  ORDER BY ppa.updated_at DESC NULLS LAST, ppa.id DESC
  LIMIT 1
$function$


CREATE OR REPLACE FUNCTION public.current_patient_owns_exam_request(request_id bigint)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.patient_exam_requests per
    WHERE per.id = request_id
      AND per.patient_id = public.current_patient_id()
  )
$function$


CREATE OR REPLACE FUNCTION public.current_patient_owns_meal(meal_id bigint)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.meals m
    JOIN public.meal_plans mp ON mp.id = m.plan_id
    WHERE m.id = meal_id
      AND mp.patient_id = public.current_patient_id()
  )
$function$


CREATE OR REPLACE FUNCTION public.current_patient_owns_plan(plan_id bigint)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.meal_plans mp
    WHERE mp.id = plan_id
      AND mp.patient_id = public.current_patient_id()
  )
$function$


CREATE OR REPLACE FUNCTION public.current_user_email()
 RETURNS text
 LANGUAGE sql
 STABLE
AS $function$
  SELECT lower(nullif(coalesce(auth.jwt() ->> 'email', ''), ''))
$function$


CREATE OR REPLACE FUNCTION public.delete_workspace_diet_template(p_workspace_id uuid, p_template_id bigint)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ declare v_id bigint; begin if p_workspace_id is null or p_template_id is null then raise exception 'workspace_id e template_id sao obrigatorios'; end if; if not exists (select 1 from workspace_members where workspace_id=p_workspace_id and user_id=auth.uid() and status='active') then raise exception 'Usuario nao e membro ativo deste workspace'; end if; update diet_templates set is_active=false where id=p_template_id and workspace_id=p_workspace_id returning id into v_id; if v_id is null then raise exception 'Modelo nao encontrado neste workspace'; end if; return v_id; end; $function$


CREATE OR REPLACE FUNCTION public.derive_consultation_record_workspace()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_booking_workspace_id uuid;
  v_booking_group_id public.bookings.booking_group_id%TYPE;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.workspace_id IS DISTINCT FROM OLD.workspace_id THEN
      RAISE EXCEPTION 'workspace scope is immutable on existing consultation records'
        USING ERRCODE = '42501';
    END IF;
    IF NEW.booking_id IS NOT DISTINCT FROM OLD.booking_id
      AND NEW.booking_group_id IS NOT DISTINCT FROM OLD.booking_group_id THEN
      RETURN NEW;
    END IF;
    IF NEW.booking_id IS NULL THEN
      IF OLD.workspace_id IS NOT NULL THEN
        RAISE EXCEPTION 'scoped consultation cannot be detached from its booking'
          USING ERRCODE = '42501';
      END IF;
      RETURN NEW;
    END IF;

    SELECT booking.workspace_id, booking.booking_group_id
      INTO v_booking_workspace_id, v_booking_group_id
    FROM public.bookings AS booking
      WHERE booking.id = NEW.booking_id
      FOR SHARE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'consultation booking does not exist' USING ERRCODE = '23503';
    END IF;
    IF NEW.booking_group_id IS DISTINCT FROM v_booking_group_id THEN
      RAISE EXCEPTION 'consultation booking/group pair is inconsistent'
        USING ERRCODE = '23514';
    END IF;
    IF v_booking_workspace_id IS DISTINCT FROM OLD.workspace_id THEN
      RAISE EXCEPTION 'consultation relation cannot cross workspace scope'
        USING ERRCODE = '42501';
    END IF;
    RETURN NEW;
  END IF;

  IF NEW.booking_id IS NULL THEN
    RAISE EXCEPTION 'consultation requires an exact booking'
      USING ERRCODE = '23514';
  END IF;

  SELECT booking.workspace_id, booking.booking_group_id
    INTO v_booking_workspace_id, v_booking_group_id
  FROM public.bookings AS booking
  WHERE booking.id = NEW.booking_id
  FOR SHARE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'consultation booking does not exist' USING ERRCODE = '23503';
  END IF;
  IF NEW.booking_group_id IS DISTINCT FROM v_booking_group_id THEN
    RAISE EXCEPTION 'consultation booking/group pair is inconsistent'
      USING ERRCODE = '23514';
  END IF;
  IF v_booking_workspace_id IS NULL THEN
    RAISE EXCEPTION 'consultation booking has no workspace'
      USING ERRCODE = '23514';
  END IF;
  IF NEW.workspace_id IS NOT NULL
    AND NEW.workspace_id IS DISTINCT FROM v_booking_workspace_id THEN
    RAISE EXCEPTION 'consultation workspace does not match its booking'
      USING ERRCODE = '23514';
  END IF;
  NEW.workspace_id := v_booking_workspace_id;

  RETURN NEW;
END
$function$


CREATE OR REPLACE FUNCTION public.derive_patient_photo_workspace()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_parent_workspace_id uuid;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.workspace_id IS DISTINCT FROM OLD.workspace_id THEN
      RAISE EXCEPTION 'patient photo workspace scope is immutable'
        USING ERRCODE = '42501';
    END IF;
    IF NEW.patient_id IS NOT DISTINCT FROM OLD.patient_id THEN
      RETURN NEW;
    END IF;
  END IF;

  SELECT patient.workspace_id INTO v_parent_workspace_id
  FROM public.patients AS patient
  WHERE patient.id = NEW.patient_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'patient photo parent does not exist'
      USING ERRCODE = '23503';
  END IF;

  IF TG_OP = 'UPDATE' AND v_parent_workspace_id IS DISTINCT FROM OLD.workspace_id THEN
    RAISE EXCEPTION 'patient photo cannot move between workspace scopes'
      USING ERRCODE = '42501';
  END IF;
  IF NEW.workspace_id IS NOT NULL
    AND NEW.workspace_id IS DISTINCT FROM v_parent_workspace_id THEN
    RAISE EXCEPTION 'patient photo workspace does not match its patient'
      USING ERRCODE = '42501';
  END IF;

  NEW.workspace_id := v_parent_workspace_id;
  RETURN NEW;
END
$function$


CREATE OR REPLACE FUNCTION public.derive_workout_workspace()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_workspace uuid;
BEGIN
 IF TG_TABLE_NAME='workout_plans' THEN
   SELECT workspace_id INTO v_workspace FROM public.patients WHERE id=NEW.patient_id;
 ELSIF TG_TABLE_NAME='workout_plan_versions' THEN
   SELECT workspace_id INTO v_workspace FROM public.workout_plans WHERE id=NEW.workout_plan_id;
 ELSIF TG_TABLE_NAME='workout_sessions' THEN
   SELECT workspace_id INTO v_workspace FROM public.workout_plan_versions WHERE id=NEW.version_id;
 ELSIF TG_TABLE_NAME='workout_plan_exercises' THEN
   SELECT workspace_id INTO v_workspace FROM public.workout_sessions WHERE id=NEW.session_id;
 END IF;
 IF NOT FOUND THEN RAISE EXCEPTION 'workout parent not found'; END IF;
 IF TG_OP='UPDATE' AND NEW.workspace_id IS DISTINCT FROM OLD.workspace_id THEN RAISE EXCEPTION 'workout workspace is immutable'; END IF;
 NEW.workspace_id := v_workspace;
 RETURN NEW;
END; $function$


CREATE OR REPLACE FUNCTION public.enforce_booking_slot_conflict()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_time time;
BEGIN
  IF NEW.status IS NULL THEN
    RAISE EXCEPTION 'Booking status is required' USING ERRCODE = '23514';
  END IF;

  IF NEW.appointment_time IS NULL
    OR NEW.appointment_time::text !~ '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$' THEN
    RAISE EXCEPTION 'Appointment time is invalid' USING ERRCODE = '23514';
  END IF;

  v_time := NEW.appointment_time::text::time;

  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  ) = 'anon' THEN
    IF NEW.status IS DISTINCT FROM 'pending'
      OR NEW.payment_status IS DISTINCT FROM 'pending'
      OR NEW.payment_method IS NULL
      OR NEW.payment_method NOT IN ('pix', 'card') THEN
      RAISE EXCEPTION 'Anonymous bookings must start as pending paid bookings' USING ERRCODE = '42501';
    END IF;

    IF NEW.appointment_date < CURRENT_DATE
      OR NOT EXISTS (
        SELECT 1 FROM public.availability_slots AS slot
        WHERE slot.date = NEW.appointment_date
          AND CASE
            WHEN slot.start_time::text ~ '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$'
              THEN slot.start_time::text::time = v_time
            ELSE false
          END
          AND slot.type = NEW.type
          AND slot.active IS TRUE
      ) THEN
      RAISE EXCEPTION 'Appointment slot is unavailable' USING ERRCODE = '23P01';
    END IF;
  END IF;

  IF NEW.status IN ('cancelled', 'no_show') THEN
    RETURN NEW;
  END IF;

  IF NOT public._public_booking_slot_is_available(
    NEW.appointment_date,
    NEW.appointment_time::text,
    NEW.type,
    NEW.workspace_id,
    NEW.booking_group_id,
    NEW.session_number,
    NEW.id
  ) THEN
    RAISE EXCEPTION 'Appointment slot is unavailable' USING ERRCODE = '23P01';
  END IF;

  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.enforce_consultation_record_booking_link()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.booking_link_state IS DISTINCT FROM 'linked'
      OR NEW.booking_id IS NULL
      OR NEW.legacy_booking_id IS NOT NULL THEN
      RAISE EXCEPTION 'new consultation records require a valid linked booking'
        USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
  END IF;

  IF NEW.booking_link_state IS DISTINCT FROM OLD.booking_link_state
    OR NEW.legacy_booking_id IS DISTINCT FROM OLD.legacy_booking_id THEN
    RAISE EXCEPTION 'consultation booking link state and legacy reference are immutable'
      USING ERRCODE = '42501';
  END IF;

  IF OLD.booking_link_state = 'legacy_orphan'
    AND (NEW.booking_id IS DISTINCT FROM OLD.booking_id
      OR NEW.booking_group_id IS DISTINCT FROM OLD.booking_group_id
      OR NEW.workspace_id IS DISTINCT FROM OLD.workspace_id) THEN
    RAISE EXCEPTION 'legacy consultation booking references are immutable'
      USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END
$function$


CREATE OR REPLACE FUNCTION public.enforce_legacy_booking_group_session_key()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_inserted integer;
BEGIN
  IF TG_OP = 'UPDATE'
    AND OLD.workspace_id IS NOT DISTINCT FROM NEW.workspace_id
    AND OLD.booking_group_id IS NOT DISTINCT FROM NEW.booking_group_id
    AND OLD.session_number IS NOT DISTINCT FROM NEW.session_number THEN
    RETURN NEW;
  END IF;

  IF NEW.workspace_id IS NULL THEN
    INSERT INTO private.legacy_booking_group_session_keys (booking_group_id, session_number)
    VALUES (NEW.booking_group_id, NEW.session_number)
    ON CONFLICT (booking_group_id, session_number) DO NOTHING;
    GET DIAGNOSTICS v_inserted = ROW_COUNT;

    IF v_inserted = 0 THEN
      RAISE EXCEPTION 'Legacy booking group/session key already exists'
        USING ERRCODE = '23505',
          CONSTRAINT = 'legacy_booking_group_session_keys_pkey';
    END IF;
  END IF;

  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.extend_workspace_trial(p_workspace_id uuid, p_days integer DEFAULT 7)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_days int;
  v_role text;
BEGIN
  v_role := coalesce(auth.jwt() ->> 'role', '');

  -- Chamada interna de Edge Function (service_role). Sob esse papel
  -- auth.uid() é NULL (verificado: auth.uid(), auth.role() e
  -- auth.jwt() são todos NULL no role service_role), então o
  -- teste de sessão abaixo rejeitaria chamadas internas legítimas.
  IF v_role = 'service_role' THEN
    -- segue direto para a validação dos dias
  ELSIF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authentication required' USING ERRCODE = '28000';
  ELSIF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'Acesso negado' USING ERRCODE = '42501';
  END IF;

  v_days := coalesce(p_days, 7);
  IF v_days < 1 OR v_days > 365 THEN
    RAISE EXCEPTION 'Numero de dias invalido: %', v_days;
  END IF;

  UPDATE workspace_subscriptions
  SET
    trial_ends_at = GREATEST(COALESCE(trial_ends_at, now()), now()) + (v_days || ' days')::interval,
    status        = 'trialing'
  WHERE workspace_id = p_workspace_id;

  IF NOT FOUND THEN
    INSERT INTO workspace_subscriptions (workspace_id, plan, status, trial_ends_at)
    VALUES (p_workspace_id, 'starter', 'trialing', now() + (v_days || ' days')::interval);
  END IF;
END;
$function$


CREATE OR REPLACE FUNCTION public.finalize_personal_free_ebook(p_operation_id uuid, p_email_hash text, p_payload_hash text, p_status text, p_provider_id text, p_email text, p_name text, p_phone text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
BEGIN
  IF p_operation_id IS NULL OR p_status IS NULL OR p_status NOT IN ('sent', 'rejected', 'unknown')
     OR p_email_hash IS NULL OR p_payload_hash IS NULL
     OR (p_status = 'sent' AND (p_provider_id IS NULL OR length(p_provider_id) = 0 OR length(p_provider_id) > 200 OR p_email IS NULL OR p_name IS NULL OR length(p_email) > 254 OR length(p_name) > 200 OR (p_phone IS NOT NULL AND p_phone !~ '^[0-9]{10,15}$')))
     OR (p_status <> 'sent' AND (p_provider_id IS NOT NULL OR p_email IS NOT NULL OR p_name IS NOT NULL OR p_phone IS NOT NULL)) THEN
    RAISE EXCEPTION 'invalid ebook finalization' USING ERRCODE = '22023';
  END IF;
  UPDATE public.personal_free_ebook_requests
     SET status = p_status, provider_id = p_provider_id, updated_at = now()
   WHERE operation_id = p_operation_id AND email_hash = p_email_hash AND payload_hash = p_payload_hash AND status = 'pending';
  IF NOT FOUND THEN RETURN false; END IF;
  IF p_status = 'sent' THEN
    INSERT INTO public.personal_free_ebook_registrations(email_hash, email_normalized, recipient_name, phone, consent_purpose, consent_version, consented_at)
    SELECT email_hash, lower(btrim(p_email)), btrim(p_name), p_phone, consent_purpose, consent_version, consented_at
      FROM public.personal_free_ebook_requests WHERE operation_id = p_operation_id
    ON CONFLICT (email_hash) DO UPDATE SET phone = COALESCE(EXCLUDED.phone, public.personal_free_ebook_registrations.phone);
  END IF;
  RETURN true;
END;
$function$


CREATE OR REPLACE FUNCTION public.finalize_product_payment(p_payment_id text, p_customer_name text, p_customer_email text, p_customer_cpf_hash text, p_product_name text, p_product_index integer, p_amount numeric, p_pdf_url text, p_token_hash text DEFAULT NULL::text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_updated integer;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  ) IS DISTINCT FROM 'service_role'
    OR p_payment_id IS NULL
    OR pg_catalog.char_length(p_payment_id) NOT BETWEEN 1 AND 120
    OR p_customer_email IS NULL
    OR p_customer_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    OR p_customer_cpf_hash IS NOT NULL AND p_customer_cpf_hash !~ '^[a-f0-9]{64}$'
    OR p_product_name IS NULL
    OR pg_catalog.char_length(p_product_name) NOT BETWEEN 1 AND 300
    OR p_product_index IS NULL
    OR p_product_index < 0
    OR p_amount IS NULL
    OR p_amount <= 0
    OR (p_token_hash IS NOT NULL AND p_token_hash !~ '^[a-f0-9]{64}$') THEN
    RETURN false;
  END IF;

  UPDATE public.payment_logs
  SET customer_name = p_customer_name,
      customer_email = pg_catalog.lower(pg_catalog.btrim(p_customer_email)),
      customer_cpf_hash = p_customer_cpf_hash,
      product_name = p_product_name,
      product_index = p_product_index,
      amount = p_amount,
      pdf_url = p_pdf_url,
      status = 'approved',
      updated_at = pg_catalog.now()
  WHERE payment_id = p_payment_id
    AND status = 'processing';
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  IF v_updated <> 1 THEN
    RETURN false;
  END IF;

  IF p_token_hash IS NOT NULL THEN
    PERFORM public.issue_public_booking_entitlement(p_payment_id, p_token_hash);
  END IF;

  RETURN true;
END;
$function$


CREATE OR REPLACE FUNCTION public.get_expiring_trials(days_ahead integer DEFAULT 3)
 RETURNS TABLE(workspace_id uuid, workspace_name text, owner_email text, trial_ends_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  RETURN QUERY
  SELECT
    w.id             AS workspace_id,
    w.name::text     AS workspace_name,
    au.email::text   AS owner_email,
    ws.trial_ends_at
  FROM workspace_subscriptions ws
  JOIN workspaces w         ON w.id  = ws.workspace_id
  JOIN workspace_members wm ON wm.workspace_id = ws.workspace_id AND wm.role = 'owner'
  JOIN auth.users au        ON au.id = wm.user_id
  WHERE ws.status = 'trialing'
    AND ws.trial_ends_at::date = (now() + (days_ahead || ' days')::interval)::date;
END;
$function$


CREATE OR REPLACE FUNCTION public.get_legacy_consultation_records()
 RETURNS SETOF consultation_records
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_record_ids integer[];
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated'
    OR auth.uid() IS NULL
    OR NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'legacy consultation access requires an authorized administrator'
      USING ERRCODE = '42501';
  END IF;

  SELECT COALESCE(array_agg(record.id ORDER BY record.id), ARRAY[]::integer[])
    INTO v_record_ids
  FROM public.consultation_records AS record
  WHERE record.booking_link_state = 'legacy_orphan';

  INSERT INTO public.consultation_record_legacy_access_audit(accessed_by, record_ids)
  VALUES (auth.uid(), v_record_ids);

  RETURN QUERY
  SELECT record.*
  FROM public.consultation_records AS record
  WHERE record.booking_link_state = 'legacy_orphan'
  ORDER BY record.id;
END
$function$


CREATE OR REPLACE FUNCTION public.get_my_linked_patient_latest_assessment(p_workspace_id uuid, p_patient_id bigint)
 RETURNS TABLE(assessment_date date)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT measurement.assessment_date
  FROM public.measurements AS measurement
  JOIN public.patients AS patient ON patient.id = measurement.patient_id
  WHERE patient.id = p_patient_id
    AND patient.workspace_id = p_workspace_id
    AND EXISTS (
      SELECT 1
      FROM public.patient_portal_workspace_links AS link
      WHERE link.auth_user_id = auth.uid()
        AND link.workspace_id = patient.workspace_id
        AND link.patient_id = patient.id
        AND link.status = 'active'
    )
  ORDER BY measurement.assessment_date DESC, measurement.created_at DESC NULLS LAST, measurement.id DESC
  LIMIT 1;
END;
$function$


CREATE OR REPLACE FUNCTION public.get_my_linked_patient_profile(p_workspace_id uuid, p_patient_id bigint)
 RETURNS TABLE(patient_id bigint, patient_name text, patient_email text, patient_phone text)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT patient.id, patient.name, patient.email, patient.phone
  FROM public.patients AS patient
  WHERE patient.id = p_patient_id
    AND patient.workspace_id = p_workspace_id
    AND EXISTS (
      SELECT 1
      FROM public.patient_portal_workspace_links AS link
      WHERE link.auth_user_id = auth.uid()
        AND link.workspace_id = patient.workspace_id
        AND link.patient_id = patient.id
        AND link.status = 'active'
    );
END;
$function$


CREATE OR REPLACE FUNCTION public.get_public_workspace_booking_payment_status(p_booking_id uuid, p_payment_id text)
 RETURNS TABLE(status text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
  SELECT booking.status
  FROM public.workspace_bookings AS booking
  WHERE booking.id = p_booking_id
    AND booking.mp_payment_id = p_payment_id
  LIMIT 1;
$function$


CREATE OR REPLACE FUNCTION public.get_public_workspace_booking_profile(p_slug text)
 RETURNS TABLE(slug text, presentation_name text, bio text, min_notice_hours integer, max_advance_days integer, active_days integer[], blocked_dates date[])
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
  WITH settings AS (
    SELECT
      setting.workspace_id,
      setting.slug,
      setting.presentation_name,
      setting.bio,
      setting.min_notice_hours,
      setting.max_advance_days
    FROM public.workspace_booking_settings AS setting
    WHERE setting.slug = p_slug
      AND setting.active = true
    LIMIT 1
  )
  SELECT
    settings.slug,
    settings.presentation_name,
    settings.bio,
    settings.min_notice_hours,
    settings.max_advance_days,
    COALESCE((
      SELECT array_agg(DISTINCT availability.day_of_week ORDER BY availability.day_of_week)
      FROM public.workspace_booking_availability AS availability
      WHERE availability.workspace_id = settings.workspace_id
        AND availability.active = true
    ), ARRAY[]::integer[]),
    COALESCE((
      SELECT array_agg(blocked.blocked_date ORDER BY blocked.blocked_date)
      FROM public.workspace_booking_blocked_dates AS blocked
      WHERE blocked.workspace_id = settings.workspace_id
        AND blocked.blocked_date BETWEEN CURRENT_DATE AND CURRENT_DATE + settings.max_advance_days
    ), ARRAY[]::date[])
  FROM settings;
$function$


CREATE OR REPLACE FUNCTION public.get_public_workspace_booking_services(p_slug text)
 RETURNS TABLE(id uuid, name text, description text, price_cents integer, duration_min integer, sort_order integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
  SELECT
    service.id,
    service.name,
    service.description,
    service.price_cents,
    service.duration_min,
    service.sort_order
  FROM public.workspace_booking_settings AS setting
  JOIN public.workspace_booking_services AS service
    ON service.workspace_id = setting.workspace_id
  WHERE setting.slug = p_slug
    AND setting.active = true
    AND service.active = true
  ORDER BY service.sort_order, service.created_at;
$function$


CREATE OR REPLACE FUNCTION public.get_public_workspace_booking_slots(p_slug text, p_service_id uuid, p_booking_date date)
 RETURNS TABLE(slot_time time without time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
DECLARE
  v_settings public.workspace_booking_settings%ROWTYPE;
  v_duration_min integer;
  v_slot_interval_min integer;
  v_buffer_minutes integer;
BEGIN
  SELECT setting.*
  INTO v_settings
  FROM public.workspace_booking_settings AS setting
  WHERE setting.slug = p_slug
    AND setting.active = true
  LIMIT 1;

  IF NOT FOUND
    OR p_booking_date < CURRENT_DATE
    OR p_booking_date > CURRENT_DATE + v_settings.max_advance_days
  THEN
    RETURN;
  END IF;

  SELECT service.duration_min
  INTO v_duration_min
  FROM public.workspace_booking_services AS service
  WHERE service.id = p_service_id
    AND service.workspace_id = v_settings.workspace_id
    AND service.active = true;

  IF NOT FOUND THEN
    RETURN;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.workspace_booking_blocked_dates AS blocked
    WHERE blocked.workspace_id = v_settings.workspace_id
      AND blocked.blocked_date = p_booking_date
  ) THEN
    RETURN;
  END IF;

  v_slot_interval_min := GREATEST(COALESCE(v_settings.slot_interval_min, v_duration_min), 1);
  v_buffer_minutes := GREATEST(COALESCE(v_settings.buffer_minutes, 0), 0);

  RETURN QUERY
  WITH candidate_slots AS (
    SELECT DISTINCT make_time(candidate.minute_of_day / 60, candidate.minute_of_day % 60, 0) AS start_time
    FROM public.workspace_booking_availability AS availability
    CROSS JOIN LATERAL generate_series(
      extract(hour FROM availability.start_time)::integer * 60 + extract(minute FROM availability.start_time)::integer,
      extract(hour FROM availability.end_time)::integer * 60 + extract(minute FROM availability.end_time)::integer - v_duration_min,
      v_slot_interval_min
    ) AS candidate(minute_of_day)
    WHERE availability.workspace_id = v_settings.workspace_id
      AND availability.active = true
      AND availability.day_of_week = extract(dow FROM p_booking_date)::integer
  )
  SELECT candidate_slots.start_time
  FROM candidate_slots
  WHERE p_booking_date + candidate_slots.start_time >= now() + make_interval(hours => v_settings.min_notice_hours)
    AND NOT EXISTS (
      SELECT 1
      FROM public.workspace_bookings AS booking
      WHERE booking.workspace_id = v_settings.workspace_id
        AND booking.booking_date = p_booking_date
        AND (
          booking.status IN ('paid', 'confirmed', 'completed')
          OR (
            booking.status = 'pending_payment'
            AND booking.created_at > now() - make_interval(mins => 15)
          )
        )
        AND (
          extract(hour FROM candidate_slots.start_time)::integer * 60
          + extract(minute FROM candidate_slots.start_time)::integer
        ) < (
          extract(hour FROM booking.booking_time)::integer * 60
          + extract(minute FROM booking.booking_time)::integer
          + COALESCE(booking.service_duration_min, 60)
          + v_buffer_minutes
        )
        AND (
          extract(hour FROM candidate_slots.start_time)::integer * 60
          + extract(minute FROM candidate_slots.start_time)::integer
          + v_duration_min
          + v_buffer_minutes
        ) > (
          extract(hour FROM booking.booking_time)::integer * 60
          + extract(minute FROM booking.booking_time)::integer
        )
    )
  ORDER BY candidate_slots.start_time;
END;
$function$


CREATE OR REPLACE FUNCTION public.guard_active_consultation_payment_booking_mutation()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_old_group text;
  v_new_group text;
  v_lock_group text;
  v_active_intent_id uuid;
  v_active_intent public.consultation_payment_intents%ROWTYPE;
  v_capability_intent_id uuid;
  v_finalizing_intent_id text := pg_catalog.current_setting(
    'nutri.finalizing_consultation_payment_intent', true
  );
  v_role text := coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  );
BEGIN
  IF TG_OP <> 'INSERT' THEN v_old_group := OLD.booking_group_id; END IF;
  IF TG_OP <> 'DELETE' THEN v_new_group := NEW.booking_group_id; END IF;

  FOR v_lock_group IN
    SELECT DISTINCT group_id
    FROM pg_catalog.unnest(ARRAY[v_old_group, v_new_group]) AS groups(group_id)
    WHERE group_id IS NOT NULL
    ORDER BY group_id
  LOOP
    PERFORM pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('consultation-checkout:' || v_lock_group, 0)
    );
  END LOOP;

  FOR v_lock_group IN
    SELECT DISTINCT group_id
    FROM pg_catalog.unnest(ARRAY[v_old_group, v_new_group]) AS groups(group_id)
    WHERE group_id IS NOT NULL
    ORDER BY group_id
  LOOP
    FOR v_capability_intent_id IN
      UPDATE public.public_booking_checkout_capabilities AS capability
      SET guard_version = capability.guard_version + 1
      WHERE capability.booking_group_id = v_lock_group
      RETURNING capability.payment_intent_id
    LOOP
      IF v_capability_intent_id IS NOT NULL THEN
        v_active_intent_id := v_capability_intent_id;
        EXIT;
      END IF;
    END LOOP;
    IF v_active_intent_id IS NOT NULL THEN EXIT; END IF;
  END LOOP;

  IF v_active_intent_id IS NOT NULL AND NOT (
    v_role = 'service_role'
    AND TG_OP = 'UPDATE'
    AND v_old_group IS NOT DISTINCT FROM v_new_group
    AND v_finalizing_intent_id IS NOT DISTINCT FROM v_active_intent_id::text
    AND OLD.status IS NOT DISTINCT FROM 'pending'
    AND OLD.payment_status IS NOT DISTINCT FROM 'pending'
    AND NEW.status IS NOT DISTINCT FROM 'confirmed'
    AND NEW.payment_status IS NOT DISTINCT FROM 'paid'
    AND (pg_catalog.to_jsonb(NEW) - ARRAY['status', 'payment_status', 'payment_method'])
      IS NOT DISTINCT FROM
        (pg_catalog.to_jsonb(OLD) - ARRAY['status', 'payment_status', 'payment_method'])
  ) THEN
    RAISE EXCEPTION 'booking group is locked by a payment intent'
      USING ERRCODE = '55000';
  END IF;

  IF v_active_intent_id IS NOT NULL THEN
    SELECT intent.* INTO v_active_intent
    FROM public.consultation_payment_intents AS intent
    WHERE intent.id = v_active_intent_id;
    IF NOT FOUND OR v_active_intent.provider_status IS DISTINCT FROM 'approved'
      OR v_active_intent.status NOT IN ('creating', 'pending')
      OR NEW.payment_method IS DISTINCT FROM v_active_intent.payment_method THEN
      RAISE EXCEPTION 'booking group payment intent is not eligible for finalization'
        USING ERRCODE = '55000';
    END IF;
  END IF;

  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.guard_workspace_meal_child_scope()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  parent_workspace uuid;
  parent_patient_id bigint;
BEGIN
  IF TG_TABLE_NAME='meals' THEN
    SELECT workspace_id, patient_id INTO parent_workspace, parent_patient_id FROM public.meal_plans WHERE id=NEW.plan_id;
  ELSE
    SELECT mp.workspace_id, mp.patient_id INTO parent_workspace, parent_patient_id
    FROM public.meals m JOIN public.meal_plans mp ON mp.id=m.plan_id WHERE m.id=NEW.meal_id;
  END IF;
  IF NOT FOUND OR NEW.workspace_id IS DISTINCT FROM parent_workspace THEN
    RAISE EXCEPTION 'meal child workspace mismatch' USING ERRCODE='23503';
  END IF;
  IF NEW.workspace_id IS NULL THEN
    IF NOT public.is_admin_email() OR NOT EXISTS (
      SELECT 1 FROM public.patients p WHERE p.id=parent_patient_id AND p.workspace_id IS NULL
    ) THEN
      RAISE EXCEPTION 'legacy meal child access denied' USING ERRCODE='42501';
    END IF;
  ELSIF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL
    OR NOT EXISTS (SELECT 1 FROM public.workspace_members wm
      WHERE wm.workspace_id=NEW.workspace_id AND wm.user_id=auth.uid()
        AND wm.role IN ('owner','nutritionist') AND wm.status='active')
    OR (SELECT count(*) FROM public.workspace_members wm WHERE wm.user_id=auth.uid() AND wm.status='active') <> 1 THEN
    RAISE EXCEPTION 'workspace meal child access denied' USING ERRCODE='42501';
  END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.guard_workspace_meal_plan_scope()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF NEW.workspace_id IS NULL THEN
    IF NOT public.is_admin_email() OR NOT EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id=NEW.patient_id AND p.workspace_id IS NULL
    ) THEN
      RAISE EXCEPTION 'legacy meal plan access denied' USING ERRCODE='42501';
    END IF;
  ELSIF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL
    OR NOT EXISTS (SELECT 1 FROM public.workspace_members wm
      WHERE wm.workspace_id=NEW.workspace_id AND wm.user_id=auth.uid()
        AND wm.role IN ('owner','nutritionist') AND wm.status='active')
    OR (SELECT count(*) FROM public.workspace_members wm WHERE wm.user_id=auth.uid() AND wm.status='active') <> 1 THEN
    RAISE EXCEPTION 'workspace meal plan access denied' USING ERRCODE='42501';
  END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.has_my_patient_portal_workspace_link_history()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT auth.role() = 'authenticated'
    AND auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM public.patient_portal_workspace_links AS link
      WHERE link.auth_user_id = auth.uid()
    )
$function$


CREATE OR REPLACE FUNCTION public.is_active_workspace_member()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT auth.role() = 'authenticated' AND auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM public.workspace_members m WHERE m.user_id = auth.uid() AND m.status = 'active') $function$


CREATE OR REPLACE FUNCTION public.is_admin_email()
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  jwt_email text;
BEGIN
  jwt_email := public.current_user_email();

  IF jwt_email IS NULL OR jwt_email = '' THEN
    RETURN false;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.admin_emails ae
    WHERE ae.email = jwt_email
  );
END;
$function$


CREATE OR REPLACE FUNCTION public.issue_public_booking_checkout_capability(p_booking_group_id text, p_capability_hash text, p_expires_at timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_group_id text := pg_catalog.btrim(p_booking_group_id);
  v_now timestamptz := pg_catalog.now();
  v_row_count bigint;
  v_workspace_count bigint;
  v_email_count bigint;
  v_name_count bigint;
  v_plan_count bigint;
  v_method_count bigint;
  v_group_payable boolean;
  v_workspace_id uuid;
  v_existing public.public_booking_checkout_capabilities%ROWTYPE;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  ) IS DISTINCT FROM 'service_role'
    OR v_group_id IS NULL
    OR pg_catalog.char_length(v_group_id) NOT BETWEEN 8 AND 120
    OR p_capability_hash IS NULL
    OR p_capability_hash !~ '^[a-f0-9]{64}$'
    OR p_expires_at IS NULL
    OR p_expires_at <= v_now
    OR p_expires_at > v_now + interval '30 minutes' THEN
    RETURN false;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('consultation-checkout:' || v_group_id, 0)
  );

  SELECT
    pg_catalog.count(*),
    pg_catalog.count(DISTINCT coalesce(booking.workspace_id::text, '__legacy__')),
    pg_catalog.count(DISTINCT pg_catalog.lower(pg_catalog.btrim(booking.client_email))),
    pg_catalog.count(DISTINCT pg_catalog.lower(pg_catalog.btrim(booking.client_name))),
    pg_catalog.count(DISTINCT pg_catalog.btrim(booking.plan_name)),
    pg_catalog.count(DISTINCT booking.payment_method),
    pg_catalog.bool_and(
      booking.status = 'pending'
      AND booking.payment_status = 'pending'
      AND booking.payment_method IN ('pix', 'card')
      AND nullif(pg_catalog.btrim(booking.client_email), '') IS NOT NULL
      AND nullif(pg_catalog.btrim(booking.client_name), '') IS NOT NULL
      AND nullif(pg_catalog.btrim(booking.plan_name), '') IS NOT NULL
    ),
    (pg_catalog.array_agg(booking.workspace_id))[1]
  INTO v_row_count, v_workspace_count, v_email_count, v_name_count, v_plan_count, v_method_count,
    v_group_payable, v_workspace_id
  FROM public.bookings AS booking
  WHERE booking.booking_group_id = v_group_id;

  IF v_row_count = 0 OR v_workspace_count <> 1 OR v_email_count <> 1 OR v_name_count <> 1
    OR v_plan_count <> 1 OR v_method_count <> 1
    OR v_group_payable IS DISTINCT FROM true THEN
    RETURN false;
  END IF;

  SELECT capability.* INTO v_existing
  FROM public.public_booking_checkout_capabilities AS capability
  WHERE capability.booking_group_id = v_group_id
    AND capability.workspace_id IS NOT DISTINCT FROM v_workspace_id
  FOR UPDATE;

  IF FOUND THEN
    IF v_existing.capability_hash = p_capability_hash AND v_existing.expires_at > v_now THEN
      RETURN true;
    END IF;

    IF EXISTS (
      SELECT 1
      FROM public.consultation_payment_intents AS intent
      WHERE intent.booking_group_id = v_group_id
        AND intent.workspace_id IS NOT DISTINCT FROM v_workspace_id
        AND intent.status IN ('creating', 'pending', 'reconciliation_required')
    ) THEN
      RETURN false;
    END IF;

    UPDATE public.public_booking_checkout_capabilities AS capability
    SET capability_hash = p_capability_hash,
        expires_at = p_expires_at,
        updated_at = v_now
    WHERE capability.id = v_existing.id;
    RETURN true;
  END IF;

  INSERT INTO public.public_booking_checkout_capabilities (
    workspace_id, booking_group_id, capability_hash, expires_at
  ) VALUES (
    v_workspace_id, v_group_id, p_capability_hash, p_expires_at
  );
  RETURN true;
EXCEPTION
  WHEN unique_violation THEN
    RETURN false;
END;
$function$


CREATE OR REPLACE FUNCTION public.issue_public_booking_entitlement(p_payment_id text, p_token_hash text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_payment public.payment_logs%ROWTYPE;
  v_inserted integer;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  ) IS DISTINCT FROM 'service_role'
    OR p_payment_id IS NULL
    OR p_token_hash IS NULL
    OR p_token_hash !~ '^[a-f0-9]{64}$' THEN
    RETURN false;
  END IF;

  SELECT * INTO v_payment
  FROM public.payment_logs
  WHERE payment_id = p_payment_id
    AND status = 'approved'
    AND product_index IS NOT NULL
    AND customer_email IS NOT NULL
    AND customer_cpf_hash ~ '^[a-f0-9]{64}$';
  IF NOT FOUND THEN
    RETURN false;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('booking-benefit:cpf:' || v_payment.customer_cpf_hash, 0)
  );
  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('booking-benefit:email:' || pg_catalog.lower(v_payment.customer_email), 0)
  );

  IF EXISTS (
    SELECT 1 FROM public.payment_logs AS prior
    WHERE prior.payment_id <> p_payment_id
      AND prior.status = 'approved'
      AND prior.product_index IS NOT NULL
      AND (
        prior.customer_cpf_hash = v_payment.customer_cpf_hash
        OR pg_catalog.lower(pg_catalog.btrim(prior.customer_email)) = pg_catalog.lower(pg_catalog.btrim(v_payment.customer_email))
      )
  ) THEN
    RETURN false;
  END IF;

  INSERT INTO public.public_booking_entitlements (
    payment_id, token_hash, customer_email, customer_cpf_hash
  ) VALUES (
    p_payment_id, p_token_hash,
    pg_catalog.lower(pg_catalog.btrim(v_payment.customer_email)),
    v_payment.customer_cpf_hash
  )
  ON CONFLICT (payment_id) DO NOTHING;
  GET DIAGNOSTICS v_inserted = ROW_COUNT;
  IF v_inserted = 1 THEN RETURN true; END IF;

  RETURN EXISTS (
    SELECT 1 FROM public.public_booking_entitlements AS entitlement
    WHERE entitlement.payment_id = p_payment_id
      AND entitlement.token_hash = p_token_hash
  );
EXCEPTION WHEN unique_violation THEN
  RETURN false;
END;
$function$


CREATE OR REPLACE FUNCTION public.list_all_workspaces_admin()
 RETURNS TABLE(workspace_id uuid, workspace_name text, owner_email text, plan text, status text, trial_ends_at timestamp with time zone, next_payment_date timestamp with time zone, mp_preapproval_id text, created_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role text;
BEGIN
  v_role := coalesce(auth.jwt() ->> 'role', '');

  -- (i) Chamada interna da Edge Function (service_role).
  IF v_role = 'service_role' THEN
    RETURN QUERY
    SELECT
      w.id                        AS workspace_id,
      w.name::text                AS workspace_name,
      au.email::text              AS owner_email,
      COALESCE(ws.plan, 'none')::text   AS plan,
      COALESCE(ws.status::text, 'sem_assinatura') AS status,
      ws.trial_ends_at,
      ws.next_payment_date,
      ws.mp_preapproval_id,
      w.created_at
    FROM workspaces w
    JOIN workspace_members wm
      ON wm.workspace_id = w.id AND wm.role = 'owner'
    JOIN auth.users au
      ON au.id = wm.user_id
    LEFT JOIN workspace_subscriptions ws
      ON ws.workspace_id = w.id
    ORDER BY w.created_at DESC;
    RETURN;
  END IF;

  -- (ii) Exige sessão autenticada. Sem isso, auth.uid() é NULL e
  --      qualquer comparação com NULL é NULL (não TRUE), o que
  --      deixaria o guard passar indevidamente.
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authentication required' USING ERRCODE = '28000';
  END IF;

  -- (iii) Admin = e-mail presente na tabela admin_emails.
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'Acesso negado' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT
    w.id                        AS workspace_id,
    w.name::text                AS workspace_name,
    au.email::text              AS owner_email,
    COALESCE(ws.plan, 'none')::text   AS plan,
    COALESCE(ws.status::text, 'sem_assinatura') AS status,
    ws.trial_ends_at,
    ws.next_payment_date,
    ws.mp_preapproval_id,
    w.created_at
  FROM workspaces w
  JOIN workspace_members wm
    ON wm.workspace_id = w.id AND wm.role = 'owner'
  JOIN auth.users au
    ON au.id = wm.user_id
  LEFT JOIN workspace_subscriptions ws
    ON ws.workspace_id = w.id
  ORDER BY w.created_at DESC;
END;
$function$


CREATE OR REPLACE FUNCTION public.list_my_active_patient_portal_workspace_links()
 RETURNS TABLE(workspace_id uuid, workspace_name text, patient_id text, patient_name text, linked_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_auth_user_id uuid := auth.uid();
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR v_auth_user_id IS NULL THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT workspace.id, workspace.name, patient.id::text, patient.name, link.created_at
  FROM public.patient_portal_workspace_links AS link
  JOIN public.workspaces AS workspace ON workspace.id = link.workspace_id
  JOIN public.patients AS patient
    ON patient.id = link.patient_id AND patient.workspace_id = link.workspace_id
  WHERE link.auth_user_id = v_auth_user_id
    AND link.status = 'active'
  ORDER BY workspace.name, patient.name, link.created_at;
END;
$function$


CREATE OR REPLACE FUNCTION public.list_patient_portal_workspace_links(p_workspace_id uuid, p_patient_id bigint, p_requested_by uuid)
 RETURNS TABLE(auth_user_id uuid, linked_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF auth.role() IS DISTINCT FROM 'service_role'
    OR p_workspace_id IS NULL
    OR p_patient_id IS NULL
    OR p_requested_by IS NULL
    OR NOT EXISTS (
      SELECT 1 FROM public.workspace_members AS member
      WHERE member.workspace_id = p_workspace_id
        AND member.user_id = p_requested_by
        AND member.role = 'owner'
        AND member.status = 'active'
    )
    OR NOT EXISTS (
      SELECT 1 FROM public.patients AS patient
      WHERE patient.id = p_patient_id
        AND patient.workspace_id = p_workspace_id
    ) THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT link.auth_user_id, link.created_at
  FROM public.patient_portal_workspace_links AS link
  WHERE link.workspace_id = p_workspace_id
    AND link.patient_id = p_patient_id
    AND link.status = 'active'
  ORDER BY link.created_at, link.auth_user_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.list_payment_logs_admin()
 RETURNS SETOF payment_logs
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_role text;
BEGIN
  -- (i) Chamada interna de Edge Function (service_role).
  -- `auth.role()` devolve 'service_role' quando o JWT traz esse
  -- claim (é assim que a service key chega ao PostgREST).
  v_role := coalesce(auth.role(), '');

  IF v_role = 'service_role' THEN
    RETURN QUERY
    SELECT *
    FROM public.payment_logs
    ORDER BY created_at DESC;
    RETURN;
  END IF;

  -- (ii) Exige sessão autenticada. Sem isso `auth.uid()` é NULL e
  --      qualquer comparação com NULL é NULL (não TRUE) — o que
  --      deixaria o guard passar indevidamente (o mesmo bypass que
  --      foi corrigido em `list_all_workspaces_admin`).
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authentication required'
      USING ERRCODE = '28000';
  END IF;

  -- (iii) Admin = e-mail presente em `public.admin_emails`
  --       (via `public.is_admin_email()`).
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'admin access denied'
      USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT *
  FROM public.payment_logs
  ORDER BY created_at DESC;
END;
$function$


CREATE OR REPLACE FUNCTION public.list_workspace_members(p_workspace_id uuid)
 RETURNS TABLE(user_id uuid, email text, role text, status text, created_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM workspace_members wm
    WHERE wm.workspace_id = p_workspace_id
      AND wm.user_id = auth.uid()
      AND wm.status = 'active'
  ) THEN
    RAISE EXCEPTION 'permission_denied: você não é membro ativo deste workspace';
  END IF;

  RETURN QUERY
  SELECT
    wm.user_id,
    au.email::text,
    wm.role,
    wm.status,
    wm.created_at
  FROM workspace_members wm
  JOIN auth.users au ON au.id = wm.user_id
  WHERE wm.workspace_id = p_workspace_id
  ORDER BY
    CASE wm.role WHEN 'owner' THEN 0 ELSE 1 END,
    wm.created_at;
END;
$function$


CREATE OR REPLACE FUNCTION public.prevent_consultation_booking_group_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF NEW.booking_group_id IS DISTINCT FROM OLD.booking_group_id
    AND EXISTS (
      SELECT 1
      FROM public.consultation_records AS record
      WHERE record.booking_id = OLD.id
    ) THEN
    RAISE EXCEPTION 'booking group cannot change while consultation records reference it'
      USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END
$function$


CREATE OR REPLACE FUNCTION public.prevent_published_workout_preset_changes()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_status text;
  v_parent_version integer;
  v_source_workspace uuid;
BEGIN
  IF TG_TABLE_NAME = 'workout_preset_versions' THEN
    IF TG_OP = 'DELETE' THEN
      RAISE EXCEPTION 'workout preset versions are append-only';
    END IF;
    IF TG_OP = 'UPDATE' AND (
       NEW.id IS DISTINCT FROM OLD.id
       OR NEW.workspace_id IS DISTINCT FROM OLD.workspace_id
       OR NEW.preset_id IS DISTINCT FROM OLD.preset_id
       OR NEW.version IS DISTINCT FROM OLD.version
       OR NEW.parent_version_id IS DISTINCT FROM OLD.parent_version_id
       OR NEW.source_plan_version_id IS DISTINCT FROM OLD.source_plan_version_id
       OR NEW.created_by IS DISTINCT FROM OLD.created_by
       OR NEW.created_at IS DISTINCT FROM OLD.created_at
    ) THEN
      RAISE EXCEPTION 'workout preset version identity and lineage are immutable';
    END IF;
    IF NEW.parent_version_id IS NOT NULL THEN
      SELECT parent.version INTO v_parent_version
      FROM public.workout_preset_versions AS parent
      WHERE parent.id = NEW.parent_version_id
        AND parent.workspace_id = NEW.workspace_id
        AND parent.preset_id = NEW.preset_id;
      IF NOT FOUND OR v_parent_version >= NEW.version THEN
        RAISE EXCEPTION 'preset parent must be an earlier version of the same preset';
      END IF;
    END IF;
    IF NEW.source_plan_version_id IS NOT NULL THEN
      SELECT source.workspace_id INTO v_source_workspace
      FROM public.workout_plan_versions AS source
      WHERE source.id = NEW.source_plan_version_id AND source.status IN ('draft', 'published');
      IF NOT FOUND OR v_source_workspace IS DISTINCT FROM NEW.workspace_id THEN
        RAISE EXCEPTION 'source workout version must be editable or published and belong to the same workspace';
      END IF;
    END IF;
    IF TG_OP = 'INSERT' THEN RETURN NEW; END IF;
    IF OLD.status IN ('published', 'archived') AND NOT (
      OLD.status = 'published' AND NEW.status = 'archived'
      AND (to_jsonb(NEW) - 'status') = (to_jsonb(OLD) - 'status')
    ) THEN
      RAISE EXCEPTION 'published workout preset versions are immutable';
    END IF;
    IF OLD.status = 'archived' THEN
      RAISE EXCEPTION 'archived workout preset versions are immutable';
    END IF;
    IF OLD.status = 'draft' AND NEW.status NOT IN ('draft', 'published', 'archived') THEN
      RAISE EXCEPTION 'invalid workout preset version transition';
    END IF;
    IF OLD.status = 'draft' AND NEW.status = 'published'
       AND NEW.published_at IS NULL THEN
      RAISE EXCEPTION 'published workout preset versions require published_at';
    END IF;
    IF OLD.status = 'draft' AND NEW.status = 'published'
       AND NOT EXISTS (
         SELECT 1 FROM public.workout_preset_sessions AS session_row
         JOIN public.workout_preset_exercises AS exercise_row
           ON exercise_row.workspace_id = session_row.workspace_id AND exercise_row.session_id = session_row.id
         WHERE session_row.workspace_id = OLD.workspace_id AND session_row.version_id = OLD.id
       ) THEN
      RAISE EXCEPTION 'a workout preset needs at least one exercise before publication';
    END IF;
    RETURN NEW;
  END IF;

  IF TG_TABLE_NAME = 'workout_preset_sessions' AND TG_OP <> 'INSERT' THEN
    SELECT version_row.status INTO v_status
    FROM public.workout_preset_versions AS version_row
    WHERE version_row.id = OLD.version_id;
    IF v_status IN ('published', 'archived') THEN
      RAISE EXCEPTION 'published workout preset versions are immutable';
    END IF;
  END IF;

  IF TG_TABLE_NAME = 'workout_preset_sessions' AND TG_OP <> 'DELETE' THEN
    SELECT version_row.status INTO v_status
    FROM public.workout_preset_versions AS version_row
    WHERE version_row.id = NEW.version_id;
    IF v_status IN ('published', 'archived') THEN
      RAISE EXCEPTION 'published workout preset versions are immutable';
    END IF;
  END IF;

  IF TG_TABLE_NAME = 'workout_preset_exercises' AND TG_OP <> 'INSERT' THEN
    SELECT version_row.status INTO v_status
    FROM public.workout_preset_sessions AS session_row
    JOIN public.workout_preset_versions AS version_row ON version_row.id = session_row.version_id
    WHERE session_row.id = OLD.session_id;
    IF v_status IN ('published', 'archived') THEN
      RAISE EXCEPTION 'published workout preset versions are immutable';
    END IF;
  END IF;

  IF TG_TABLE_NAME = 'workout_preset_exercises' AND TG_OP <> 'DELETE' THEN
    SELECT version_row.status INTO v_status
    FROM public.workout_preset_sessions AS session_row
    JOIN public.workout_preset_versions AS version_row ON version_row.id = session_row.version_id
    WHERE session_row.id = NEW.session_id;
    IF v_status IN ('published', 'archived') THEN
      RAISE EXCEPTION 'published workout preset versions are immutable';
    END IF;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.prevent_published_workout_version_changes()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_old_version_id bigint;
  v_new_version_id bigint;
  v_old_session_id bigint;
  v_new_session_id bigint;
  v_old_session_version_id bigint;
  v_new_session_version_id bigint;
  v_parent record;
BEGIN
  IF TG_TABLE_NAME = 'workout_plan_versions' THEN
    IF TG_OP = 'DELETE' AND OLD.status IN ('published', 'archived') THEN
      RAISE EXCEPTION 'published workout versions are immutable';
    END IF;
    IF TG_OP = 'UPDATE' AND OLD.status IN ('published', 'archived')
       AND NOT (
         OLD.status = 'published'
         AND NEW.status = 'archived'
         AND (to_jsonb(NEW) - 'status' - 'updated_at') = (to_jsonb(OLD) - 'status' - 'updated_at')
       ) THEN
      RAISE EXCEPTION 'published workout versions are immutable';
    END IF;

  ELSIF TG_TABLE_NAME = 'workout_sessions' THEN
    IF TG_OP IN ('UPDATE', 'DELETE') THEN
      v_old_version_id := OLD.version_id;
    END IF;
    IF TG_OP IN ('INSERT', 'UPDATE') THEN
      v_new_version_id := NEW.version_id;
    END IF;

    -- The same lock serializes child writes with a concurrent version status
    -- update. Sorting both parents gives reparenting one consistent lock order.
    FOR v_parent IN
      SELECT version_row.id, version_row.status
      FROM public.workout_plan_versions AS version_row
      WHERE version_row.id = v_old_version_id OR version_row.id = v_new_version_id
      ORDER BY version_row.id
      FOR UPDATE
    LOOP
      IF v_parent.status IN ('published', 'archived') THEN
        RAISE EXCEPTION 'published workout versions are immutable';
      END IF;
    END LOOP;

  ELSIF TG_TABLE_NAME = 'workout_plan_exercises' THEN
    IF TG_OP IN ('UPDATE', 'DELETE') THEN
      v_old_session_id := OLD.session_id;
      SELECT session_row.version_id
        INTO v_old_session_version_id
      FROM public.workout_sessions AS session_row
      WHERE session_row.id = v_old_session_id;
    END IF;
    IF TG_OP IN ('INSERT', 'UPDATE') THEN
      v_new_session_id := NEW.session_id;
      SELECT session_row.version_id
        INTO v_new_session_version_id
      FROM public.workout_sessions AS session_row
      WHERE session_row.id = v_new_session_id;
    END IF;

    -- Lock the versions containing OLD and NEW sessions in deterministic order.
    -- The version row lock conflicts with publication/archive UPDATEs.
    FOR v_parent IN
      SELECT version_row.id, version_row.status
      FROM public.workout_plan_versions AS version_row
      WHERE version_row.id = v_old_session_version_id
         OR version_row.id = v_new_session_version_id
      ORDER BY version_row.id
      FOR UPDATE
    LOOP
      IF v_parent.status IN ('published', 'archived') THEN
        RAISE EXCEPTION 'published workout versions are immutable';
      END IF;
    END LOOP;

    -- A session may have been moved while the trigger waited for its version
    -- lock. Fail closed and let the caller retry against the current parent.
    IF v_old_session_id IS NOT NULL THEN
      SELECT session_row.version_id
        INTO v_old_version_id
      FROM public.workout_sessions AS session_row
      WHERE session_row.id = v_old_session_id;
      IF v_old_version_id IS DISTINCT FROM v_old_session_version_id THEN
        RAISE EXCEPTION 'workout session parent changed concurrently; retry mutation';
      END IF;
    END IF;
    IF v_new_session_id IS NOT NULL THEN
      SELECT session_row.version_id
        INTO v_new_version_id
      FROM public.workout_sessions AS session_row
      WHERE session_row.id = v_new_session_id;
      IF v_new_version_id IS DISTINCT FROM v_new_session_version_id THEN
        RAISE EXCEPTION 'workout session parent changed concurrently; retry mutation';
      END IF;
    END IF;

  ELSE
    RAISE EXCEPTION 'unsupported workout immutability table: %', TG_TABLE_NAME;
  END IF;

  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.prevent_workout_library_workspace_move()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
BEGIN
  IF NEW.workspace_id IS DISTINCT FROM OLD.workspace_id THEN
    RAISE EXCEPTION 'workout library workspace scope is immutable';
  END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.public_product_booking_entitlement_status(p_payment_id text, p_token_hash text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_payment_status text;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  ) IS DISTINCT FROM 'service_role'
    OR p_payment_id IS NULL
    OR p_token_hash IS NULL
    OR p_token_hash !~ '^[a-f0-9]{64}$' THEN
    RETURN 'pending';
  END IF;

  SELECT status INTO v_payment_status
  FROM public.payment_logs
  WHERE payment_id = p_payment_id;

  IF v_payment_status IS DISTINCT FROM 'approved' THEN
    RETURN 'pending';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.public_booking_entitlements AS entitlement
    WHERE entitlement.payment_id = p_payment_id
      AND entitlement.token_hash = p_token_hash
      AND entitlement.consumed_at IS NULL
  ) THEN
    RETURN 'available';
  END IF;

  RETURN 'unavailable';
END;
$function$


CREATE OR REPLACE FUNCTION public.public_unavailable_booking_slots(p_date date, p_type text, p_exclude_group_id text DEFAULT NULL::text)
 RETURNS TABLE(appointment_time text)
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT b.appointment_time::text
  FROM public.bookings AS b
  WHERE p_date >= CURRENT_DATE
    AND p_type IN ('online', 'presencial')
    AND b.appointment_date = p_date
    AND b.type = p_type
    AND (b.status IS NULL OR b.status NOT IN ('cancelled', 'no_show'))
    AND (
      b.status IS DISTINCT FROM 'pending'
      OR b.created_at IS NULL
      OR b.created_at >= pg_catalog.now() - interval '30 minutes'
    )
    AND (p_exclude_group_id IS NULL OR b.booking_group_id IS DISTINCT FROM p_exclude_group_id);
$function$


CREATE OR REPLACE FUNCTION public.publish_workout_preset_version(p_version_id bigint)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE v_workspace_id uuid;
BEGIN
  SELECT workspace_id INTO v_workspace_id FROM public.workout_preset_versions
  WHERE id = p_version_id AND status = 'draft';
  IF NOT FOUND OR NOT public.can_manage_workout_library(v_workspace_id)
     OR NOT EXISTS (SELECT 1 FROM public.workout_preset_sessions WHERE version_id = p_version_id)
     OR NOT EXISTS (SELECT 1 FROM public.workout_preset_sessions AS session_row
       JOIN public.workout_preset_exercises AS exercise ON exercise.session_id = session_row.id
       WHERE session_row.version_id = p_version_id) THEN
    RAISE EXCEPTION 'draft must contain at least one session and exercise';
  END IF;
  UPDATE public.workout_preset_versions
  SET status = 'published', published_at = now()
  WHERE id = p_version_id AND status = 'draft';
  IF NOT FOUND THEN RAISE EXCEPTION 'draft was changed concurrently'; END IF;
END;
$function$


CREATE OR REPLACE FUNCTION public.publish_workspace_training_to_portal(p_plan_id integer)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_plan           public.workspace_training_plans%ROWTYPE;
  v_root_id        bigint;
  v_version_id     bigint;
  v_next_version   integer;
  v_exercise_count integer;
  v_sort           integer;
  v_title          text;
  v_goal           text;
  v_freq           text;
  v_general        text;
  v_day            record;
BEGIN
  SELECT * INTO v_plan FROM public.workspace_training_plans WHERE id = p_plan_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Plano de treino não encontrado.';
  END IF;

  IF NOT public.can_manage_workspace_clinical(v_plan.workspace_id) THEN
    RAISE EXCEPTION 'Acesso negado.';
  END IF;

  SELECT count(*) INTO v_exercise_count
  FROM public.workspace_training_exercises WHERE plan_id = p_plan_id;
  IF v_exercise_count = 0 THEN
    RAISE EXCEPTION 'Adicione ao menos um exercício antes de publicar no portal.';
  END IF;

  v_root_id := v_plan.published_workout_plan_id;
  IF v_root_id IS NULL THEN
    INSERT INTO public.workout_plans(patient_id) VALUES (v_plan.patient_id)
    RETURNING id INTO v_root_id;
    UPDATE public.workspace_training_plans
      SET published_workout_plan_id = v_root_id WHERE id = p_plan_id;
  END IF;

  SELECT coalesce(max(version), 0) + 1 INTO v_next_version
  FROM public.workout_plan_versions WHERE workout_plan_id = v_root_id;

  v_title := nullif(btrim(coalesce(v_plan.name, '')), '');
  IF v_title IS NULL THEN v_title := 'Ficha de treino'; END IF;
  v_title := left(v_title, 160);

  v_goal := CASE v_plan.goal
    WHEN 'hipertrofia'     THEN 'Hipertrofia'
    WHEN 'emagrecimento'   THEN 'Emagrecimento'
    WHEN 'condicionamento' THEN 'Condicionamento'
    WHEN 'saude'           THEN 'Saúde'
    WHEN 'forca'           THEN 'Força'
    WHEN 'reabilitacao'    THEN 'Reabilitação'
    WHEN 'outro'           THEN 'Outro'
    ELSE '' END;

  v_freq := CASE WHEN v_plan.frequency_per_week IS NOT NULL
    THEN v_plan.frequency_per_week || '×/semana' ELSE '' END;

  v_general := btrim(concat_ws(E'\n',
    nullif(btrim(coalesce(v_plan.notes, '')), ''),
    CASE WHEN v_plan.duration_weeks IS NOT NULL
      THEN 'Duração: ' || v_plan.duration_weeks || ' semanas' END));

  INSERT INTO public.workout_plan_versions
    (workout_plan_id, title, goal, frequency, general_notes, status, version)
  VALUES
    (v_root_id, v_title, v_goal, v_freq, coalesce(v_general, ''), 'draft', v_next_version)
  RETURNING id INTO v_version_id;

  v_sort := 0;
  FOR v_day IN
    SELECT day_label, min(position) AS first_pos
    FROM public.workspace_training_exercises
    WHERE plan_id = p_plan_id
    GROUP BY day_label
    ORDER BY min(position), day_label
  LOOP
    DECLARE
      v_sess_id bigint;
      v_ex_sort integer := 0;
      v_ex      public.workspace_training_exercises%ROWTYPE;
    BEGIN
      INSERT INTO public.workout_sessions(version_id, title, notes, sort_order)
      VALUES (
        v_version_id,
        left('Treino ' || coalesce(nullif(btrim(v_day.day_label), ''), '?'), 120),
        '',
        v_sort
      )
      RETURNING id INTO v_sess_id;

      FOR v_ex IN
        SELECT * FROM public.workspace_training_exercises
        WHERE plan_id = p_plan_id AND day_label = v_day.day_label
        ORDER BY position, id
      LOOP
        INSERT INTO public.workout_plan_exercises
          (session_id, name, sets, repetitions, reference_load, rest, instructions, demo_url, sort_order)
        VALUES (
          v_sess_id,
          left(coalesce(nullif(btrim(v_ex.exercise_name), ''), 'Exercício'), 160),
          coalesce(v_ex.sets::text, ''),
          coalesce(v_ex.reps, ''),
          CASE WHEN v_ex.load_kg IS NOT NULL
            THEN btrim(to_char(v_ex.load_kg, 'FM999999990.##')) || ' kg' ELSE '' END,
          CASE WHEN v_ex.rest_seconds IS NOT NULL
            THEN v_ex.rest_seconds::text || 's' ELSE '' END,
          coalesce(v_ex.notes, ''),
          '',
          v_ex_sort
        );
        v_ex_sort := v_ex_sort + 1;
      END LOOP;

      v_sort := v_sort + 1;
    END;
  END LOOP;

  UPDATE public.workout_plan_versions
    SET status = 'archived'
    WHERE workout_plan_id = v_root_id AND status = 'published' AND id <> v_version_id;

  UPDATE public.workout_plan_versions
    SET status = 'published', published_at = now()
    WHERE id = v_version_id;

  UPDATE public.workspace_training_plans SET published_at = now() WHERE id = p_plan_id;

  RETURN v_version_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.reconcile_personal_free_ebook(p_operation_id uuid, p_email_hash text, p_payload_hash text, p_status text, p_provider_id text, p_email text, p_name text, p_evidence text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
BEGIN
  IF p_operation_id IS NULL OR p_email_hash IS NULL OR p_payload_hash IS NULL
     OR p_status IS NULL OR p_status NOT IN ('sent', 'rejected')
     OR p_evidence IS NULL OR length(btrim(p_evidence)) < 10 OR length(p_evidence) > 500
     OR (p_status = 'sent' AND (p_provider_id IS NULL OR length(p_provider_id) = 0 OR length(p_provider_id) > 200 OR p_email IS NULL OR p_name IS NULL OR length(p_email) > 254 OR length(p_name) > 200))
     OR (p_status = 'rejected' AND (p_provider_id IS NOT NULL OR p_email IS NOT NULL OR p_name IS NOT NULL)) THEN
    RAISE EXCEPTION 'invalid ebook reconciliation' USING ERRCODE = '22023';
  END IF;
  UPDATE public.personal_free_ebook_requests
     SET status = p_status, provider_id = p_provider_id,
         reconciled_at = now(), reconciliation_evidence = btrim(p_evidence), updated_at = now()
   WHERE operation_id = p_operation_id AND email_hash = p_email_hash AND payload_hash = p_payload_hash
     AND (status = 'unknown' OR (status = 'pending' AND updated_at < now() - interval '24 hours'));
  IF NOT FOUND THEN RETURN false; END IF;
  IF p_status = 'sent' THEN
    INSERT INTO public.personal_free_ebook_registrations(email_hash, email_normalized, recipient_name, consent_purpose, consent_version, consented_at)
    SELECT email_hash, lower(btrim(p_email)), btrim(p_name), consent_purpose, consent_version, consented_at
      FROM public.personal_free_ebook_requests WHERE operation_id = p_operation_id
    ON CONFLICT (email_hash) DO NOTHING;
  END IF;
  RETURN true;
END;
$function$


CREATE OR REPLACE FUNCTION public.record_consultation_provider_observation(p_intent_id uuid, p_provider_event_key_hash text, p_provider_payment_id text, p_observed_status text, p_amount_cents bigint, p_currency text, p_payment_method text, p_provider_observed_at timestamp with time zone)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_intent public.consultation_payment_intents%ROWTYPE;
  v_disposition text;
  v_fingerprint text;
  v_existing public.consultation_provider_observations%ROWTYPE;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''), ''
  ) IS DISTINCT FROM 'service_role'
    OR p_intent_id IS NULL
    OR p_provider_event_key_hash IS NULL OR p_provider_event_key_hash !~ '^[a-f0-9]{64}$'
    OR p_provider_payment_id IS NULL
    OR pg_catalog.char_length(pg_catalog.btrim(p_provider_payment_id)) NOT BETWEEN 1 AND 120
    OR p_observed_status IS NULL
    OR p_observed_status NOT IN ('pending','in_process','approved','rejected','cancelled')
    OR p_amount_cents IS NULL OR p_amount_cents <= 0
    OR p_currency IS DISTINCT FROM 'BRL'
    OR p_payment_method IS NULL OR p_payment_method NOT IN ('pix','card')
    OR p_provider_observed_at IS NULL
    OR p_provider_observed_at > pg_catalog.now() + interval '5 minutes' THEN
    RAISE EXCEPTION 'invalid or unauthorized provider observation' USING ERRCODE = '42501';
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('consultation-provider-event:' || p_provider_event_key_hash, 0)
  );

  SELECT intent.* INTO v_intent FROM public.consultation_payment_intents intent
  WHERE intent.id = p_intent_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'intent not found' USING ERRCODE = 'P0002'; END IF;

  v_fingerprint := pg_catalog.encode(extensions.digest(pg_catalog.convert_to(
    pg_catalog.jsonb_build_object(
      'intent_id', p_intent_id,
      'provider_payment_id', pg_catalog.btrim(p_provider_payment_id),
      'status', p_observed_status,
      'amount_cents', p_amount_cents,
      'currency', p_currency,
      'payment_method', p_payment_method,
      'provider_observed_at', p_provider_observed_at
    )::text, 'UTF8'), 'sha256'), 'hex');

  v_disposition := CASE
    WHEN EXISTS (SELECT 1 FROM public.consultation_provider_observations observation
      WHERE observation.provider_event_key_hash = p_provider_event_key_hash
        AND observation.observation_fingerprint IS DISTINCT FROM v_fingerprint)
      OR (v_intent.provider_payment_id IS NOT NULL AND v_intent.provider_payment_id IS DISTINCT FROM pg_catalog.btrim(p_provider_payment_id))
      OR v_intent.amount_cents IS DISTINCT FROM p_amount_cents
      OR v_intent.currency IS DISTINCT FROM p_currency
      OR v_intent.payment_method IS DISTINCT FROM p_payment_method
      THEN 'conflict'
    WHEN p_observed_status = 'approved' AND v_intent.status IN ('rejected','cancelled')
      THEN 'late_approval_after_terminal_state'
    WHEN p_observed_status <> 'approved' AND v_intent.status = 'approved'
      THEN 'conflict'
    WHEN p_observed_status <> 'approved' AND v_intent.provider_status = 'approved'
      THEN 'conflict'
    WHEN coalesce(v_intent.provider_status, v_intent.status) IN ('rejected','cancelled')
      AND p_observed_status <> coalesce(v_intent.provider_status, v_intent.status)
      THEN 'conflict'
    WHEN v_intent.provider_status = 'in_process' AND p_observed_status = 'pending'
      THEN 'conflict'
    ELSE 'recorded'
  END;

  INSERT INTO public.consultation_provider_observations (
    intent_id, provider_event_key_hash, observation_fingerprint, provider_payment_id, observed_status,
    amount_cents, currency, payment_method, provider_observed_at, disposition
  ) VALUES (
    p_intent_id, p_provider_event_key_hash, v_fingerprint, pg_catalog.btrim(p_provider_payment_id),
    p_observed_status, p_amount_cents, p_currency, p_payment_method,
    p_provider_observed_at, v_disposition
  ) ON CONFLICT (provider_event_key_hash, observation_fingerprint) DO NOTHING;

  IF NOT FOUND THEN
    SELECT observation.* INTO v_existing FROM public.consultation_provider_observations observation
    WHERE observation.provider_event_key_hash = p_provider_event_key_hash
      AND observation.observation_fingerprint = v_fingerprint;
    IF v_existing.intent_id IS DISTINCT FROM p_intent_id
      OR v_existing.provider_payment_id IS DISTINCT FROM pg_catalog.btrim(p_provider_payment_id)
      OR v_existing.observed_status IS DISTINCT FROM p_observed_status
      OR v_existing.amount_cents IS DISTINCT FROM p_amount_cents
      OR v_existing.currency IS DISTINCT FROM p_currency
      OR v_existing.payment_method IS DISTINCT FROM p_payment_method
      OR v_existing.provider_observed_at IS DISTINCT FROM p_provider_observed_at THEN
      RAISE EXCEPTION 'provider event key reused with different observation' USING ERRCODE = '23505';
    END IF;
    RETURN CASE
      WHEN v_existing.disposition IN ('conflict', 'late_approval_after_terminal_state')
        THEN v_existing.disposition
      ELSE 'duplicate'
    END;
  END IF;

  RETURN v_disposition;
END;
$function$


CREATE OR REPLACE FUNCTION public.rename_workspace_diet_template(p_workspace_id uuid, p_template_id bigint, p_name text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ declare v_id bigint; v_name text := btrim(coalesce(p_name,'')); begin if p_workspace_id is null or p_template_id is null then raise exception 'workspace_id e template_id sao obrigatorios'; end if; if v_name = '' then raise exception 'O nome do modelo e obrigatorio'; end if; if not exists (select 1 from workspace_members where workspace_id=p_workspace_id and user_id=auth.uid() and status='active') then raise exception 'Usuario nao e membro ativo deste workspace'; end if; update diet_templates set name=v_name where id=p_template_id and workspace_id=p_workspace_id returning id into v_id; if v_id is null then raise exception 'Modelo nao encontrado neste workspace'; end if; return v_id; end; $function$


CREATE OR REPLACE FUNCTION public.reserve_personal_free_ebook(p_operation_id uuid, p_email_hash text, p_payload_hash text, p_consent_version text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
DECLARE existing public.personal_free_ebook_requests%ROWTYPE; inserted boolean;
BEGIN
  IF p_operation_id IS NULL OR p_email_hash IS NULL OR p_email_hash !~ '^[a-f0-9]{64}$'
     OR p_payload_hash IS NULL OR p_payload_hash !~ '^[a-f0-9]{64}$' OR p_consent_version IS DISTINCT FROM 'ebook-delivery-v1' THEN
    RAISE EXCEPTION 'invalid ebook request' USING ERRCODE = '22023';
  END IF;
  INSERT INTO public.personal_free_ebook_requests(operation_id, email_hash, payload_hash, consent_purpose, consent_version, status)
  VALUES (p_operation_id, p_email_hash, p_payload_hash, 'ebook_delivery', p_consent_version, 'pending')
  ON CONFLICT DO NOTHING RETURNING true INTO inserted;
  IF inserted THEN RETURN 'reserved'; END IF;
  SELECT * INTO existing FROM public.personal_free_ebook_requests
    WHERE operation_id = p_operation_id;
  IF FOUND THEN
    IF existing.email_hash <> p_email_hash OR existing.payload_hash <> p_payload_hash THEN
      RETURN 'conflict';
    END IF;
    RETURN existing.status;
  END IF;
  RETURN 'existing';
END;
$function$


CREATE OR REPLACE FUNCTION public.revoke_patient_portal_workspace_link(p_workspace_id uuid, p_patient_id bigint, p_auth_user_id uuid, p_revoked_by uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF auth.role() IS DISTINCT FROM 'service_role'
    OR p_workspace_id IS NULL
    OR p_patient_id IS NULL
    OR p_auth_user_id IS NULL
    OR p_revoked_by IS NULL THEN
    RETURN false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.workspaces AS workspace
    WHERE workspace.id = p_workspace_id
  ) THEN
    RETURN false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.workspace_members AS member
    WHERE member.workspace_id = p_workspace_id
      AND member.user_id = p_revoked_by
      AND member.role = 'owner'
      AND member.status = 'active'
  ) THEN
    RETURN false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.patients AS patient
    WHERE patient.id = p_patient_id
      AND patient.workspace_id = p_workspace_id
      AND patient.workspace_id IS NOT NULL
  ) THEN
    RETURN false;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_workspace_id::text || ':' || p_patient_id::text, 0)
  );

  UPDATE public.patient_portal_link_invitations AS invitation
  SET status = 'revoked', revoked_by = p_revoked_by,
      revoked_at = pg_catalog.now(), updated_at = pg_catalog.now()
  WHERE invitation.workspace_id = p_workspace_id
    AND invitation.patient_id = p_patient_id
    AND invitation.status = 'pending';

  UPDATE public.patient_portal_workspace_links AS link
  SET status = 'revoked', revoked_at = pg_catalog.now(), updated_at = pg_catalog.now()
  WHERE link.workspace_id = p_workspace_id
    AND link.patient_id = p_patient_id
    AND link.auth_user_id = p_auth_user_id
    AND link.status = 'active';

  RETURN true;
END;
$function$


CREATE OR REPLACE FUNCTION public.save_admin_diet_template_aggregate(p_template_id bigint, p_template jsonb, p_meals jsonb, p_replace_meals boolean DEFAULT true)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_template public.diet_templates%ROWTYPE;
  v_id bigint := p_template_id;
  v_parent_meal_id bigint;
  v_meal_id bigint;
  v_meal jsonb;
  v_sub jsonb;
  v_food jsonb;
  v_sub_id bigint;
  v_idx integer := 0;
  v_food_idx integer;
  v_result jsonb;
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL OR NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'admin authentication required' USING ERRCODE = '42501';
  END IF;
  IF p_template IS NOT NULL AND jsonb_typeof(p_template) <> 'object' THEN RAISE EXCEPTION 'template must be an object'; END IF;
  IF jsonb_typeof(coalesce(p_meals,'[]'::jsonb)) <> 'array' OR jsonb_array_length(coalesce(p_meals,'[]'::jsonb)) > 64
     OR octet_length(coalesce(p_template,'{}'::jsonb)::text || coalesce(p_meals,'[]'::jsonb)::text) > 1000000 THEN
    RAISE EXCEPTION 'invalid or oversized template payload';
  END IF;
  IF EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(p_meals,'[]'::jsonb)) m WHERE jsonb_typeof(m) <> 'object'
    OR jsonb_typeof(coalesce(m->'foods','[]'::jsonb)) <> 'array'
    OR jsonb_typeof(coalesce(m->'substitutions','[]'::jsonb)) <> 'array'
    OR jsonb_array_length(coalesce(m->'foods','[]'::jsonb)) > 128
    OR jsonb_array_length(coalesce(m->'substitutions','[]'::jsonb)) > 32) THEN
    RAISE EXCEPTION 'invalid template meal payload';
  END IF;
  IF v_id IS NOT NULL THEN
    SELECT * INTO v_template FROM public.diet_templates WHERE id = v_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'diet template not found'; END IF;
  END IF;
  IF v_id IS NULL THEN
    INSERT INTO public.diet_templates(name, description, strategy, total_kcal, protein_g, carbs_g, fat_g, is_active, search_aliases)
    VALUES (coalesce(nullif(p_template->>'name',''), 'Modelo'), p_template->>'description', p_template->>'strategy',
      nullif(p_template->>'total_kcal','')::numeric, nullif(p_template->>'protein_g','')::numeric,
      nullif(p_template->>'carbs_g','')::numeric, nullif(p_template->>'fat_g','')::numeric,
      coalesce((p_template->>'is_active')::boolean,true), ARRAY(SELECT jsonb_array_elements_text(coalesce(p_template->'search_aliases','[]'::jsonb))) )
    RETURNING id INTO v_id;
  ELSIF p_template IS NOT NULL THEN
    UPDATE public.diet_templates SET
      name = CASE WHEN p_template ? 'name' THEN coalesce(nullif(p_template->>'name',''),name) ELSE name END,
      description = CASE WHEN p_template ? 'description' THEN p_template->>'description' ELSE description END,
      strategy = CASE WHEN p_template ? 'strategy' THEN p_template->>'strategy' ELSE strategy END,
      total_kcal = CASE WHEN p_template ? 'total_kcal' THEN nullif(p_template->>'total_kcal','')::numeric ELSE total_kcal END,
      protein_g = CASE WHEN p_template ? 'protein_g' THEN nullif(p_template->>'protein_g','')::numeric ELSE protein_g END,
      carbs_g = CASE WHEN p_template ? 'carbs_g' THEN nullif(p_template->>'carbs_g','')::numeric ELSE carbs_g END,
      fat_g = CASE WHEN p_template ? 'fat_g' THEN nullif(p_template->>'fat_g','')::numeric ELSE fat_g END,
      is_active = CASE WHEN p_template ? 'is_active' THEN (p_template->>'is_active')::boolean ELSE is_active END,
      search_aliases = CASE WHEN p_template ? 'search_aliases' THEN ARRAY(SELECT jsonb_array_elements_text(p_template->'search_aliases')) ELSE search_aliases END
    WHERE id = v_id;
  END IF;
  IF p_replace_meals THEN
    DELETE FROM public.diet_template_meals WHERE template_id = v_id;
    FOR v_meal IN SELECT value FROM jsonb_array_elements(coalesce(p_meals,'[]'::jsonb)) LOOP
      INSERT INTO public.diet_template_meals(template_id, meal_name, time_suggestion, order_index, notes)
      VALUES(v_id, coalesce(nullif(v_meal->>'meal_name',''),'Refeição'), coalesce(v_meal->>'time_suggestion',''),
        coalesce(nullif(v_meal->>'order_index','')::smallint,v_idx::smallint), v_meal->>'notes')
      RETURNING id INTO v_parent_meal_id;
      v_food_idx := 0;
      FOR v_food IN SELECT value FROM jsonb_array_elements(coalesce(v_meal->'foods','[]'::jsonb)) LOOP
        IF nullif(btrim(coalesce(v_food->>'food_name','')),'') IS NOT NULL THEN
          INSERT INTO public.diet_template_foods(template_meal_id, food_name, quantity, unit, household_measure,
            measure_amount, kcal_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, order_index, food_group, notes)
          VALUES(v_parent_meal_id, btrim(v_food->>'food_name'), nullif(v_food->>'quantity','')::numeric,
            coalesce(v_food->>'unit','g'), v_food->>'household_measure', nullif(v_food->>'measure_amount','')::numeric,
            nullif(v_food->>'kcal_per_100g','')::numeric, nullif(v_food->>'protein_per_100g','')::numeric,
            nullif(v_food->>'carbs_per_100g','')::numeric, nullif(v_food->>'fat_per_100g','')::numeric,
            coalesce(nullif(v_food->>'order_index','')::smallint,v_food_idx::smallint), v_food->>'food_group',v_food->>'notes');
          v_food_idx := v_food_idx + 1;
        END IF;
      END LOOP;
      FOR v_sub IN SELECT value FROM jsonb_array_elements(coalesce(v_meal->'substitutions','[]'::jsonb)) LOOP
        INSERT INTO public.diet_template_meals(template_id, meal_name, time_suggestion, order_index, notes, is_substitution_of)
        VALUES(v_id, coalesce(nullif(v_sub->>'meal_name',''),'Alternativa'), coalesce(v_sub->>'time_suggestion',''),
          coalesce(nullif(v_sub->>'order_index','')::smallint,v_idx::smallint), v_sub->>'notes', v_parent_meal_id)
        RETURNING id INTO v_sub_id;
        v_food_idx := 0;
        FOR v_food IN SELECT value FROM jsonb_array_elements(coalesce(v_sub->'foods','[]'::jsonb)) LOOP
          IF nullif(btrim(coalesce(v_food->>'food_name','')),'') IS NOT NULL THEN
            INSERT INTO public.diet_template_foods(template_meal_id, food_name, quantity, unit, household_measure,
              measure_amount, kcal_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, order_index, food_group, notes)
            VALUES(v_sub_id, btrim(v_food->>'food_name'), nullif(v_food->>'quantity','')::numeric,
              coalesce(v_food->>'unit','g'), v_food->>'household_measure', nullif(v_food->>'measure_amount','')::numeric,
              nullif(v_food->>'kcal_per_100g','')::numeric, nullif(v_food->>'protein_per_100g','')::numeric,
              nullif(v_food->>'carbs_per_100g','')::numeric, nullif(v_food->>'fat_per_100g','')::numeric,
              coalesce(nullif(v_food->>'order_index','')::smallint,v_food_idx::smallint), v_food->>'food_group',v_food->>'notes');
            v_food_idx := v_food_idx + 1;
          END IF;
        END LOOP;
      END LOOP;
      v_idx := v_idx + 1;
    END LOOP;
  END IF;
  SELECT to_jsonb(t) INTO v_result FROM public.diet_templates t WHERE id = v_id;
  RETURN v_result;
END;
$function$


CREATE OR REPLACE FUNCTION public.save_admin_meal_plan_aggregate(p_plan_id bigint DEFAULT NULL::bigint, p_plan jsonb DEFAULT NULL::jsonb, p_meals jsonb DEFAULT '[]'::jsonb, p_replace_meals boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_plan public.meal_plans%ROWTYPE;
  v_patient_id bigint;
  v_workspace_id uuid;
  v_meal jsonb;
  v_food jsonb;
  v_meal_id bigint;
  v_plan_id bigint := p_plan_id;
  v_idx integer := 0;
  v_food_idx integer;
  v_result jsonb;
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL
     OR NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'admin authentication required' USING ERRCODE = '42501';
  END IF;
  IF p_plan IS NOT NULL AND jsonb_typeof(p_plan) <> 'object' THEN RAISE EXCEPTION 'plan must be an object'; END IF;
  IF jsonb_typeof(coalesce(p_meals, '[]'::jsonb)) <> 'array'
     OR jsonb_array_length(coalesce(p_meals, '[]'::jsonb)) > 64
     OR octet_length(coalesce(p_plan, '{}'::jsonb)::text || coalesce(p_meals, '[]'::jsonb)::text) > 1000000 THEN
    RAISE EXCEPTION 'invalid or oversized meal plan payload';
  END IF;
  IF EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(p_meals, '[]'::jsonb)) x WHERE jsonb_typeof(x) <> 'object') THEN
    RAISE EXCEPTION 'each meal must be an object';
  END IF;
  IF EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(p_meals, '[]'::jsonb)) x
    WHERE jsonb_typeof(coalesce(x->'foods','[]'::jsonb)) <> 'array'
       OR jsonb_typeof(coalesce(x->'substitution_items','[]'::jsonb)) <> 'array'
       OR jsonb_typeof(coalesce(x->'alternative_meals','[]'::jsonb)) <> 'array'
       OR jsonb_array_length(coalesce(x->'foods','[]'::jsonb)) > 128) THEN
    RAISE EXCEPTION 'invalid meal children payload';
  END IF;
  IF EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(p_meals, '[]'::jsonb)) x,
                         jsonb_array_elements(coalesce(x->'foods','[]'::jsonb)) f
             WHERE jsonb_typeof(f) <> 'object') THEN
    RAISE EXCEPTION 'each food must be an object';
  END IF;

  IF v_plan_id IS NOT NULL THEN
    SELECT * INTO v_plan FROM public.meal_plans WHERE id = v_plan_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'meal plan not found'; END IF;
  END IF;
  IF p_plan IS NOT NULL AND p_plan ? 'patient_id' THEN
    v_patient_id := nullif(p_plan->>'patient_id','')::bigint;
  ELSIF v_plan_id IS NOT NULL THEN
    v_patient_id := v_plan.patient_id;
  END IF;
  IF v_patient_id IS NULL THEN RAISE EXCEPTION 'patient_id is required'; END IF;
  IF v_plan_id IS NOT NULL AND v_patient_id <> v_plan.patient_id THEN RAISE EXCEPTION 'patient reassignment is not allowed'; END IF;
  SELECT p.workspace_id INTO v_workspace_id FROM public.patients p WHERE p.id = v_patient_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'patient not found'; END IF;

  IF v_plan_id IS NULL THEN
    INSERT INTO public.meal_plans(patient_id, workspace_id, title, start_date, end_date, daily_calories, notes,
      strategy_type, target_calories, target_protein_g, target_carbs_g, target_fat_g, measurement_id, get_kcal)
    VALUES (v_patient_id, v_workspace_id,
      coalesce(nullif(p_plan->>'title',''), 'Plano Alimentar'), nullif(p_plan->>'start_date','')::date,
      nullif(p_plan->>'end_date','')::date, nullif(p_plan->>'daily_calories','')::numeric,
      p_plan->>'notes', p_plan->>'strategy_type', nullif(p_plan->>'target_calories','')::numeric,
      nullif(p_plan->>'target_protein_g','')::numeric, nullif(p_plan->>'target_carbs_g','')::numeric,
      nullif(p_plan->>'target_fat_g','')::numeric, nullif(p_plan->>'measurement_id','')::bigint,
      nullif(p_plan->>'get_kcal','')::numeric)
    RETURNING id INTO v_plan_id;
  ELSIF p_plan IS NOT NULL THEN
    UPDATE public.meal_plans SET
      title = CASE WHEN p_plan ? 'title' THEN coalesce(nullif(p_plan->>'title',''), title) ELSE title END,
      start_date = CASE WHEN p_plan ? 'start_date' THEN nullif(p_plan->>'start_date','')::date ELSE start_date END,
      end_date = CASE WHEN p_plan ? 'end_date' THEN nullif(p_plan->>'end_date','')::date ELSE end_date END,
      daily_calories = CASE WHEN p_plan ? 'daily_calories' THEN nullif(p_plan->>'daily_calories','')::numeric ELSE daily_calories END,
      notes = CASE WHEN p_plan ? 'notes' THEN p_plan->>'notes' ELSE notes END,
      strategy_type = CASE WHEN p_plan ? 'strategy_type' THEN p_plan->>'strategy_type' ELSE strategy_type END,
      target_calories = CASE WHEN p_plan ? 'target_calories' THEN nullif(p_plan->>'target_calories','')::numeric ELSE target_calories END,
      target_protein_g = CASE WHEN p_plan ? 'target_protein_g' THEN nullif(p_plan->>'target_protein_g','')::numeric ELSE target_protein_g END,
      target_carbs_g = CASE WHEN p_plan ? 'target_carbs_g' THEN nullif(p_plan->>'target_carbs_g','')::numeric ELSE target_carbs_g END,
      target_fat_g = CASE WHEN p_plan ? 'target_fat_g' THEN nullif(p_plan->>'target_fat_g','')::numeric ELSE target_fat_g END,
      measurement_id = CASE WHEN p_plan ? 'measurement_id' THEN nullif(p_plan->>'measurement_id','')::bigint ELSE measurement_id END,
      get_kcal = CASE WHEN p_plan ? 'get_kcal' THEN nullif(p_plan->>'get_kcal','')::numeric ELSE get_kcal END
    WHERE id = v_plan_id;
  END IF;

  IF p_replace_meals THEN
    DELETE FROM public.meals WHERE plan_id = v_plan_id;
    FOR v_meal IN SELECT value FROM jsonb_array_elements(coalesce(p_meals,'[]'::jsonb)) LOOP
      -- workspace_id propagado para meals (antes ficava NULL, bloqueando RLS)
      INSERT INTO public.meals(plan_id, workspace_id, meal_name, time_suggestion, notes, sort_order, substitution_items, alternative_meals)
      VALUES (v_plan_id, v_workspace_id, coalesce(nullif(v_meal->>'meal_name',''), 'Refeição'), coalesce(v_meal->>'time_suggestion',''),
        coalesce(v_meal->>'notes',''), v_idx, coalesce(v_meal->'substitution_items','[]'::jsonb),
        coalesce(v_meal->'alternative_meals','[]'::jsonb)) RETURNING id INTO v_meal_id;
      v_food_idx := 0;
      FOR v_food IN SELECT value FROM jsonb_array_elements(coalesce(v_meal->'foods','[]'::jsonb)) LOOP
        IF nullif(btrim(coalesce(v_food->>'food_name','')),'') IS NOT NULL THEN
          -- workspace_id propagado para meal_foods (antes ficava NULL, bloqueando RLS)
          INSERT INTO public.meal_foods(meal_id, workspace_id, food_name, quantity, unit, calories, protein, carbs, fat, notes,
            sort_order, kcal_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, household_measure, measure_amount, food_group)
          VALUES (v_meal_id, v_workspace_id, btrim(v_food->>'food_name'), nullif(v_food->>'quantity','')::numeric,
            coalesce(v_food->>'unit','g'), nullif(v_food->>'calories','')::numeric, nullif(v_food->>'protein','')::numeric,
            nullif(v_food->>'carbs','')::numeric, nullif(v_food->>'fat','')::numeric, v_food->>'notes', v_food_idx,
            nullif(v_food->>'kcal_per_100g','')::numeric, nullif(v_food->>'protein_per_100g','')::numeric,
            nullif(v_food->>'carbs_per_100g','')::numeric, nullif(v_food->>'fat_per_100g','')::numeric,
            v_food->>'household_measure', nullif(v_food->>'measure_amount','')::numeric, v_food->>'food_group');
          v_food_idx := v_food_idx + 1;
        END IF;
      END LOOP;
      v_idx := v_idx + 1;
    END LOOP;
  END IF;
  SELECT to_jsonb(mp) INTO v_result FROM public.meal_plans mp WHERE id = v_plan_id;
  RETURN v_result;
END;
$function$


CREATE OR REPLACE FUNCTION public.save_admin_meal_preset_aggregate(p_preset_id bigint, p_preset jsonb, p_foods jsonb, p_replace_foods boolean DEFAULT true)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_preset public.meal_presets%ROWTYPE;
  v_id bigint := p_preset_id;
  v_food jsonb;
  v_idx integer := 0;
  v_result jsonb;
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL OR NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'admin authentication required' USING ERRCODE = '42501';
  END IF;
  IF p_preset IS NOT NULL AND jsonb_typeof(p_preset) <> 'object' THEN RAISE EXCEPTION 'preset must be an object'; END IF;
  IF jsonb_typeof(coalesce(p_foods,'[]'::jsonb)) <> 'array' OR jsonb_array_length(coalesce(p_foods,'[]'::jsonb)) > 128
     OR octet_length(coalesce(p_preset,'{}'::jsonb)::text || coalesce(p_foods,'[]'::jsonb)::text) > 500000 THEN
    RAISE EXCEPTION 'invalid or oversized preset payload';
  END IF;
  IF EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(p_foods,'[]'::jsonb)) f WHERE jsonb_typeof(f) <> 'object') THEN
    RAISE EXCEPTION 'each preset food must be an object';
  END IF;
  IF v_id IS NOT NULL THEN
    SELECT * INTO v_preset FROM public.meal_presets WHERE id = v_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'meal preset not found'; END IF;
  END IF;
  IF v_id IS NULL THEN
    INSERT INTO public.meal_presets(name, description, meal_name, time_suggestion, notes, strategy,
      total_kcal, protein_g, carbs_g, fat_g, is_active, source_template_id, source_template_meal_id, search_aliases)
    VALUES(coalesce(nullif(p_preset->>'name',''),'Modelo'), p_preset->>'description',
      coalesce(nullif(p_preset->>'meal_name',''),'Refeição'), p_preset->>'time_suggestion',p_preset->>'notes',p_preset->>'strategy',
      nullif(p_preset->>'total_kcal','')::numeric,nullif(p_preset->>'protein_g','')::numeric,
      nullif(p_preset->>'carbs_g','')::numeric,nullif(p_preset->>'fat_g','')::numeric,
      coalesce((p_preset->>'is_active')::boolean,true), nullif(p_preset->>'source_template_id','')::bigint,
      nullif(p_preset->>'source_template_meal_id','')::bigint,
      ARRAY(SELECT jsonb_array_elements_text(coalesce(p_preset->'search_aliases','[]'::jsonb))))
    RETURNING id INTO v_id;
  ELSIF p_preset IS NOT NULL THEN
    UPDATE public.meal_presets SET
      name = CASE WHEN p_preset ? 'name' THEN coalesce(nullif(p_preset->>'name',''),name) ELSE name END,
      description = CASE WHEN p_preset ? 'description' THEN p_preset->>'description' ELSE description END,
      meal_name = CASE WHEN p_preset ? 'meal_name' THEN coalesce(nullif(p_preset->>'meal_name',''),meal_name) ELSE meal_name END,
      time_suggestion = CASE WHEN p_preset ? 'time_suggestion' THEN p_preset->>'time_suggestion' ELSE time_suggestion END,
      notes = CASE WHEN p_preset ? 'notes' THEN p_preset->>'notes' ELSE notes END,
      strategy = CASE WHEN p_preset ? 'strategy' THEN p_preset->>'strategy' ELSE strategy END,
      total_kcal = CASE WHEN p_preset ? 'total_kcal' THEN nullif(p_preset->>'total_kcal','')::numeric ELSE total_kcal END,
      protein_g = CASE WHEN p_preset ? 'protein_g' THEN nullif(p_preset->>'protein_g','')::numeric ELSE protein_g END,
      carbs_g = CASE WHEN p_preset ? 'carbs_g' THEN nullif(p_preset->>'carbs_g','')::numeric ELSE carbs_g END,
      fat_g = CASE WHEN p_preset ? 'fat_g' THEN nullif(p_preset->>'fat_g','')::numeric ELSE fat_g END,
      is_active = CASE WHEN p_preset ? 'is_active' THEN (p_preset->>'is_active')::boolean ELSE is_active END,
      source_template_id = CASE WHEN p_preset ? 'source_template_id' THEN nullif(p_preset->>'source_template_id','')::bigint ELSE source_template_id END,
      source_template_meal_id = CASE WHEN p_preset ? 'source_template_meal_id' THEN nullif(p_preset->>'source_template_meal_id','')::bigint ELSE source_template_meal_id END,
      search_aliases = CASE WHEN p_preset ? 'search_aliases' THEN ARRAY(SELECT jsonb_array_elements_text(p_preset->'search_aliases')) ELSE search_aliases END
    WHERE id = v_id;
  END IF;
  IF p_replace_foods THEN
    DELETE FROM public.meal_preset_foods WHERE preset_id = v_id;
    FOR v_food IN SELECT value FROM jsonb_array_elements(coalesce(p_foods,'[]'::jsonb)) LOOP
      IF nullif(btrim(coalesce(v_food->>'food_name','')),'') IS NOT NULL THEN
        INSERT INTO public.meal_preset_foods(preset_id, food_name, quantity, unit, calories, protein, carbs, fat,
          kcal_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, notes, sort_order,
          household_measure, measure_amount, food_group)
        VALUES(v_id, btrim(v_food->>'food_name'), nullif(v_food->>'quantity','')::numeric, coalesce(v_food->>'unit','g'),
          nullif(v_food->>'calories','')::numeric, nullif(v_food->>'protein','')::numeric,
          nullif(v_food->>'carbs','')::numeric, nullif(v_food->>'fat','')::numeric,
          nullif(v_food->>'kcal_per_100g','')::numeric, nullif(v_food->>'protein_per_100g','')::numeric,
          nullif(v_food->>'carbs_per_100g','')::numeric, nullif(v_food->>'fat_per_100g','')::numeric,
          v_food->>'notes', coalesce(nullif(v_food->>'sort_order','')::smallint,v_idx::smallint),
          v_food->>'household_measure', nullif(v_food->>'measure_amount','')::numeric, v_food->>'food_group');
        v_idx := v_idx + 1;
      END IF;
    END LOOP;
  END IF;
  SELECT to_jsonb(p) INTO v_result FROM public.meal_presets p WHERE id = v_id;
  RETURN v_result;
END;
$function$


CREATE OR REPLACE FUNCTION public.save_workout_plan_draft(p_version_id bigint, p_expected_revision bigint, p_title text, p_goal text, p_frequency text, p_valid_from date, p_valid_until date, p_general_notes text, p_sessions jsonb)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_workspace_id uuid;
  v_revision bigint;
  v_session jsonb;
  v_exercise jsonb;
  v_session_id bigint;
  v_session_order integer := 0;
  v_exercise_order integer;
BEGIN
  IF nullif(btrim(coalesce(p_title, '')), '') IS NULL THEN
    RAISE EXCEPTION 'workout title is required';
  END IF;
  IF jsonb_typeof(coalesce(p_sessions, '[]'::jsonb)) <> 'array' THEN
    RAISE EXCEPTION 'sessions must be a JSON array';
  END IF;
  IF jsonb_array_length(coalesce(p_sessions, '[]'::jsonb)) > 100 THEN
    RAISE EXCEPTION 'too many workout sessions';
  END IF;

  UPDATE public.workout_plan_versions AS version_row
  SET title = btrim(p_title),
      goal = coalesce(p_goal, ''),
      frequency = coalesce(p_frequency, ''),
      valid_from = p_valid_from,
      valid_until = p_valid_until,
      general_notes = coalesce(p_general_notes, ''),
      revision = version_row.revision + 1,
      updated_at = now()
  WHERE version_row.id = p_version_id
    AND version_row.status = 'draft'
    AND version_row.revision = p_expected_revision
  RETURNING version_row.workspace_id, version_row.revision
  INTO v_workspace_id, v_revision;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'workout draft changed concurrently or is not editable';
  END IF;

  DELETE FROM public.workout_sessions WHERE version_id = p_version_id;

  FOR v_session IN
    SELECT value FROM jsonb_array_elements(coalesce(p_sessions, '[]'::jsonb))
  LOOP
    IF jsonb_typeof(coalesce(v_session->'exercises', '[]'::jsonb)) <> 'array' THEN
      RAISE EXCEPTION 'exercises must be a JSON array';
    END IF;
    IF jsonb_array_length(coalesce(v_session->'exercises', '[]'::jsonb)) > 250 THEN
      RAISE EXCEPTION 'too many exercises in workout session';
    END IF;

    INSERT INTO public.workout_sessions(version_id, title, notes, sort_order)
    VALUES (
      p_version_id,
      coalesce(nullif(btrim(v_session->>'title'), ''), format('Treino %s', v_session_order + 1)),
      coalesce(v_session->>'notes', ''),
      v_session_order
    )
    RETURNING id INTO v_session_id;

    v_exercise_order := 0;
    FOR v_exercise IN
      SELECT value FROM jsonb_array_elements(coalesce(v_session->'exercises', '[]'::jsonb))
    LOOP
      IF nullif(btrim(coalesce(v_exercise->>'name', '')), '') IS NOT NULL THEN
        INSERT INTO public.workout_plan_exercises(
          session_id, name, sets, repetitions, reference_load, rest,
          instructions, demo_url, sort_order
        ) VALUES (
          v_session_id,
          btrim(v_exercise->>'name'),
          coalesce(v_exercise->>'sets', ''),
          coalesce(v_exercise->>'repetitions', ''),
          coalesce(v_exercise->>'reference_load', ''),
          coalesce(v_exercise->>'rest', ''),
          coalesce(v_exercise->>'instructions', ''),
          coalesce(v_exercise->>'demo_url', ''),
          v_exercise_order
        );
      END IF;
      v_exercise_order := v_exercise_order + 1;
    END LOOP;
    v_session_order := v_session_order + 1;
  END LOOP;

  RETURN v_revision;
END;
$function$


CREATE OR REPLACE FUNCTION public.save_workout_preset_draft(p_preset_version_id bigint, p_title text, p_goal text, p_frequency text, p_valid_from date, p_valid_until date, p_general_notes text, p_sessions jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_workspace_id uuid;
  v_session jsonb;
  v_exercise jsonb;
  v_session_id bigint;
  v_session_order integer := 0;
  v_exercise_order integer;
BEGIN
  IF jsonb_typeof(coalesce(p_sessions, '[]'::jsonb)) <> 'array' THEN
    RAISE EXCEPTION 'sessions must be a JSON array';
  END IF;
  UPDATE public.workout_preset_versions SET
    title = btrim(p_title), goal = coalesce(p_goal, ''), frequency = coalesce(p_frequency, ''),
    valid_from = p_valid_from, valid_until = p_valid_until,
    general_notes = coalesce(p_general_notes, '')
  WHERE id = p_preset_version_id AND status = 'draft'
  RETURNING workspace_id INTO v_workspace_id;
  IF NOT FOUND OR NOT public.can_manage_workout_library(v_workspace_id) THEN
    RAISE EXCEPTION 'editable draft in an authorized workspace required';
  END IF;

  DELETE FROM public.workout_preset_sessions WHERE version_id = p_preset_version_id;
  FOR v_session IN SELECT value FROM jsonb_array_elements(coalesce(p_sessions, '[]'::jsonb)) LOOP
    INSERT INTO public.workout_preset_sessions(workspace_id, version_id, title, notes, sort_order)
      VALUES (v_workspace_id, p_preset_version_id, coalesce(v_session->>'title',''),
        coalesce(v_session->>'notes',''), coalesce((v_session->>'sort_order')::integer, v_session_order))
      RETURNING id INTO v_session_id;
    v_exercise_order := 0;
    FOR v_exercise IN SELECT value FROM jsonb_array_elements(coalesce(v_session->'exercises','[]'::jsonb)) LOOP
      IF nullif(btrim(coalesce(v_exercise->>'name','')), '') IS NOT NULL THEN
        INSERT INTO public.workout_preset_exercises(
          workspace_id, session_id, catalog_exercise_id, name, sets, repetitions,
          reference_load, rest, instructions, demo_url, sort_order
        ) VALUES (
          v_workspace_id, v_session_id, nullif(v_exercise->>'catalog_exercise_id','')::bigint,
          btrim(v_exercise->>'name'), coalesce(v_exercise->>'sets',''), coalesce(v_exercise->>'repetitions',''),
          coalesce(v_exercise->>'reference_load',''), coalesce(v_exercise->>'rest',''),
          coalesce(v_exercise->>'instructions',''), coalesce(v_exercise->>'demo_url',''),
          coalesce((v_exercise->>'sort_order')::integer, v_exercise_order)
        );
      END IF;
      v_exercise_order := v_exercise_order + 1;
    END LOOP;
    v_session_order := v_session_order + 1;
  END LOOP;
END;
$function$


CREATE OR REPLACE FUNCTION public.save_workspace_exam_results(p_workspace_id uuid, p_request_id bigint, p_results jsonb)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$ DECLARE v_patient_id bigint; v_patient_name text; v_result jsonb; v_count int := 0; BEGIN IF p_workspace_id IS NULL OR p_request_id IS NULL OR p_results IS NULL OR jsonb_typeof(p_results) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'workspace, request and results array are required'; END IF; IF NOT public.can_manage_workspace_clinical(p_workspace_id) THEN RAISE EXCEPTION 'active workspace membership required' USING ERRCODE = '42501'; END IF; SELECT r.patient_id INTO v_patient_id FROM public.patient_exam_requests r WHERE r.id = p_request_id AND r.workspace_id = p_workspace_id FOR UPDATE; IF NOT FOUND THEN RAISE EXCEPTION 'exam request does not belong to workspace'; END IF; DELETE FROM public.patient_exam_results WHERE request_id = p_request_id; FOR v_result IN SELECT value FROM jsonb_array_elements(p_results) LOOP IF nullif(v_result->>'global_exam_id', '') IS NULL THEN CONTINUE; END IF; INSERT INTO public.patient_exam_results(request_id, exam_id, global_exam_id, result_value, date_collected, notes) VALUES (p_request_id, NULL, (v_result->>'global_exam_id')::bigint, nullif(v_result->>'result_value', '')::numeric, nullif(v_result->>'date_collected', '')::date, nullif(btrim(coalesce(v_result->>'notes', '')), '')) ON CONFLICT (request_id, global_exam_id) DO UPDATE SET result_value = EXCLUDED.result_value, date_collected = EXCLUDED.date_collected, notes = EXCLUDED.notes; v_count := v_count + 1; END LOOP; SELECT patient.name INTO v_patient_name FROM public.patients patient WHERE patient.id = v_patient_id; INSERT INTO public.patient_audit_logs(workspace_id, patient_id, patient_name, section_key, section_label, action, entity_type, entity_id, summary, actor_email, changed_fields, metadata) VALUES (p_workspace_id, v_patient_id, v_patient_name, 'protocolos_exames', 'Protocolos de exames', 'update', 'exam_request', p_request_id, 'Resultados laboratoriais atualizados para o pedido #' || p_request_id::text || '.', auth.jwt() ->> 'email', ARRAY['results'], jsonb_build_object('total_results', v_count)); RETURN true; END $function$


CREATE OR REPLACE FUNCTION public.save_workspace_meal_plan(p_workspace_id uuid, p_patient_id bigint, p_plan_id bigint, p_plan jsonb, p_meals jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_id bigint:=p_plan_id; v_meal jsonb; v_food jsonb; v_meal_id bigint; v_i integer:=0; v_j integer;
BEGIN
  IF auth.role() IS DISTINCT FROM 'authenticated' OR auth.uid() IS NULL
    OR NOT EXISTS (SELECT 1 FROM public.workspace_members wm WHERE wm.workspace_id=p_workspace_id
      AND wm.user_id=auth.uid() AND wm.role IN ('owner','nutritionist') AND wm.status='active')
    OR (SELECT count(*) FROM public.workspace_members wm WHERE wm.user_id=auth.uid() AND wm.status='active')<>1 THEN
    RAISE EXCEPTION 'workspace meal plan access denied' USING ERRCODE='42501';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.patients p WHERE p.id=p_patient_id AND p.workspace_id=p_workspace_id) THEN
    RAISE EXCEPTION 'workspace patient not found' USING ERRCODE='23503';
  END IF;
  IF p_plan IS NULL OR jsonb_typeof(p_plan) IS DISTINCT FROM 'object'
    OR jsonb_typeof(coalesce(p_meals,'[]'::jsonb)) IS DISTINCT FROM 'array'
    OR jsonb_array_length(coalesce(p_meals,'[]'::jsonb))>64
    OR octet_length(p_plan::text||coalesce(p_meals,'[]'::jsonb)::text)>1000000 THEN
    RAISE EXCEPTION 'invalid meal plan payload';
  END IF;
  IF EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(p_meals,'[]'::jsonb)) m
    WHERE jsonb_typeof(m)<>'object' OR jsonb_typeof(coalesce(m->'foods','[]'::jsonb))<>'array'
      OR jsonb_typeof(coalesce(m->'substitution_items','[]'::jsonb))<>'array'
      OR jsonb_typeof(coalesce(m->'alternative_meals','[]'::jsonb))<>'array'
      OR jsonb_array_length(coalesce(m->'foods','[]'::jsonb))>128) THEN RAISE EXCEPTION 'invalid meal children'; END IF;
  IF v_id IS NULL THEN
    INSERT INTO public.meal_plans(patient_id,workspace_id,title,start_date,end_date,daily_calories,notes,strategy_type,
      target_calories,target_protein_g,target_carbs_g,target_fat_g,measurement_id,get_kcal)
    VALUES(p_patient_id,p_workspace_id,coalesce(nullif(p_plan->>'title',''),'Plano Alimentar'),nullif(p_plan->>'start_date','')::date,
      nullif(p_plan->>'end_date','')::date,nullif(p_plan->>'daily_calories','')::numeric,p_plan->>'notes',p_plan->>'strategy_type',
      nullif(p_plan->>'target_calories','')::numeric,nullif(p_plan->>'target_protein_g','')::numeric,
      nullif(p_plan->>'target_carbs_g','')::numeric,nullif(p_plan->>'target_fat_g','')::numeric,
      nullif(p_plan->>'measurement_id','')::bigint,nullif(p_plan->>'get_kcal','')::numeric) RETURNING id INTO v_id;
  ELSE
    PERFORM 1 FROM public.meal_plans WHERE id=v_id AND workspace_id=p_workspace_id AND patient_id=p_patient_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'workspace meal plan not found' USING ERRCODE='42501'; END IF;
    UPDATE public.meal_plans SET title=coalesce(nullif(p_plan->>'title',''),title),
      start_date=CASE WHEN p_plan?'start_date' THEN nullif(p_plan->>'start_date','')::date ELSE start_date END,
      end_date=CASE WHEN p_plan?'end_date' THEN nullif(p_plan->>'end_date','')::date ELSE end_date END,
      daily_calories=CASE WHEN p_plan?'daily_calories' THEN nullif(p_plan->>'daily_calories','')::numeric ELSE daily_calories END,
      notes=CASE WHEN p_plan?'notes' THEN p_plan->>'notes' ELSE notes END,
      strategy_type=CASE WHEN p_plan?'strategy_type' THEN p_plan->>'strategy_type' ELSE strategy_type END,
      target_calories=CASE WHEN p_plan?'target_calories' THEN nullif(p_plan->>'target_calories','')::numeric ELSE target_calories END,
      target_protein_g=CASE WHEN p_plan?'target_protein_g' THEN nullif(p_plan->>'target_protein_g','')::numeric ELSE target_protein_g END,
      target_carbs_g=CASE WHEN p_plan?'target_carbs_g' THEN nullif(p_plan->>'target_carbs_g','')::numeric ELSE target_carbs_g END,
      target_fat_g=CASE WHEN p_plan?'target_fat_g' THEN nullif(p_plan->>'target_fat_g','')::numeric ELSE target_fat_g END,
      measurement_id=CASE WHEN p_plan?'measurement_id' THEN nullif(p_plan->>'measurement_id','')::bigint ELSE measurement_id END,
      get_kcal=CASE WHEN p_plan?'get_kcal' THEN nullif(p_plan->>'get_kcal','')::numeric ELSE get_kcal END
      WHERE id=v_id AND workspace_id=p_workspace_id AND patient_id=p_patient_id;
  END IF;
  IF (p_plan?'measurement_id') AND nullif(p_plan->>'measurement_id','') IS NOT NULL
    AND NOT EXISTS (SELECT 1 FROM public.measurements x WHERE x.id=(p_plan->>'measurement_id')::bigint
      AND x.workspace_id=p_workspace_id AND x.patient_id=p_patient_id) THEN
    RAISE EXCEPTION 'measurement does not belong to workspace patient' USING ERRCODE='23503';
  END IF;
  DELETE FROM public.meals WHERE workspace_id=p_workspace_id AND plan_id=v_id;
  FOR v_meal IN SELECT value FROM jsonb_array_elements(coalesce(p_meals,'[]'::jsonb)) LOOP
    INSERT INTO public.meals(workspace_id,plan_id,meal_name,time_suggestion,notes,sort_order,substitution_items,alternative_meals)
      VALUES(p_workspace_id,v_id,coalesce(nullif(v_meal->>'meal_name',''),'Refeição'),coalesce(v_meal->>'time_suggestion',''),
        coalesce(v_meal->>'notes',''),v_i,coalesce(v_meal->'substitution_items','[]'::jsonb),coalesce(v_meal->'alternative_meals','[]'::jsonb))
      RETURNING id INTO v_meal_id;
    v_j:=0;
    FOR v_food IN SELECT value FROM jsonb_array_elements(coalesce(v_meal->'foods','[]'::jsonb)) LOOP
      IF nullif(btrim(coalesce(v_food->>'food_name','')),'') IS NOT NULL THEN
        INSERT INTO public.meal_foods(workspace_id,meal_id,food_name,quantity,unit,calories,protein,carbs,fat,notes,sort_order,
          kcal_per_100g,protein_per_100g,carbs_per_100g,fat_per_100g,household_measure,measure_amount,food_group)
        VALUES(p_workspace_id,v_meal_id,btrim(v_food->>'food_name'),nullif(v_food->>'quantity','')::numeric,coalesce(v_food->>'unit','g'),
          nullif(v_food->>'calories','')::numeric,nullif(v_food->>'protein','')::numeric,nullif(v_food->>'carbs','')::numeric,
          nullif(v_food->>'fat','')::numeric,v_food->>'notes',v_j,nullif(v_food->>'kcal_per_100g','')::numeric,
          nullif(v_food->>'protein_per_100g','')::numeric,nullif(v_food->>'carbs_per_100g','')::numeric,
          nullif(v_food->>'fat_per_100g','')::numeric,v_food->>'household_measure',nullif(v_food->>'measure_amount','')::numeric,v_food->>'food_group');
        v_j:=v_j+1;
      END IF;
    END LOOP;
    v_i:=v_i+1;
  END LOOP;
  RETURN (SELECT to_jsonb(mp) FROM public.meal_plans mp WHERE id=v_id AND workspace_id=p_workspace_id AND patient_id=p_patient_id);
END;
$function$


CREATE OR REPLACE FUNCTION public.save_workspace_meal_plan(p_workspace_id uuid, p_patient_id bigint, p_plan_id bigint, p_plan jsonb, p_meals jsonb, p_source text DEFAULT 'manual'::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
DECLARE
  v_plan_id bigint;
  v_plan jsonb := coalesce(p_plan, '{}'::jsonb);
  v_meal jsonb;
  v_food jsonb;
  v_meal_id bigint;
  v_patient_name text;
  v_action text;
  v_current_measurement_id bigint;
  v_effective_measurement_id bigint;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authenticated session required';
  END IF;
  IF p_workspace_id IS NULL OR p_patient_id IS NULL OR p_meals IS NULL OR jsonb_typeof(p_meals) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'workspace, patient and meals array are required';
  END IF;
  IF p_source NOT IN ('manual', 'autosave') THEN
    RAISE EXCEPTION 'invalid meal-plan save source';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.workspace_members member
    WHERE member.workspace_id = p_workspace_id
      AND member.user_id = auth.uid()
      AND member.role IN ('owner', 'nutritionist')
      AND member.status = 'active'
      AND (SELECT count(*) FROM public.workspace_members active_member
           WHERE active_member.user_id = auth.uid() AND active_member.status = 'active') = 1
  ) THEN
    RAISE EXCEPTION 'active workspace membership required';
  END IF;

  SELECT patient.name INTO v_patient_name
  FROM public.patients patient
  WHERE patient.id = p_patient_id AND patient.workspace_id = p_workspace_id
  FOR SHARE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'patient does not belong to workspace';
  END IF;

  IF p_plan_id IS NULL THEN
    v_effective_measurement_id := nullif(v_plan->>'measurement_id', '')::bigint;
  ELSE
    SELECT plan.id, plan.measurement_id
      INTO v_plan_id, v_current_measurement_id
    FROM public.meal_plans AS plan
    WHERE plan.id = p_plan_id
      AND plan.workspace_id = p_workspace_id
      AND plan.patient_id = p_patient_id
    FOR UPDATE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'meal plan does not belong to workspace and patient';
    END IF;
    v_effective_measurement_id := CASE
      WHEN v_plan ? 'measurement_id' THEN nullif(v_plan->>'measurement_id', '')::bigint
      ELSE v_current_measurement_id
    END;
  END IF;

  IF v_effective_measurement_id IS NOT NULL THEN
    PERFORM measurement.id
    FROM public.measurements AS measurement
    WHERE measurement.id = v_effective_measurement_id
      AND measurement.workspace_id = p_workspace_id
      AND measurement.patient_id = p_patient_id
    FOR SHARE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'measurement does not belong to patient/workspace';
    END IF;
  END IF;

  IF p_plan_id IS NULL THEN
    INSERT INTO public.meal_plans (
      workspace_id, patient_id, title, start_date, end_date, daily_calories,
      notes, strategy_type, target_calories, target_protein_g, target_carbs_g,
      target_fat_g, measurement_id, get_kcal
    ) VALUES (
      p_workspace_id, p_patient_id,
      coalesce(nullif(v_plan->>'title', ''), 'Plano Alimentar'),
      nullif(v_plan->>'start_date', '')::date,
      nullif(v_plan->>'end_date', '')::date,
      nullif(v_plan->>'daily_calories', '')::numeric,
      nullif(v_plan->>'notes', ''),
      nullif(v_plan->>'strategy_type', ''),
      nullif(v_plan->>'target_calories', '')::numeric,
      nullif(v_plan->>'target_protein_g', '')::numeric,
      nullif(v_plan->>'target_carbs_g', '')::numeric,
      nullif(v_plan->>'target_fat_g', '')::numeric,
      v_effective_measurement_id,
      nullif(v_plan->>'get_kcal', '')::numeric
    ) RETURNING id INTO v_plan_id;
    v_action := 'create';
  ELSE
    UPDATE public.meal_plans
    SET title = CASE WHEN v_plan ? 'title' THEN coalesce(nullif(v_plan->>'title', ''), title) ELSE title END,
        start_date = CASE WHEN v_plan ? 'start_date' THEN nullif(v_plan->>'start_date', '')::date ELSE start_date END,
        end_date = CASE WHEN v_plan ? 'end_date' THEN nullif(v_plan->>'end_date', '')::date ELSE end_date END,
        daily_calories = CASE WHEN v_plan ? 'daily_calories' THEN nullif(v_plan->>'daily_calories', '')::numeric ELSE daily_calories END,
        notes = CASE WHEN v_plan ? 'notes' THEN nullif(v_plan->>'notes', '') ELSE notes END,
        strategy_type = CASE WHEN v_plan ? 'strategy_type' THEN nullif(v_plan->>'strategy_type', '') ELSE strategy_type END,
        target_calories = CASE WHEN v_plan ? 'target_calories' THEN nullif(v_plan->>'target_calories', '')::numeric ELSE target_calories END,
        target_protein_g = CASE WHEN v_plan ? 'target_protein_g' THEN nullif(v_plan->>'target_protein_g', '')::numeric ELSE target_protein_g END,
        target_carbs_g = CASE WHEN v_plan ? 'target_carbs_g' THEN nullif(v_plan->>'target_carbs_g', '')::numeric ELSE target_carbs_g END,
        target_fat_g = CASE WHEN v_plan ? 'target_fat_g' THEN nullif(v_plan->>'target_fat_g', '')::numeric ELSE target_fat_g END,
        measurement_id = v_effective_measurement_id,
        get_kcal = CASE WHEN v_plan ? 'get_kcal' THEN nullif(v_plan->>'get_kcal', '')::numeric ELSE get_kcal END
    WHERE id = v_plan_id;
    v_action := 'update';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.meals meal
    WHERE meal.plan_id = v_plan_id AND meal.workspace_id IS DISTINCT FROM p_workspace_id
  ) THEN
    RAISE EXCEPTION 'meal plan has a child with a different workspace';
  END IF;

  DELETE FROM public.meal_foods food
  WHERE food.workspace_id = p_workspace_id
    AND EXISTS (SELECT 1 FROM public.meals meal WHERE meal.id = food.meal_id AND meal.plan_id = v_plan_id AND meal.workspace_id = p_workspace_id);
  DELETE FROM public.meals meal
  WHERE meal.workspace_id = p_workspace_id AND meal.plan_id = v_plan_id;

  FOR v_meal IN SELECT value FROM jsonb_array_elements(p_meals) LOOP
    IF jsonb_typeof(coalesce(v_meal->'substitution_items', '[]'::jsonb)) <> 'array'
       OR jsonb_typeof(coalesce(v_meal->'alternative_meals', '[]'::jsonb)) <> 'array' THEN
      RAISE EXCEPTION 'meal substitution fields must remain JSON arrays';
    END IF;
    INSERT INTO public.meals (
      workspace_id, plan_id, meal_name, time_suggestion, notes, sort_order,
      substitution_items, alternative_meals
    ) VALUES (
      p_workspace_id, v_plan_id,
      coalesce(nullif(v_meal->>'meal_name', ''), 'Refeição'),
      nullif(v_meal->>'time_suggestion', ''),
      nullif(v_meal->>'notes', ''),
      coalesce(nullif(v_meal->>'sort_order', '')::smallint, 0),
      coalesce(v_meal->'substitution_items', '[]'::jsonb),
      coalesce(v_meal->'alternative_meals', '[]'::jsonb)
    ) RETURNING id INTO v_meal_id;

    FOR v_food IN SELECT value FROM jsonb_array_elements(coalesce(v_meal->'foods', '[]'::jsonb)) LOOP
      IF nullif(btrim(v_food->>'food_name'), '') IS NULL THEN
        CONTINUE;
      END IF;
      INSERT INTO public.meal_foods (
        workspace_id, meal_id, food_name, quantity, unit, calories, protein,
        carbs, fat, notes, sort_order, kcal_per_100g, protein_per_100g,
        carbs_per_100g, fat_per_100g, household_measure, measure_amount, food_group
      ) VALUES (
        p_workspace_id, v_meal_id, btrim(v_food->>'food_name'),
        nullif(v_food->>'quantity', '')::numeric,
        coalesce(nullif(v_food->>'unit', ''), 'g'),
        nullif(v_food->>'calories', '')::numeric,
        nullif(v_food->>'protein', '')::numeric,
        nullif(v_food->>'carbs', '')::numeric,
        nullif(v_food->>'fat', '')::numeric,
        nullif(v_food->>'notes', ''),
        coalesce(nullif(v_food->>'sort_order', '')::smallint, 0),
        nullif(v_food->>'kcal_per_100g', '')::numeric,
        nullif(v_food->>'protein_per_100g', '')::numeric,
        nullif(v_food->>'carbs_per_100g', '')::numeric,
        nullif(v_food->>'fat_per_100g', '')::numeric,
        nullif(v_food->>'household_measure', ''),
        nullif(v_food->>'measure_amount', '')::numeric,
        nullif(v_food->>'food_group', '')
      );
    END LOOP;
  END LOOP;

  INSERT INTO public.patient_audit_logs (
    workspace_id, patient_id, patient_name, section_key, section_label, action, entity_type,
    entity_id, summary, actor_email, changed_fields, metadata
  ) VALUES (
    p_workspace_id, p_patient_id, v_patient_name, 'plano_alimentar', 'Plano alimentar',
    v_action, 'meal_plan', v_plan_id,
    CASE WHEN v_action = 'create' THEN 'Plano alimentar criado.' ELSE 'Plano alimentar atualizado.' END,
    auth.jwt() ->> 'email', ARRAY['plan', 'meals'],
    jsonb_build_object('source', p_source, 'meals_count', jsonb_array_length(p_meals))
  );

  RETURN v_plan_id;
END
$function$


CREATE OR REPLACE FUNCTION public.save_workspace_prescription(p_workspace_id uuid, p_patient_id bigint, p_prescription_id bigint, p_blocks jsonb, p_notes text DEFAULT NULL::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_prescription_id bigint; v_patient_name text; v_block jsonb; v_item jsonb; v_block_id bigint; v_block_idx int := 0; v_item_idx int; v_blocks_count int := 0; v_items_count int := 0; v_substrate_id bigint;
BEGIN
  IF p_workspace_id IS NULL OR p_patient_id IS NULL OR p_blocks IS NULL OR jsonb_typeof(p_blocks) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'workspace, patient and blocks array are required'; END IF;
  IF jsonb_array_length(p_blocks) > 50 THEN RAISE EXCEPTION 'too many prescription blocks'; END IF;
  IF NOT public.can_manage_workspace_clinical(p_workspace_id) THEN RAISE EXCEPTION 'active workspace membership required' USING ERRCODE = '42501'; END IF;
  SELECT patient.name INTO v_patient_name FROM public.patients patient WHERE patient.id = p_patient_id AND patient.workspace_id = p_workspace_id FOR SHARE;
  IF NOT FOUND THEN RAISE EXCEPTION 'patient does not belong to workspace'; END IF;
  IF p_prescription_id IS NULL THEN
    INSERT INTO public.prescriptions(patient_id, workspace_id, notes) VALUES (p_patient_id, p_workspace_id, nullif(btrim(coalesce(p_notes, '')), '')) RETURNING id INTO v_prescription_id;
  ELSE
    SELECT p.id INTO v_prescription_id FROM public.prescriptions p WHERE p.id = p_prescription_id AND p.workspace_id = p_workspace_id AND p.patient_id = p_patient_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'prescription does not belong to workspace patient'; END IF;
    DELETE FROM public.prescription_blocks WHERE prescription_id = v_prescription_id;
  END IF;
  FOR v_block IN SELECT value FROM jsonb_array_elements(p_blocks) LOOP
    IF jsonb_typeof(v_block->'items') IS DISTINCT FROM 'array' OR jsonb_array_length(v_block->'items') = 0 THEN CONTINUE; END IF;
    IF jsonb_array_length(v_block->'items') > 100 THEN RAISE EXCEPTION 'too many items in prescription block'; END IF;
    INSERT INTO public.prescription_blocks(prescription_id, workspace_id, label, pharmaceutical_form, posology, sort_order) VALUES (v_prescription_id, p_workspace_id, coalesce(nullif(btrim(v_block->>'label'), ''), 'Formula ' || (v_block_idx + 1)::text), coalesce(nullif(btrim(v_block->>'pharmaceutical_form'), ''), 'Capsulas'), nullif(btrim(coalesce(v_block->>'posology', '')), ''), v_block_idx) RETURNING id INTO v_block_id;
    v_block_idx := v_block_idx + 1; v_blocks_count := v_blocks_count + 1; v_item_idx := 0;
    FOR v_item IN SELECT value FROM jsonb_array_elements(v_block->'items') LOOP
      IF nullif(btrim(v_item->>'name'), '') IS NULL THEN CONTINUE; END IF;
      v_substrate_id := NULL;
      IF nullif(v_item->>'substrate_id', '') IS NOT NULL THEN SELECT s.id INTO v_substrate_id FROM public.substrates s WHERE s.id = (v_item->>'substrate_id')::bigint; END IF;
      INSERT INTO public.prescription_block_items(block_id, workspace_id, substrate_id, name, dose, unit, sort_order) VALUES (v_block_id, p_workspace_id, v_substrate_id, btrim(v_item->>'name'), coalesce(nullif(v_item->>'dose', '')::numeric, 0), coalesce(nullif(btrim(v_item->>'unit'), ''), 'mg'), v_item_idx);
      v_item_idx := v_item_idx + 1; v_items_count := v_items_count + 1;
    END LOOP;
  END LOOP;
  IF v_items_count = 0 THEN RAISE EXCEPTION 'prescription requires at least one item'; END IF;
  INSERT INTO public.patient_audit_logs(workspace_id, patient_id, patient_name, section_key, section_label, action, entity_type, entity_id, summary, actor_email, changed_fields, metadata) VALUES (p_workspace_id, p_patient_id, v_patient_name, 'prescricao', 'Prescricao', CASE WHEN p_prescription_id IS NULL THEN 'create' ELSE 'update' END, 'prescription', v_prescription_id, CASE WHEN p_prescription_id IS NULL THEN 'Prescricao criada' ELSE 'Prescricao atualizada' END || ' com ' || v_blocks_count::text || ' bloco(s).', auth.jwt() ->> 'email', ARRAY['blocks'], jsonb_build_object('blocks_count', v_blocks_count, 'items_count', v_items_count));
  RETURN v_prescription_id;
END
$function$


CREATE OR REPLACE FUNCTION public.set_consultation_payment_provider_result(p_intent_id uuid, p_provider_payment_id text, p_provider_status text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_intent public.consultation_payment_intents%ROWTYPE;
  v_next_status text;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  ) IS DISTINCT FROM 'service_role'
    OR p_intent_id IS NULL
    OR p_provider_status IS NULL
    OR p_provider_status NOT IN ('pending', 'in_process', 'rejected', 'cancelled', 'approved') THEN
    RETURN false;
  END IF;

  IF (p_provider_payment_id IS NULL
      AND p_provider_status NOT IN ('rejected', 'cancelled'))
    OR (p_provider_payment_id IS NOT NULL
      AND pg_catalog.char_length(pg_catalog.btrim(p_provider_payment_id)) NOT BETWEEN 1 AND 120) THEN
    RETURN false;
  END IF;

  SELECT intent.* INTO v_intent
  FROM public.consultation_payment_intents AS intent
  WHERE intent.id = p_intent_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RETURN false;
  END IF;

  IF v_intent.provider_status IN ('rejected', 'cancelled') THEN
    RETURN v_intent.provider_payment_id IS NOT DISTINCT FROM nullif(pg_catalog.btrim(p_provider_payment_id), '')
      AND (p_provider_status = v_intent.provider_status
        OR (v_intent.provider_payment_id IS NOT NULL AND p_provider_status <> 'approved'));
  END IF;

  IF v_intent.provider_status = 'approved' AND p_provider_status <> 'approved' THEN
    RETURN v_intent.provider_payment_id IS NOT DISTINCT FROM nullif(pg_catalog.btrim(p_provider_payment_id), '');
  END IF;

  IF v_intent.provider_payment_id IS NOT NULL
    AND v_intent.provider_payment_id IS DISTINCT FROM nullif(pg_catalog.btrim(p_provider_payment_id), '') THEN
    RETURN false;
  END IF;

  IF v_intent.status = 'approved' THEN
    RETURN v_intent.provider_payment_id = pg_catalog.btrim(p_provider_payment_id)
      AND v_intent.provider_status = p_provider_status
      AND p_provider_status = 'approved';
  END IF;

  v_next_status := CASE p_provider_status
    WHEN 'rejected' THEN 'rejected'
    WHEN 'cancelled' THEN 'cancelled'
    ELSE 'pending'
  END;

  UPDATE public.consultation_payment_intents AS intent
  SET provider_payment_id = nullif(pg_catalog.btrim(p_provider_payment_id), ''),
      provider_status = p_provider_status,
      status = v_next_status,
      updated_at = pg_catalog.now()
  WHERE intent.id = p_intent_id;

  IF p_provider_status IN ('rejected', 'cancelled') THEN
    UPDATE public.public_booking_checkout_capabilities AS capability
    SET payment_intent_id = NULL, updated_at = pg_catalog.now()
    WHERE capability.payment_intent_id = p_intent_id;
  END IF;
  RETURN true;
EXCEPTION
  WHEN unique_violation THEN
    RETURN false;
END;
$function$


CREATE OR REPLACE FUNCTION public.set_workspace_signature(p_workspace_id uuid, p_path text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_clean text;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_id = p_workspace_id
      AND user_id = auth.uid()
      AND role = 'owner'
      AND status = 'active'
  ) THEN
    RAISE EXCEPTION 'Acesso negado.';
  END IF;

  v_clean := NULLIF(btrim(coalesce(p_path, '')), '');

  IF v_clean IS NOT NULL AND v_clean !~* (
    '^signatures/' || p_workspace_id::text
    || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpe?g|webp)$'
  ) THEN
    RAISE EXCEPTION 'Caminho de assinatura invalido para este workspace.';
  END IF;

  UPDATE workspaces SET signature_path = v_clean WHERE id = p_workspace_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.submit_public_booking_checkout_group(p_bookings jsonb, p_city text, p_entitlement_payment_id text, p_entitlement_token text, p_capability_hash text, p_expires_at timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_group_id text;
  v_paid_group boolean;
  v_saved boolean;
  v_issued boolean;
  v_existing_hash text;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', ''),
    ''
  ) IS DISTINCT FROM 'service_role'
    OR pg_catalog.jsonb_typeof(p_bookings) IS DISTINCT FROM 'array'
    OR pg_catalog.jsonb_array_length(p_bookings) NOT BETWEEN 1 AND 20 THEN
    RETURN false;
  END IF;

  v_group_id := pg_catalog.btrim(p_bookings -> 0 ->> 'booking_group_id');
  IF v_group_id IS NULL OR pg_catalog.char_length(v_group_id) NOT BETWEEN 8 AND 100 THEN
    RETURN false;
  END IF;

  -- Serialize the scope preflight with the legacy booking writer itself.
  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_group_id, 0)
  );

  -- All public/legacy writers must honor this group advisory lock.
  IF EXISTS (
    SELECT 1 FROM public.bookings AS booking
    WHERE booking.booking_group_id = v_group_id
      AND booking.workspace_id IS NOT NULL
  ) THEN
    RETURN false;
  END IF;

  SELECT pg_catalog.bool_and(
    item.value ->> 'status' = 'pending'
    AND item.value ->> 'payment_status' = 'pending'
    AND item.value ->> 'payment_method' IN ('pix', 'card')
  )
  INTO v_paid_group
  FROM pg_catalog.jsonb_array_elements(p_bookings) AS item(value);
  v_paid_group := coalesce(v_paid_group, false);

  IF v_paid_group THEN
    IF p_capability_hash IS NULL
      OR p_capability_hash !~ '^[a-f0-9]{64}$'
      OR p_expires_at IS NULL THEN
      RETURN false;
    END IF;

    -- Keep the checkout lock before any row-level work to match payment-intent
    -- and confirmation routines. The legacy booking lock above remains first.
    PERFORM pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('consultation-checkout:' || v_group_id, 0)
    );

    SELECT capability.capability_hash INTO v_existing_hash
    FROM public.public_booking_checkout_capabilities AS capability
    WHERE capability.booking_group_id = v_group_id
      AND capability.workspace_id IS NULL;

    IF FOUND AND v_existing_hash IS DISTINCT FROM p_capability_hash THEN
      RAISE EXCEPTION 'checkout capability conflict'
        USING ERRCODE = 'P0001';
    END IF;
  ELSIF p_capability_hash IS NOT NULL OR p_expires_at IS NOT NULL THEN
    RETURN false;
  END IF;

  v_saved := public.submit_public_booking_group(
    p_bookings,
    p_city,
    p_entitlement_payment_id,
    p_entitlement_token
  );
  IF v_saved IS DISTINCT FROM true THEN
    RETURN false;
  END IF;

  IF v_paid_group THEN
    v_issued := public.issue_public_booking_checkout_capability(
      v_group_id,
      p_capability_hash,
      p_expires_at
    );
    IF v_issued IS DISTINCT FROM true THEN
      -- An uncaught exception rolls back both the booking RPC and capability.
      RAISE EXCEPTION 'checkout capability issuance failed'
        USING ERRCODE = 'P0001';
    END IF;
  END IF;

  RETURN true;
END;
$function$


CREATE OR REPLACE FUNCTION public.submit_public_booking_group(p_bookings jsonb, p_city text, p_entitlement_payment_id text DEFAULT NULL::text, p_entitlement_token text DEFAULT NULL::text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_group_id text;
  v_input_count integer;
  v_group_count integer;
  v_total_sessions_count integer;
  v_distinct_session_count integer;
  v_existing_count integer;
  v_matching_count integer;
  v_is_free_booking boolean;
  v_contains_free_booking boolean;
  v_entitlement public.public_booking_entitlements%ROWTYPE;
  v_booking record;
BEGIN
  IF coalesce(
    nullif(pg_catalog.current_setting('request.jwt.claim.role', true), ''),
    nullif(pg_catalog.current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  ) IS DISTINCT FROM 'service_role'
    OR jsonb_typeof(p_bookings) IS DISTINCT FROM 'array'
    OR jsonb_array_length(p_bookings) NOT BETWEEN 1 AND 20
    OR char_length(coalesce(p_city, '')) > 120 THEN
    RETURN false;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM jsonb_array_elements(p_bookings) AS item(value)
    WHERE jsonb_typeof(item.value) IS DISTINCT FROM 'object'
  ) THEN
    RETURN false;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM jsonb_array_elements(p_bookings) AS item(value)
    WHERE coalesce(item.value ->> 'appointment_time', '')
      !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
  ) THEN
    RETURN false;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM jsonb_array_elements(p_bookings) AS item(value)
    CROSS JOIN LATERAL jsonb_object_keys(item.value) AS key(name)
    WHERE key.name <> ALL (ARRAY[
      'booking_group_id', 'session_number', 'total_sessions', 'client_name',
      'client_email', 'client_phone', 'client_cpf', 'plan_name', 'plan_index',
      'appointment_date', 'appointment_time', 'type', 'status', 'payment_status',
      'payment_method', 'notes'
    ])
  ) THEN
    RETURN false;
  END IF;

  SELECT
    count(*)::integer,
    count(DISTINCT request.booking_group_id)::integer,
    count(DISTINCT request.total_sessions)::integer,
    count(DISTINCT request.session_number)::integer,
    min(request.booking_group_id)
  INTO
    v_input_count,
    v_group_count,
    v_total_sessions_count,
    v_distinct_session_count,
    v_group_id
  FROM jsonb_to_recordset(p_bookings) AS request(
    booking_group_id text,
    session_number integer,
    total_sessions integer,
    client_name text,
    client_email text,
    client_phone text,
    client_cpf text,
    plan_name text,
    plan_index integer,
    appointment_date date,
    appointment_time text,
    type text,
    status text,
    payment_status text,
    payment_method text,
    notes text
  );

  IF v_input_count IS DISTINCT FROM jsonb_array_length(p_bookings)
    OR v_group_count <> 1
    OR v_total_sessions_count <> 1
    OR v_distinct_session_count <> v_input_count THEN
    RETURN false;
  END IF;

  SELECT bool_and(request.status = 'confirmed'
    AND request.payment_status = 'free'
    AND request.payment_method = 'free'),
    bool_or(request.payment_status = 'free' OR request.payment_method = 'free'
      OR request.status = 'confirmed')
  INTO v_is_free_booking, v_contains_free_booking
  FROM jsonb_to_recordset(p_bookings) AS request(
    status text, payment_status text, payment_method text
  );
  v_is_free_booking := coalesce(v_is_free_booking, false);
  v_contains_free_booking := coalesce(v_contains_free_booking, false);

  IF v_contains_free_booking AND NOT v_is_free_booking THEN
    RETURN false;
  END IF;

  IF v_is_free_booking THEN
    IF p_entitlement_payment_id IS NULL
      OR p_entitlement_token IS NULL
      OR p_entitlement_token !~ '^[A-Fa-f0-9]{32}$'
      OR v_input_count <> 1 THEN
      RETURN false;
    END IF;

    SELECT * INTO v_entitlement
    FROM public.public_booking_entitlements AS entitlement
    WHERE entitlement.payment_id = p_entitlement_payment_id
      AND entitlement.token_hash = pg_catalog.encode(
        extensions.digest(pg_catalog.lower(p_entitlement_token), 'sha256'), 'hex'
      )
      AND EXISTS (
        SELECT 1 FROM public.payment_logs AS payment
        WHERE payment.payment_id = entitlement.payment_id
          AND payment.status = 'approved'
          AND payment.product_index IS NOT NULL
      )
    FOR UPDATE;

    IF NOT FOUND
      OR (v_entitlement.consumed_at IS NOT NULL
        AND v_entitlement.booking_group_id IS DISTINCT FROM v_group_id) THEN
      RETURN false;
    END IF;
  ELSIF p_entitlement_payment_id IS NOT NULL OR p_entitlement_token IS NOT NULL THEN
    RETURN false;
  END IF;

  FOR v_booking IN
    SELECT *
    FROM jsonb_to_recordset(p_bookings) AS request(
      booking_group_id text,
      session_number integer,
      total_sessions integer,
      client_name text,
      client_email text,
      client_phone text,
      client_cpf text,
      plan_name text,
      plan_index integer,
      appointment_date date,
      appointment_time text,
      type text,
      status text,
      payment_status text,
      payment_method text,
      notes text
    )
  LOOP
    IF v_booking.booking_group_id IS DISTINCT FROM v_group_id
      OR char_length(btrim(v_booking.booking_group_id)) NOT BETWEEN 8 AND 100
      OR v_booking.session_number IS NULL
      OR v_booking.total_sessions IS NULL
      OR v_booking.session_number NOT BETWEEN 1 AND v_booking.total_sessions
      OR v_booking.total_sessions < 1
      OR v_booking.client_name IS NULL
      OR char_length(btrim(v_booking.client_name)) NOT BETWEEN 1 AND 200
      OR v_booking.client_email IS NULL
      OR char_length(v_booking.client_email) > 254
      OR position('@' IN v_booking.client_email) < 2
      OR v_booking.client_phone IS NULL
      OR char_length(v_booking.client_phone) > 40
      OR (v_booking.client_cpf IS NOT NULL AND v_booking.client_cpf !~ '^[0-9]{11}$')
      OR v_booking.plan_name IS NULL
      OR char_length(btrim(v_booking.plan_name)) NOT BETWEEN 1 AND 200
      OR v_booking.plan_index IS NULL
      OR v_booking.plan_index < 0
      OR v_booking.appointment_date IS NULL
      OR v_booking.appointment_date < current_date
      OR v_booking.appointment_time IS NULL
      OR v_booking.appointment_time !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
      OR v_booking.type IS NULL
      OR v_booking.type NOT IN ('online', 'presencial')
      OR (v_booking.type = 'presencial' AND char_length(btrim(coalesce(p_city, ''))) = 0)
      OR char_length(coalesce(v_booking.notes, '')) > 20000
      OR v_booking.status IS NULL
      OR v_booking.payment_status IS NULL
      OR v_booking.payment_method IS NULL
      OR (v_is_free_booking AND (
        v_booking.session_number <> 1
        OR v_booking.total_sessions <> 1
        OR v_booking.plan_index <> 0
        OR v_booking.plan_name <> 'Consulta gratuita (20 min)'
        OR v_booking.type <> 'online'
      ))
      OR NOT (
        (
          v_booking.status = 'pending'
          AND v_booking.payment_status = 'pending'
          AND v_booking.payment_method IN ('pix', 'card')
        )
        OR (
          v_booking.status = 'confirmed'
          AND v_booking.payment_status = 'free'
          AND v_booking.payment_method = 'free'
        )
      ) THEN
      RETURN false;
    END IF;
  END LOOP;

  IF v_is_free_booking AND EXISTS (
    SELECT 1
    FROM jsonb_to_recordset(p_bookings) AS request(client_email text, client_cpf text)
    WHERE pg_catalog.lower(pg_catalog.btrim(request.client_email)) <> v_entitlement.customer_email
      OR request.client_cpf IS NULL
      OR pg_catalog.encode(extensions.digest(request.client_cpf, 'sha256'), 'hex')
        <> v_entitlement.customer_cpf_hash
  ) THEN
    RETURN false;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM jsonb_to_recordset(p_bookings) AS request(
      booking_group_id text,
      session_number integer
    )
    GROUP BY request.session_number
    HAVING count(*) > 1
  ) THEN
    RETURN false;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM jsonb_to_recordset(p_bookings) AS first_request(
      appointment_date date,
      appointment_time text,
      type text,
      session_number integer
    )
    JOIN jsonb_to_recordset(p_bookings) AS second_request(
      appointment_date date,
      appointment_time text,
      type text,
      session_number integer
    )
      ON second_request.appointment_date = first_request.appointment_date
      AND second_request.appointment_time = first_request.appointment_time
      AND second_request.type = first_request.type
      AND second_request.session_number > first_request.session_number
  ) THEN
    RETURN false;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_group_id, 0)
  );

  FOR v_booking IN
    SELECT request.appointment_date, request.appointment_time, request.type
    FROM jsonb_to_recordset(p_bookings) AS request(
      appointment_date date,
      appointment_time text,
      type text
    )
    ORDER BY request.appointment_date, request.appointment_time, request.type
  LOOP
    PERFORM pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended(
        v_booking.appointment_date::text || '|' ||
        v_booking.appointment_time::text || '|' || v_booking.type,
        0
      )
    );
  END LOOP;

  SELECT count(existing.booking_group_id)::integer
  INTO v_existing_count
  FROM public.bookings AS existing
  WHERE existing.booking_group_id = v_group_id;

  WITH requested AS (
    SELECT *
    FROM jsonb_to_recordset(p_bookings) AS request(
      booking_group_id text,
      session_number integer,
      total_sessions integer,
      client_name text,
      client_email text,
      client_phone text,
      client_cpf text,
      plan_name text,
      plan_index integer,
      appointment_date date,
      appointment_time text,
      type text,
      status text,
      payment_status text,
      payment_method text,
      notes text
    )
  )
  SELECT count(existing.booking_group_id)::integer
  INTO v_matching_count
  FROM requested
  JOIN public.bookings AS existing
    ON existing.booking_group_id = requested.booking_group_id
    AND existing.session_number = requested.session_number
  WHERE existing.total_sessions IS NOT DISTINCT FROM requested.total_sessions
    AND existing.client_name IS NOT DISTINCT FROM requested.client_name
    AND existing.client_email IS NOT DISTINCT FROM requested.client_email
    AND existing.client_phone IS NOT DISTINCT FROM requested.client_phone
    AND existing.client_cpf IS NOT DISTINCT FROM requested.client_cpf
    AND existing.plan_name IS NOT DISTINCT FROM requested.plan_name
    AND existing.plan_index IS NOT DISTINCT FROM requested.plan_index
    AND existing.appointment_date IS NOT DISTINCT FROM requested.appointment_date
    AND CASE
      WHEN existing.appointment_time::text ~ '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$'
        THEN existing.appointment_time::text::time = requested.appointment_time::time
      ELSE false
    END
    AND existing.type IS NOT DISTINCT FROM requested.type
    AND existing.status IS NOT DISTINCT FROM requested.status
    AND existing.payment_status IS NOT DISTINCT FROM requested.payment_status
    AND existing.payment_method IS NOT DISTINCT FROM requested.payment_method
    AND existing.notes IS NOT DISTINCT FROM requested.notes
    AND existing.patient_id IS NULL
    AND existing.completed_at IS NULL;

  IF v_existing_count <> v_matching_count THEN
    RETURN false;
  END IF;

  IF EXISTS (
    WITH requested AS (
      SELECT *
      FROM jsonb_to_recordset(p_bookings) AS request(
        booking_group_id text,
        session_number integer,
        appointment_date date,
    appointment_time text,
        type text
      )
    )
    SELECT 1
    FROM requested
    WHERE NOT EXISTS (
      SELECT 1
      FROM public.bookings AS existing
      WHERE existing.booking_group_id = requested.booking_group_id
        AND existing.session_number = requested.session_number
    )
      AND (
        NOT EXISTS (
          SELECT 1
          FROM public.availability_slots AS slot
          WHERE slot.date = requested.appointment_date
            AND CASE
              WHEN slot.start_time::text ~ '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$'
                THEN slot.start_time::text::time = requested.appointment_time::time
              ELSE false
            END
            AND slot.type = requested.type
            AND slot.active IS TRUE
            AND (requested.type = 'online' OR slot.city = p_city)
        )
        OR NOT public._public_booking_slot_is_available(
          requested.appointment_date,
          requested.appointment_time,
          requested.type,
          requested.booking_group_id,
          requested.session_number,
          NULL
        )
      )
  ) THEN
    RETURN false;
  END IF;

  BEGIN
    FOR v_booking IN
      SELECT request.*
      FROM jsonb_to_recordset(p_bookings) AS request(
        booking_group_id text,
        session_number integer,
        total_sessions integer,
        client_name text,
        client_email text,
        client_phone text,
        client_cpf text,
        plan_name text,
        plan_index integer,
        appointment_date date,
        appointment_time text,
        type text,
        status text,
        payment_status text,
        payment_method text,
        notes text
      )
      WHERE NOT EXISTS (
        SELECT 1
        FROM public.bookings AS existing
        WHERE existing.booking_group_id = request.booking_group_id
          AND existing.session_number = request.session_number
      )
    LOOP
      INSERT INTO public.bookings (
        booking_group_id, session_number, total_sessions, client_name,
        client_email, client_phone, client_cpf, plan_name, plan_index,
        appointment_date, appointment_time, type, status, payment_status,
        payment_method, notes
      ) VALUES (
        v_booking.booking_group_id, v_booking.session_number, v_booking.total_sessions,
        v_booking.client_name, v_booking.client_email, v_booking.client_phone,
        v_booking.client_cpf, v_booking.plan_name, v_booking.plan_index,
        v_booking.appointment_date, v_booking.appointment_time, v_booking.type,
        v_booking.status, v_booking.payment_status, v_booking.payment_method,
        v_booking.notes
      );
    END LOOP;
  EXCEPTION WHEN unique_violation THEN
    RETURN false;
  END;

  IF v_is_free_booking AND v_entitlement.consumed_at IS NULL THEN
    UPDATE public.public_booking_entitlements
    SET consumed_at = pg_catalog.now(), booking_group_id = v_group_id
    WHERE payment_id = p_entitlement_payment_id;
  END IF;

  RETURN true;
EXCEPTION
  WHEN data_exception THEN
    RETURN false;
END;
$function$


CREATE OR REPLACE FUNCTION public.system_health_snapshot()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'storage'
AS $function$
declare
  result jsonb;
begin
  select jsonb_build_object(
    'database', jsonb_build_object(
      'size_bytes', pg_database_size(current_database())
    ),
    'storage', (
      select jsonb_build_object(
        'objects', count(*),
        'size_bytes', coalesce(sum(
          case
            when metadata ? 'size' and (metadata->>'size') ~ '^[0-9]+$'
              then (metadata->>'size')::bigint
            else 0
          end
        ), 0)
      )
      from storage.objects
    ),
    'tables', (
      select coalesce(jsonb_agg(
        jsonb_build_object(
          'table', relname,
          'rows_estimate', greatest(n_live_tup, 0),
          'total_bytes', pg_total_relation_size(relid),
          'table_bytes', pg_relation_size(relid),
          'index_bytes', pg_indexes_size(relid)
        )
        order by pg_total_relation_size(relid) desc
      ), '[]'::jsonb)
      from pg_stat_user_tables
    )
  )
  into result;

  return result;
end;
$function$


CREATE OR REPLACE FUNCTION public.unpublish_workspace_training_from_portal(p_plan_id integer)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_plan public.workspace_training_plans%ROWTYPE;
BEGIN
  SELECT * INTO v_plan FROM public.workspace_training_plans WHERE id = p_plan_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Plano de treino não encontrado.';
  END IF;

  IF NOT public.can_manage_workspace_clinical(v_plan.workspace_id) THEN
    RAISE EXCEPTION 'Acesso negado.';
  END IF;

  IF v_plan.published_workout_plan_id IS NOT NULL THEN
    UPDATE public.workout_plan_versions
      SET status = 'archived'
      WHERE workout_plan_id = v_plan.published_workout_plan_id AND status = 'published';
  END IF;

  UPDATE public.workspace_training_plans SET published_at = NULL WHERE id = p_plan_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.update_workspace_name(p_workspace_id uuid, p_name text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role text;
BEGIN
  SELECT role INTO v_role
  FROM workspace_members
  WHERE workspace_id = p_workspace_id
    AND user_id = auth.uid()
    AND status = 'active';

  IF v_role IS DISTINCT FROM 'owner' THEN
    RAISE EXCEPTION 'permission_denied: apenas o owner pode alterar o nome do workspace';
  END IF;

  IF char_length(trim(coalesce(p_name, ''))) NOT BETWEEN 1 AND 120 THEN
    RAISE EXCEPTION 'invalid_name: nome deve ter entre 1 e 120 caracteres';
  END IF;

  UPDATE workspaces SET name = trim(p_name) WHERE id = p_workspace_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.update_workspace_portal(p_workspace_id uuid, p_portal_accent text, p_portal_welcome text, p_portal_tabs jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_id = p_workspace_id
      AND user_id = auth.uid()
      AND role = 'owner'
      AND status = 'active'
  ) THEN RAISE EXCEPTION 'Acesso negado.'; END IF;
  UPDATE workspaces SET
    portal_accent      = NULLIF(btrim(coalesce(p_portal_accent, '')), ''),
    portal_welcome_msg = NULLIF(btrim(coalesce(p_portal_welcome, '')), ''),
    portal_tabs        = coalesce(p_portal_tabs, '["plano","treinos","consultas","documentos"]'::jsonb)
  WHERE id = p_workspace_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.update_workspace_profile(p_workspace_id uuid, p_display_name text, p_crn text, p_specialty text, p_bio text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_id = p_workspace_id
      AND user_id = auth.uid()
      AND role = 'owner'
      AND status = 'active'
  ) THEN RAISE EXCEPTION 'Acesso negado.'; END IF;
  UPDATE workspaces SET
    display_name = NULLIF(btrim(coalesce(p_display_name, '')), ''),
    crn          = NULLIF(btrim(coalesce(p_crn, '')), ''),
    specialty    = NULLIF(btrim(coalesce(p_specialty, '')), ''),
    bio          = NULLIF(btrim(coalesce(p_bio, '')), '')
  WHERE id = p_workspace_id;
END;
$function$


CREATE OR REPLACE FUNCTION public.validate_workout_plan_version_lineage()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
DECLARE
  v_parent record;
  v_source_workspace uuid;
BEGIN
  IF TG_OP = 'UPDATE' AND (
    NEW.parent_version_id IS DISTINCT FROM OLD.parent_version_id
    OR NEW.origin_type IS DISTINCT FROM OLD.origin_type
    OR NEW.source_preset_version_id IS DISTINCT FROM OLD.source_preset_version_id
  ) THEN
    RAISE EXCEPTION 'workout version origin and lineage are immutable';
  END IF;

  IF NEW.parent_version_id IS NOT NULL THEN
    SELECT version_row.workout_plan_id, version_row.workspace_id, version_row.version
      INTO v_parent
    FROM public.workout_plan_versions AS version_row
    WHERE version_row.id = NEW.parent_version_id;
    IF NOT FOUND
       OR v_parent.workout_plan_id IS DISTINCT FROM NEW.workout_plan_id
       OR v_parent.workspace_id IS DISTINCT FROM NEW.workspace_id
       OR v_parent.version >= NEW.version THEN
      RAISE EXCEPTION 'workout parent version must be an earlier version of the same plan and workspace';
    END IF;
  END IF;

  IF NEW.origin_type = 'preset' AND NEW.source_preset_version_id IS NULL THEN
    RAISE EXCEPTION 'preset-origin workout versions require a source preset version';
  END IF;
  IF NEW.origin_type = 'version_copy' AND NEW.parent_version_id IS NULL THEN
    RAISE EXCEPTION 'copied workout versions require a parent version';
  END IF;
  IF NEW.source_preset_version_id IS NOT NULL THEN
    SELECT preset_version.workspace_id INTO v_source_workspace
    FROM public.workout_preset_versions AS preset_version
    WHERE preset_version.id = NEW.source_preset_version_id;
    IF NOT FOUND OR v_source_workspace IS DISTINCT FROM NEW.workspace_id THEN
      RAISE EXCEPTION 'workout source preset must belong to the same workspace';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$


CREATE OR REPLACE FUNCTION public.validate_workout_session_log_scope()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_expected_patient bigint; v_expected_workspace uuid;
BEGIN
  SELECT p.patient_id,p.workspace_id INTO v_expected_patient,v_expected_workspace
  FROM public.workout_sessions s
  JOIN public.workout_plan_versions v ON v.id=s.version_id AND v.workspace_id IS NOT DISTINCT FROM s.workspace_id
  JOIN public.workout_plans p ON p.id=v.workout_plan_id AND p.workspace_id IS NOT DISTINCT FROM v.workspace_id
  WHERE s.id=NEW.workout_session_id AND v.id=NEW.version_id;
  IF NOT FOUND OR NEW.patient_id IS DISTINCT FROM v_expected_patient
     OR NEW.workspace_id IS DISTINCT FROM v_expected_workspace THEN
    RAISE EXCEPTION 'workout session log scope does not match its session and version';
  END IF;
  RETURN NEW;
END; $function$


CREATE OR REPLACE FUNCTION public.validate_workspace_invitation_before_signup(p_token text, p_email text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_email text := pg_catalog.lower(pg_catalog.btrim(coalesce(p_email, '')));
BEGIN
  IF p_token IS NULL OR p_token !~ '^[a-fA-F0-9]{64}$' THEN
    RETURN false;
  END IF;

  IF pg_catalog.char_length(v_email) > 320
    OR v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN
    RETURN false;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.workspace_invitations AS invitation
    WHERE invitation.token_hash = pg_catalog.encode(
      extensions.digest(pg_catalog.lower(p_token), 'sha256'), 'hex'
    )
      AND invitation.invited_email = v_email
      AND invitation.status = 'pending'
      AND invitation.expires_at > pg_catalog.now()
  );
END;
$function$


-- ================================================================
-- TRIGGERS (public)
-- ================================================================
CREATE OR REPLACE TRIGGER bookings_guard_slot_before_insert BEFORE INSERT ON bookings FOR EACH ROW EXECUTE FUNCTION enforce_booking_slot_conflict();
CREATE OR REPLACE TRIGGER bookings_guard_slot_before_update BEFORE UPDATE OF appointment_date, appointment_time, type, status, booking_group_id, session_number, workspace_id ON bookings FOR EACH ROW EXECUTE FUNCTION enforce_booking_slot_conflict();
CREATE OR REPLACE TRIGGER enforce_legacy_booking_group_session_key BEFORE INSERT OR UPDATE OF workspace_id, booking_group_id, session_number ON bookings FOR EACH ROW EXECUTE FUNCTION enforce_legacy_booking_group_session_key();
CREATE OR REPLACE TRIGGER guard_active_consultation_payment_booking_mutation BEFORE INSERT OR DELETE OR UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION guard_active_consultation_payment_booking_mutation();
CREATE OR REPLACE TRIGGER prevent_consultation_booking_group_change BEFORE UPDATE OF booking_group_id ON bookings FOR EACH ROW EXECUTE FUNCTION prevent_consultation_booking_group_change();
CREATE OR REPLACE TRIGGER consultation_record_booking_link_guard BEFORE INSERT OR UPDATE ON consultation_records FOR EACH ROW EXECUTE FUNCTION enforce_consultation_record_booking_link();
CREATE OR REPLACE TRIGGER derive_consultation_record_workspace BEFORE INSERT OR UPDATE ON consultation_records FOR EACH ROW EXECUTE FUNCTION derive_consultation_record_workspace();
CREATE OR REPLACE TRIGGER catalog_search_alias_audit_trigger AFTER INSERT OR DELETE OR UPDATE ON diet_templates FOR EACH ROW EXECUTE FUNCTION audit_catalog_search_aliases();
CREATE OR REPLACE TRIGGER catalog_search_alias_audit_trigger AFTER INSERT OR DELETE OR UPDATE ON foods FOR EACH ROW EXECUTE FUNCTION audit_catalog_search_aliases();
CREATE OR REPLACE TRIGGER catalog_search_alias_audit_trigger AFTER INSERT OR DELETE OR UPDATE ON global_exam_protocols FOR EACH ROW EXECUTE FUNCTION audit_catalog_search_aliases();
CREATE OR REPLACE TRIGGER catalog_search_alias_audit_trigger AFTER INSERT OR DELETE OR UPDATE ON global_exams_catalog FOR EACH ROW EXECUTE FUNCTION audit_catalog_search_aliases();
CREATE OR REPLACE TRIGGER catalog_search_alias_audit_trigger AFTER INSERT OR DELETE OR UPDATE ON master_foods FOR EACH ROW EXECUTE FUNCTION audit_catalog_search_aliases();
CREATE OR REPLACE TRIGGER guard_workspace_meal_food_scope BEFORE INSERT OR UPDATE ON meal_foods FOR EACH ROW EXECUTE FUNCTION guard_workspace_meal_child_scope();
CREATE OR REPLACE TRIGGER guard_workspace_meal_plan_scope BEFORE INSERT OR UPDATE ON meal_plans FOR EACH ROW EXECUTE FUNCTION guard_workspace_meal_plan_scope();
CREATE OR REPLACE TRIGGER catalog_search_alias_audit_trigger AFTER INSERT OR DELETE OR UPDATE ON meal_presets FOR EACH ROW EXECUTE FUNCTION audit_catalog_search_aliases();
CREATE OR REPLACE TRIGGER guard_workspace_meal_scope BEFORE INSERT OR UPDATE ON meals FOR EACH ROW EXECUTE FUNCTION guard_workspace_meal_child_scope();
CREATE OR REPLACE TRIGGER patient_photos_derive_workspace BEFORE INSERT OR UPDATE ON patient_photos FOR EACH ROW EXECUTE FUNCTION derive_patient_photo_workspace();
CREATE OR REPLACE TRIGGER workout_library_audit AFTER INSERT OR DELETE OR UPDATE ON workout_exercise_catalog FOR EACH ROW EXECUTE FUNCTION audit_workout_library_change();
CREATE OR REPLACE TRIGGER workout_library_scope_immutable BEFORE UPDATE ON workout_exercise_catalog FOR EACH ROW EXECUTE FUNCTION prevent_workout_library_workspace_move();
CREATE OR REPLACE TRIGGER workout_library_audit AFTER INSERT OR DELETE OR UPDATE ON workout_exercise_presets FOR EACH ROW EXECUTE FUNCTION audit_workout_library_change();
CREATE OR REPLACE TRIGGER workout_library_scope_immutable BEFORE UPDATE ON workout_exercise_presets FOR EACH ROW EXECUTE FUNCTION prevent_workout_library_workspace_move();
CREATE OR REPLACE TRIGGER workout_exercises_immutable BEFORE INSERT OR DELETE OR UPDATE ON workout_plan_exercises FOR EACH ROW EXECUTE FUNCTION prevent_published_workout_version_changes();
CREATE OR REPLACE TRIGGER workout_exercises_workspace BEFORE INSERT OR UPDATE ON workout_plan_exercises FOR EACH ROW EXECUTE FUNCTION derive_workout_workspace();
CREATE OR REPLACE TRIGGER workout_versions_immutable BEFORE DELETE OR UPDATE ON workout_plan_versions FOR EACH ROW EXECUTE FUNCTION prevent_published_workout_version_changes();
CREATE OR REPLACE TRIGGER workout_versions_workspace BEFORE INSERT OR UPDATE ON workout_plan_versions FOR EACH ROW EXECUTE FUNCTION derive_workout_workspace();
CREATE OR REPLACE TRIGGER zz_workout_plan_version_lineage BEFORE INSERT OR UPDATE ON workout_plan_versions FOR EACH ROW EXECUTE FUNCTION validate_workout_plan_version_lineage();
CREATE OR REPLACE TRIGGER workout_plans_workspace BEFORE INSERT OR UPDATE ON workout_plans FOR EACH ROW EXECUTE FUNCTION derive_workout_workspace();
CREATE OR REPLACE TRIGGER workout_library_audit AFTER INSERT OR DELETE OR UPDATE ON workout_preset_exercises FOR EACH ROW EXECUTE FUNCTION audit_workout_library_change();
CREATE OR REPLACE TRIGGER workout_library_scope_immutable BEFORE UPDATE ON workout_preset_exercises FOR EACH ROW EXECUTE FUNCTION prevent_workout_library_workspace_move();
CREATE OR REPLACE TRIGGER workout_preset_exercises_immutable BEFORE INSERT OR DELETE OR UPDATE ON workout_preset_exercises FOR EACH ROW EXECUTE FUNCTION prevent_published_workout_preset_changes();
CREATE OR REPLACE TRIGGER workout_library_audit AFTER INSERT OR DELETE OR UPDATE ON workout_preset_sessions FOR EACH ROW EXECUTE FUNCTION audit_workout_library_change();
CREATE OR REPLACE TRIGGER workout_library_scope_immutable BEFORE UPDATE ON workout_preset_sessions FOR EACH ROW EXECUTE FUNCTION prevent_workout_library_workspace_move();
CREATE OR REPLACE TRIGGER workout_preset_sessions_immutable BEFORE INSERT OR DELETE OR UPDATE ON workout_preset_sessions FOR EACH ROW EXECUTE FUNCTION prevent_published_workout_preset_changes();
CREATE OR REPLACE TRIGGER workout_library_audit AFTER INSERT OR DELETE OR UPDATE ON workout_preset_versions FOR EACH ROW EXECUTE FUNCTION audit_workout_library_change();
CREATE OR REPLACE TRIGGER workout_library_scope_immutable BEFORE UPDATE ON workout_preset_versions FOR EACH ROW EXECUTE FUNCTION prevent_workout_library_workspace_move();
CREATE OR REPLACE TRIGGER workout_preset_versions_immutable BEFORE INSERT OR DELETE OR UPDATE ON workout_preset_versions FOR EACH ROW EXECUTE FUNCTION prevent_published_workout_preset_changes();
CREATE OR REPLACE TRIGGER workout_library_audit AFTER INSERT OR DELETE OR UPDATE ON workout_presets FOR EACH ROW EXECUTE FUNCTION audit_workout_library_change();
CREATE OR REPLACE TRIGGER workout_library_scope_immutable BEFORE UPDATE ON workout_presets FOR EACH ROW EXECUTE FUNCTION prevent_workout_library_workspace_move();
CREATE OR REPLACE TRIGGER workout_session_logs_scope_check BEFORE INSERT ON workout_session_logs FOR EACH ROW EXECUTE FUNCTION validate_workout_session_log_scope();
CREATE OR REPLACE TRIGGER workout_sessions_immutable BEFORE INSERT OR DELETE OR UPDATE ON workout_sessions FOR EACH ROW EXECUTE FUNCTION prevent_published_workout_version_changes();
CREATE OR REPLACE TRIGGER workout_sessions_workspace BEFORE INSERT OR UPDATE ON workout_sessions FOR EACH ROW EXECUTE FUNCTION derive_workout_workspace();

-- ================================================================
-- FOREIGN KEY CONSTRAINTS (public + private)
-- ================================================================
ALTER TABLE "private"."workspace_consultation_completion_requests" ADD CONSTRAINT "workspace_consultation_completion_booking_fk" FOREIGN KEY (workspace_id, booking_id) REFERENCES bookings(workspace_id, id) ON DELETE RESTRICT;
ALTER TABLE "private"."workspace_consultation_completion_requests" ADD CONSTRAINT "workspace_consultation_completion_r_consultation_record_id_fkey" FOREIGN KEY (consultation_record_id) REFERENCES consultation_records(id) ON DELETE RESTRICT;
ALTER TABLE "private"."workspace_consultation_completion_requests" ADD CONSTRAINT "workspace_consultation_completion_requests_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE RESTRICT;
ALTER TABLE "public"."anamnesis" ADD CONSTRAINT "anamnesis_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."anamnesis" ADD CONSTRAINT "anamnesis_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) ON DELETE CASCADE NOT VALID;
ALTER TABLE "public"."bookings" ADD CONSTRAINT "bookings_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL;
ALTER TABLE "public"."bookings" ADD CONSTRAINT "bookings_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) NOT VALID;
ALTER TABLE "public"."bookings" ADD CONSTRAINT "bookings_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) NOT VALID;
ALTER TABLE "public"."consultation_payment_intents" ADD CONSTRAINT "consultation_payment_intents_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id);
ALTER TABLE "public"."consultation_provider_observations" ADD CONSTRAINT "consultation_provider_observations_intent_id_fkey" FOREIGN KEY (intent_id) REFERENCES consultation_payment_intents(id) ON DELETE RESTRICT;
ALTER TABLE "public"."consultation_records" ADD CONSTRAINT "consultation_records_booking_id_fkey" FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE RESTRICT;
ALTER TABLE "public"."consultation_records" ADD CONSTRAINT "consultation_records_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) NOT VALID;
ALTER TABLE "public"."diet_template_foods" ADD CONSTRAINT "diet_template_foods_template_meal_id_fkey" FOREIGN KEY (template_meal_id) REFERENCES diet_template_meals(id) ON DELETE CASCADE;
ALTER TABLE "public"."diet_template_meals" ADD CONSTRAINT "diet_template_meals_is_substitution_of_fkey" FOREIGN KEY (is_substitution_of) REFERENCES diet_template_meals(id) ON DELETE CASCADE;
ALTER TABLE "public"."diet_template_meals" ADD CONSTRAINT "diet_template_meals_template_id_fkey" FOREIGN KEY (template_id) REFERENCES diet_templates(id) ON DELETE CASCADE;
ALTER TABLE "public"."diet_templates" ADD CONSTRAINT "diet_templates_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."formula_items" ADD CONSTRAINT "formula_items_formula_id_fkey" FOREIGN KEY (formula_id) REFERENCES ready_formulas(id) ON DELETE CASCADE;
ALTER TABLE "public"."formula_items" ADD CONSTRAINT "formula_items_substrate_id_fkey" FOREIGN KEY (substrate_id) REFERENCES substrates(id) ON DELETE CASCADE;
ALTER TABLE "public"."global_protocol_items" ADD CONSTRAINT "global_protocol_items_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES global_exams_catalog(id) ON DELETE CASCADE;
ALTER TABLE "public"."global_protocol_items" ADD CONSTRAINT "global_protocol_items_protocol_id_fkey" FOREIGN KEY (protocol_id) REFERENCES global_exam_protocols(id) ON DELETE CASCADE;
ALTER TABLE "public"."lab_exams" ADD CONSTRAINT "lab_exams_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."lab_results" ADD CONSTRAINT "lab_results_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES lab_exams(id) ON DELETE CASCADE;
ALTER TABLE "public"."meal_foods" ADD CONSTRAINT "meal_foods_meal_id_fkey" FOREIGN KEY (meal_id) REFERENCES meals(id) ON DELETE CASCADE;
ALTER TABLE "public"."meal_foods" ADD CONSTRAINT "meal_foods_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) NOT VALID;
ALTER TABLE "public"."meal_foods" ADD CONSTRAINT "meal_foods_workspace_meal_fkey" FOREIGN KEY (workspace_id, meal_id) REFERENCES meals(workspace_id, id) NOT VALID;
ALTER TABLE "public"."meal_plans" ADD CONSTRAINT "meal_plans_measurement_id_fkey" FOREIGN KEY (measurement_id) REFERENCES measurements(id) ON DELETE SET NULL;
ALTER TABLE "public"."meal_plans" ADD CONSTRAINT "meal_plans_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."meal_plans" ADD CONSTRAINT "meal_plans_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) NOT VALID;
ALTER TABLE "public"."meal_plans" ADD CONSTRAINT "meal_plans_workspace_measurement_fkey" FOREIGN KEY (workspace_id, patient_id, measurement_id) REFERENCES measurements(workspace_id, patient_id, id) NOT VALID;
ALTER TABLE "public"."meal_plans" ADD CONSTRAINT "meal_plans_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) NOT VALID;
ALTER TABLE "public"."meal_preset_foods" ADD CONSTRAINT "meal_preset_foods_preset_id_fkey" FOREIGN KEY (preset_id) REFERENCES meal_presets(id) ON DELETE CASCADE;
ALTER TABLE "public"."meals" ADD CONSTRAINT "meals_plan_id_fkey" FOREIGN KEY (plan_id) REFERENCES meal_plans(id) ON DELETE CASCADE;
ALTER TABLE "public"."meals" ADD CONSTRAINT "meals_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) NOT VALID;
ALTER TABLE "public"."meals" ADD CONSTRAINT "meals_workspace_plan_fkey" FOREIGN KEY (workspace_id, plan_id) REFERENCES meal_plans(workspace_id, id) NOT VALID;
ALTER TABLE "public"."measurements" ADD CONSTRAINT "measurements_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."measurements" ADD CONSTRAINT "measurements_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) NOT VALID;
ALTER TABLE "public"."patient_audit_logs" ADD CONSTRAINT "patient_audit_logs_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL;
ALTER TABLE "public"."patient_audit_logs" ADD CONSTRAINT "patient_audit_logs_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) ON DELETE SET NULL (patient_id) NOT VALID;
ALTER TABLE "public"."patient_exam_request_items" ADD CONSTRAINT "patient_exam_request_items_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES exams_catalog(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_exam_request_items" ADD CONSTRAINT "patient_exam_request_items_global_exam_id_fkey" FOREIGN KEY (global_exam_id) REFERENCES global_exams_catalog(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_exam_request_items" ADD CONSTRAINT "patient_exam_request_items_request_id_fkey" FOREIGN KEY (request_id) REFERENCES patient_exam_requests(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_exam_requests" ADD CONSTRAINT "patient_exam_requests_global_protocol_id_fkey" FOREIGN KEY (global_protocol_id) REFERENCES global_exam_protocols(id) ON DELETE SET NULL;
ALTER TABLE "public"."patient_exam_requests" ADD CONSTRAINT "patient_exam_requests_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_exam_requests" ADD CONSTRAINT "patient_exam_requests_protocol_id_fkey" FOREIGN KEY (protocol_id) REFERENCES exam_protocols(id) ON DELETE SET NULL;
ALTER TABLE "public"."patient_exam_requests" ADD CONSTRAINT "patient_exam_requests_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) NOT VALID;
ALTER TABLE "public"."patient_exam_requests" ADD CONSTRAINT "patient_exam_requests_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) NOT VALID;
ALTER TABLE "public"."patient_exam_results" ADD CONSTRAINT "patient_exam_results_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES exams_catalog(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_exam_results" ADD CONSTRAINT "patient_exam_results_global_exam_id_fkey" FOREIGN KEY (global_exam_id) REFERENCES global_exams_catalog(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_exam_results" ADD CONSTRAINT "patient_exam_results_request_id_fkey" FOREIGN KEY (request_id) REFERENCES patient_exam_requests(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_photos" ADD CONSTRAINT "patient_photos_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_photos" ADD CONSTRAINT "patient_photos_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id);
ALTER TABLE "public"."patient_photos" ADD CONSTRAINT "patient_photos_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_portal_accounts" ADD CONSTRAINT "patient_portal_accounts_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_portal_link_identity_history" ADD CONSTRAINT "patient_portal_link_identity_history_auth_user_id_fkey" FOREIGN KEY (auth_user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_portal_link_invitations" ADD CONSTRAINT "patient_portal_link_invitations_patient_workspace_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_portal_link_invitations" ADD CONSTRAINT "patient_portal_link_invitations_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id);
ALTER TABLE "public"."patient_portal_workspace_links" ADD CONSTRAINT "patient_portal_workspace_links_auth_user_id_fkey" FOREIGN KEY (auth_user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_portal_workspace_links" ADD CONSTRAINT "patient_portal_workspace_links_patient_workspace_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_portal_workspace_links" ADD CONSTRAINT "patient_portal_workspace_links_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id);
ALTER TABLE "public"."patient_reports" ADD CONSTRAINT "patient_reports_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."patient_reports" ADD CONSTRAINT "patient_reports_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) NOT VALID;
ALTER TABLE "public"."patients" ADD CONSTRAINT "patients_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) NOT VALID;
ALTER TABLE "public"."prescription_block_items" ADD CONSTRAINT "prescription_block_items_block_id_fkey" FOREIGN KEY (block_id) REFERENCES prescription_blocks(id) ON DELETE CASCADE;
ALTER TABLE "public"."prescription_block_items" ADD CONSTRAINT "prescription_block_items_substrate_id_fkey" FOREIGN KEY (substrate_id) REFERENCES substrates(id) ON DELETE SET NULL;
ALTER TABLE "public"."prescription_blocks" ADD CONSTRAINT "prescription_blocks_prescription_id_fkey" FOREIGN KEY (prescription_id) REFERENCES prescriptions(id) ON DELETE CASCADE;
ALTER TABLE "public"."prescriptions" ADD CONSTRAINT "prescriptions_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."prescriptions" ADD CONSTRAINT "prescriptions_workspace_patient_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id) NOT VALID;
ALTER TABLE "public"."protocol_exams" ADD CONSTRAINT "protocol_exams_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES exams_catalog(id) ON DELETE CASCADE;
ALTER TABLE "public"."protocol_exams" ADD CONSTRAINT "protocol_exams_protocol_id_fkey" FOREIGN KEY (protocol_id) REFERENCES exam_protocols(id) ON DELETE CASCADE;
ALTER TABLE "public"."public_booking_checkout_capabilities" ADD CONSTRAINT "public_booking_checkout_capabilities_payment_intent_id_fkey" FOREIGN KEY (payment_intent_id) REFERENCES consultation_payment_intents(id) ON DELETE SET NULL;
ALTER TABLE "public"."public_booking_checkout_capabilities" ADD CONSTRAINT "public_booking_checkout_capabilities_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id);
ALTER TABLE "public"."public_booking_entitlements" ADD CONSTRAINT "public_booking_entitlements_payment_id_fkey" FOREIGN KEY (payment_id) REFERENCES payment_logs(payment_id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_exercise_catalog" ADD CONSTRAINT "workout_exercise_catalog_created_by_fkey" FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE "public"."workout_exercise_catalog" ADD CONSTRAINT "workout_exercise_catalog_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_exercise_favorites" ADD CONSTRAINT "workout_exercise_favorites_exercise_id_fkey" FOREIGN KEY (exercise_id) REFERENCES workout_exercise_catalog(id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_exercise_favorites" ADD CONSTRAINT "workout_exercise_favorites_workspace_id_user_id_fkey" FOREIGN KEY (workspace_id, user_id) REFERENCES workspace_members(workspace_id, user_id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_exercise_logs" ADD CONSTRAINT "workout_exercise_logs_exercise_id_fkey" FOREIGN KEY (exercise_id) REFERENCES workout_plan_exercises(id);
ALTER TABLE "public"."workout_exercise_logs" ADD CONSTRAINT "workout_exercise_logs_session_log_id_fkey" FOREIGN KEY (session_log_id) REFERENCES workout_session_logs(id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_exercise_presets" ADD CONSTRAINT "workout_exercise_presets_catalog_exercise_id_fkey" FOREIGN KEY (catalog_exercise_id) REFERENCES workout_exercise_catalog(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_exercise_presets" ADD CONSTRAINT "workout_exercise_presets_created_by_fkey" FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE "public"."workout_exercise_presets" ADD CONSTRAINT "workout_exercise_presets_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_library_audit_logs" ADD CONSTRAINT "workout_library_audit_logs_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_plan_exercises" ADD CONSTRAINT "workout_plan_exercises_workspace_id_session_id_fkey" FOREIGN KEY (workspace_id, session_id) REFERENCES workout_sessions(workspace_id, id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_plan_versions" ADD CONSTRAINT "workout_plan_versions_parent_version_id_fkey" FOREIGN KEY (parent_version_id) REFERENCES workout_plan_versions(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_plan_versions" ADD CONSTRAINT "workout_plan_versions_source_preset_version_id_fkey" FOREIGN KEY (source_preset_version_id) REFERENCES workout_preset_versions(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_plan_versions" ADD CONSTRAINT "workout_plan_versions_workspace_id_workout_plan_id_fkey" FOREIGN KEY (workspace_id, workout_plan_id) REFERENCES workout_plans(workspace_id, id);
ALTER TABLE "public"."workout_plans" ADD CONSTRAINT "workout_plans_patient_workspace_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id);
ALTER TABLE "public"."workout_preset_exercises" ADD CONSTRAINT "workout_preset_exercises_catalog_exercise_id_fkey" FOREIGN KEY (catalog_exercise_id) REFERENCES workout_exercise_catalog(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_preset_exercises" ADD CONSTRAINT "workout_preset_exercises_workspace_id_session_id_fkey" FOREIGN KEY (workspace_id, session_id) REFERENCES workout_preset_sessions(workspace_id, id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_preset_favorites" ADD CONSTRAINT "workout_preset_favorites_workspace_id_preset_id_fkey" FOREIGN KEY (workspace_id, preset_id) REFERENCES workout_presets(workspace_id, id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_preset_favorites" ADD CONSTRAINT "workout_preset_favorites_workspace_id_user_id_fkey" FOREIGN KEY (workspace_id, user_id) REFERENCES workspace_members(workspace_id, user_id) ON DELETE CASCADE;
ALTER TABLE "public"."workout_preset_sessions" ADD CONSTRAINT "workout_preset_sessions_workspace_id_version_id_fkey" FOREIGN KEY (workspace_id, version_id) REFERENCES workout_preset_versions(workspace_id, id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_preset_versions" ADD CONSTRAINT "workout_preset_versions_created_by_fkey" FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE "public"."workout_preset_versions" ADD CONSTRAINT "workout_preset_versions_source_plan_version_id_fkey" FOREIGN KEY (source_plan_version_id) REFERENCES workout_plan_versions(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_preset_versions" ADD CONSTRAINT "workout_preset_versions_workspace_id_preset_id_fkey" FOREIGN KEY (workspace_id, preset_id) REFERENCES workout_presets(workspace_id, id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_preset_versions" ADD CONSTRAINT "workout_preset_versions_workspace_id_preset_id_parent_vers_fkey" FOREIGN KEY (workspace_id, preset_id, parent_version_id) REFERENCES workout_preset_versions(workspace_id, preset_id, id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_presets" ADD CONSTRAINT "workout_presets_created_by_fkey" FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE "public"."workout_presets" ADD CONSTRAINT "workout_presets_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE RESTRICT;
ALTER TABLE "public"."workout_session_logs" ADD CONSTRAINT "workout_session_logs_version_id_workout_session_id_fkey" FOREIGN KEY (version_id, workout_session_id) REFERENCES workout_sessions(version_id, id);
ALTER TABLE "public"."workout_session_logs" ADD CONSTRAINT "workout_session_logs_workspace_id_patient_id_fkey" FOREIGN KEY (workspace_id, patient_id) REFERENCES patients(workspace_id, id);
ALTER TABLE "public"."workout_session_logs" ADD CONSTRAINT "workout_session_logs_workspace_id_version_id_fkey" FOREIGN KEY (workspace_id, version_id) REFERENCES workout_plan_versions(workspace_id, id);
ALTER TABLE "public"."workout_session_logs" ADD CONSTRAINT "workout_session_logs_workspace_id_workout_session_id_fkey" FOREIGN KEY (workspace_id, workout_session_id) REFERENCES workout_sessions(workspace_id, id);
ALTER TABLE "public"."workout_sessions" ADD CONSTRAINT "workout_sessions_workspace_id_version_id_fkey" FOREIGN KEY (workspace_id, version_id) REFERENCES workout_plan_versions(workspace_id, id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_booking_availability" ADD CONSTRAINT "workspace_booking_availability_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_booking_blocked_dates" ADD CONSTRAINT "workspace_booking_blocked_dates_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_booking_services" ADD CONSTRAINT "workspace_booking_services_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_booking_settings" ADD CONSTRAINT "workspace_booking_settings_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_bookings" ADD CONSTRAINT "workspace_bookings_service_id_fkey" FOREIGN KEY (service_id) REFERENCES workspace_booking_services(id);
ALTER TABLE "public"."workspace_bookings" ADD CONSTRAINT "workspace_bookings_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_consultations" ADD CONSTRAINT "workspace_consultations_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_consultations" ADD CONSTRAINT "workspace_consultations_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_dietary_recalls" ADD CONSTRAINT "workspace_dietary_recalls_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_dietary_recalls" ADD CONSTRAINT "workspace_dietary_recalls_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_invitations" ADD CONSTRAINT "workspace_invitations_accepted_by_fkey" FOREIGN KEY (accepted_by) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_invitations" ADD CONSTRAINT "workspace_invitations_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_members" ADD CONSTRAINT "workspace_members_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_members" ADD CONSTRAINT "workspace_members_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_subscriptions" ADD CONSTRAINT "workspace_subscriptions_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_training_exercises" ADD CONSTRAINT "workspace_training_exercises_plan_id_fkey" FOREIGN KEY (plan_id) REFERENCES workspace_training_plans(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_training_exercises" ADD CONSTRAINT "workspace_training_exercises_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_training_plans" ADD CONSTRAINT "workspace_training_plans_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE;
ALTER TABLE "public"."workspace_training_plans" ADD CONSTRAINT "workspace_training_plans_published_workout_plan_fkey" FOREIGN KEY (published_workout_plan_id) REFERENCES workout_plans(id) ON DELETE SET NULL;
ALTER TABLE "public"."workspace_training_plans" ADD CONSTRAINT "workspace_training_plans_workspace_id_fkey" FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;

-- ================================================================
-- ROW LEVEL SECURITY — ENABLE
-- ================================================================
ALTER TABLE "private"."legacy_booking_group_session_keys" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "private"."workspace_consultation_completion_requests" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."admin_emails" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."anamnesis" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."availability_slots" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."blog_posts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."bookings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."catalog_alias_audit_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."consultation_payment_intents" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."consultation_provider_observations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."consultation_record_legacy_access_audit" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."consultation_record_legacy_booking_archive" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."consultation_records" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."diet_template_foods" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."diet_template_meals" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."diet_templates" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."exam_protocols" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."exams_catalog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."foods" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."formula_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."global_exam_protocols" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."global_exams_catalog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."global_protocol_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."lab_exams" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."lab_results" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."leads" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."master_foods" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."meal_foods" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."meal_plans" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."meal_preset_foods" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."meal_presets" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."meals" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."measurements" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_audit_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_exam_request_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_exam_requests" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_exam_results" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_photos" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_portal_accounts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_portal_link_identity_history" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_portal_link_invitations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_portal_settings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_portal_workspace_links" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patient_reports" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."patients" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."payment_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."personal_free_ebook_registrations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."personal_free_ebook_requests" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."prescription_block_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."prescription_blocks" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."prescriptions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."protocol_exams" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."public_booking_checkout_capabilities" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."public_booking_entitlements" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."public_request_rate_limits" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."ready_formulas" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."site_content" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."smart_substitutions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."substrates" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_exercise_catalog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_exercise_favorites" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_exercise_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_exercise_presets" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_library_audit_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_plan_exercises" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_plan_versions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_plans" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_preset_exercises" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_preset_favorites" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_preset_sessions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_preset_versions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_presets" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_session_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workout_sessions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_booking_availability" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_booking_blocked_dates" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_booking_services" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_booking_settings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_bookings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_consultations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_dietary_recalls" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_invitations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_members" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_subscriptions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_training_exercises" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspace_training_plans" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."workspaces" ENABLE ROW LEVEL SECURITY;

-- ================================================================
-- POLICIES (public + private)
-- ================================================================
CREATE POLICY "admin_manage_admin_emails" ON "public"."admin_emails" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_select_admin_emails" ON "public"."admin_emails" FOR SELECT TO authenticated
  USING (is_admin_email());
CREATE POLICY "admin_all_anamnesis" ON "public"."anamnesis" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL) AND (patient_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = anamnesis.patient_id) AND (patient.workspace_id IS NULL))))))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL) AND (patient_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = anamnesis.patient_id) AND (patient.workspace_id IS NULL))))));
CREATE POLICY "admin_orphan_anamnesis" ON "public"."anamnesis" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL) AND (patient_id IS NULL)))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL) AND (patient_id IS NULL)));
CREATE POLICY "service_only_anamnesis" ON "public"."anamnesis" FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);
CREATE POLICY "workspace_anamnesis_insert_active_member" ON "public"."anamnesis" FOR INSERT TO authenticated
  WITH CHECK (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = anamnesis.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "workspace_anamnesis_select_active_member" ON "public"."anamnesis" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = anamnesis.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "workspace_anamnesis_update_active_member" ON "public"."anamnesis" FOR UPDATE TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = anamnesis.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))))
  WITH CHECK (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = anamnesis.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "admin_manage_slots" ON "public"."availability_slots" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "public_read_slots" ON "public"."availability_slots" FOR SELECT TO anon,authenticated
  USING ((active = true));
CREATE POLICY "admin_all_blog_posts" ON "public"."blog_posts" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "public_read_published_posts" ON "public"."blog_posts" FOR SELECT TO anon,authenticated
  USING ((published = true));
CREATE POLICY "service_only_blog" ON "public"."blog_posts" FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);
CREATE POLICY "admin_all_bookings" ON "public"."bookings" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "patient_self_read_bookings" ON "public"."bookings" FOR SELECT TO authenticated
  USING ((is_admin_email() OR (patient_id = current_patient_id()) OR (lower(COALESCE(client_email, ''::text)) = current_patient_contact_email())));
CREATE POLICY "catalog_alias_audit_admin_read" ON "public"."catalog_alias_audit_logs" FOR SELECT TO authenticated
  USING (is_admin_email());
CREATE POLICY "legacy_patient_read_consultation_records" ON "public"."consultation_records" FOR SELECT TO authenticated
  USING (((workspace_id IS NULL) AND can_read_legacy_consultation_record((booking_id)::bigint)));
CREATE POLICY "patient_portal_read_workspace_consultations" ON "public"."consultation_records" FOR SELECT TO authenticated
  USING (private.can_read_workspace_consultation_record((booking_id)::bigint, workspace_id));
CREATE POLICY "workspace_delete_consultation_records" ON "public"."consultation_records" FOR DELETE TO authenticated
  USING (can_manage_consultation_record((booking_id)::bigint, workspace_id, true));
CREATE POLICY "workspace_insert_consultation_records" ON "public"."consultation_records" FOR INSERT TO authenticated
  WITH CHECK (can_manage_consultation_record((booking_id)::bigint, workspace_id, false));
CREATE POLICY "workspace_select_consultation_records" ON "public"."consultation_records" FOR SELECT TO authenticated
  USING (can_manage_consultation_record((booking_id)::bigint, workspace_id, true));
CREATE POLICY "workspace_update_consultation_records" ON "public"."consultation_records" FOR UPDATE TO authenticated
  USING (can_manage_consultation_record((booking_id)::bigint, workspace_id, true))
  WITH CHECK (can_manage_consultation_record((booking_id)::bigint, workspace_id, true));
CREATE POLICY "admin_all_diet_template_foods" ON "public"."diet_template_foods" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_diet_template_foods_select" ON "public"."diet_template_foods" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM (diet_template_meals m
     JOIN diet_templates t ON ((t.id = m.template_id)))
  WHERE ((m.id = diet_template_foods.template_meal_id) AND ((t.workspace_id IS NULL) OR (t.workspace_id IN ( SELECT workspace_members.workspace_id
           FROM workspace_members
          WHERE ((workspace_members.user_id = auth.uid()) AND (workspace_members.status = 'active'::text)))))))));
CREATE POLICY "admin_all_diet_template_meals" ON "public"."diet_template_meals" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_diet_template_meals_select" ON "public"."diet_template_meals" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM diet_templates t
  WHERE ((t.id = diet_template_meals.template_id) AND ((t.workspace_id IS NULL) OR (t.workspace_id IN ( SELECT workspace_members.workspace_id
           FROM workspace_members
          WHERE ((workspace_members.user_id = auth.uid()) AND (workspace_members.status = 'active'::text)))))))));
CREATE POLICY "admin_all_diet_templates" ON "public"."diet_templates" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_diet_templates_select" ON "public"."diet_templates" FOR SELECT TO public
  USING (((workspace_id IS NULL) OR (workspace_id IN ( SELECT workspace_members.workspace_id
   FROM workspace_members
  WHERE ((workspace_members.user_id = auth.uid()) AND (workspace_members.status = 'active'::text))))));
CREATE POLICY "admin_all_exam_protocols" ON "public"."exam_protocols" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_exams_catalog" ON "public"."exams_catalog" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_foods" ON "public"."foods" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_formula_items" ON "public"."formula_items" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_read_formula_items" ON "public"."formula_items" FOR SELECT TO authenticated
  USING (is_active_workspace_member());
CREATE POLICY "admin_all_global_exam_protocols" ON "public"."global_exam_protocols" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_read_global_exam_protocols" ON "public"."global_exam_protocols" FOR SELECT TO authenticated
  USING (is_active_workspace_member());
CREATE POLICY "admin_all_global_exams_catalog" ON "public"."global_exams_catalog" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_read_global_exams_catalog" ON "public"."global_exams_catalog" FOR SELECT TO authenticated
  USING (is_active_workspace_member());
CREATE POLICY "admin_all_global_protocol_items" ON "public"."global_protocol_items" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_read_global_protocol_items" ON "public"."global_protocol_items" FOR SELECT TO authenticated
  USING (is_active_workspace_member());
CREATE POLICY "admin_all_lab_exams" ON "public"."lab_exams" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_lab_results" ON "public"."lab_results" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_leads" ON "public"."leads" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "anon_insert_leads" ON "public"."leads" FOR INSERT TO anon
  WITH CHECK (true);
CREATE POLICY "admin_all_master_foods" ON "public"."master_foods" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_meal_foods" ON "public"."meal_foods" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM ((meals meal
     JOIN meal_plans plan ON ((plan.id = meal.plan_id)))
     JOIN patients patient ON ((patient.id = plan.patient_id)))
  WHERE ((meal.id = meal_foods.meal_id) AND (meal.workspace_id IS NULL) AND (plan.workspace_id IS NULL) AND (patient.workspace_id IS NULL))))))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM ((meals meal
     JOIN meal_plans plan ON ((plan.id = meal.plan_id)))
     JOIN patients patient ON ((patient.id = plan.patient_id)))
  WHERE ((meal.id = meal_foods.meal_id) AND (meal.workspace_id IS NULL) AND (plan.workspace_id IS NULL) AND (patient.workspace_id IS NULL))))));
CREATE POLICY "patient_self_read_meal_foods" ON "public"."meal_foods" FOR SELECT TO authenticated
  USING (((workspace_id IS NULL) AND current_patient_owns_meal(meal_id)));
CREATE POLICY "workspace_meal_foods_select_active_member" ON "public"."meal_foods" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = meal_foods.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1)))) AND (EXISTS ( SELECT 1
   FROM meals meal
  WHERE ((meal.id = meal_foods.meal_id) AND (meal.workspace_id = meal_foods.workspace_id))))));
CREATE POLICY "admin_all_meal_plans" ON "public"."meal_plans" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = meal_plans.patient_id) AND (p.workspace_id IS NULL))))))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = meal_plans.patient_id) AND (p.workspace_id IS NULL))))));
CREATE POLICY "patient_self_read_meal_plans" ON "public"."meal_plans" FOR SELECT TO authenticated
  USING (((workspace_id IS NULL) AND (patient_id = current_patient_id())));
CREATE POLICY "workspace_meal_plans_delete_active_member" ON "public"."meal_plans" FOR DELETE TO authenticated
  USING ((workspace_id IN ( SELECT workspace_members.workspace_id
   FROM workspace_members
  WHERE ((workspace_members.user_id = auth.uid()) AND (workspace_members.status = 'active'::text)))));
CREATE POLICY "workspace_meal_plans_select_active_member" ON "public"."meal_plans" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = meal_plans.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1)))) AND (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = meal_plans.patient_id) AND (p.workspace_id = meal_plans.workspace_id))))));
CREATE POLICY "admin_all_meal_preset_foods" ON "public"."meal_preset_foods" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_meal_presets" ON "public"."meal_presets" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_meals" ON "public"."meals" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM (meal_plans plan
     JOIN patients patient ON ((patient.id = plan.patient_id)))
  WHERE ((plan.id = meals.plan_id) AND (plan.workspace_id IS NULL) AND (patient.workspace_id IS NULL))))))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM (meal_plans plan
     JOIN patients patient ON ((patient.id = plan.patient_id)))
  WHERE ((plan.id = meals.plan_id) AND (plan.workspace_id IS NULL) AND (patient.workspace_id IS NULL))))));
CREATE POLICY "patient_self_read_meals" ON "public"."meals" FOR SELECT TO authenticated
  USING (((workspace_id IS NULL) AND current_patient_owns_plan(plan_id)));
CREATE POLICY "workspace_meals_select_active_member" ON "public"."meals" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = meals.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1)))) AND (EXISTS ( SELECT 1
   FROM meal_plans plan
  WHERE ((plan.id = meals.plan_id) AND (plan.workspace_id = meals.workspace_id))))));
CREATE POLICY "admin_all_measurements" ON "public"."measurements" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = measurements.patient_id) AND (patient.workspace_id IS NULL))))))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = measurements.patient_id) AND (patient.workspace_id IS NULL))))));
CREATE POLICY "patient_self_read_measurements" ON "public"."measurements" FOR SELECT TO authenticated
  USING (((workspace_id IS NULL) AND (patient_id = current_patient_id()) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = measurements.patient_id) AND (patient.workspace_id IS NULL))))));
CREATE POLICY "service_only_measures" ON "public"."measurements" FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);
CREATE POLICY "workspace_measurements_delete_active_member" ON "public"."measurements" FOR DELETE TO authenticated
  USING ((workspace_id IN ( SELECT workspace_members.workspace_id
   FROM workspace_members
  WHERE ((workspace_members.user_id = auth.uid()) AND (workspace_members.status = 'active'::text)))));
CREATE POLICY "workspace_measurements_insert_active_member" ON "public"."measurements" FOR INSERT TO authenticated
  WITH CHECK (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = measurements.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "workspace_measurements_select_active_member" ON "public"."measurements" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = measurements.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "workspace_measurements_update_active_member" ON "public"."measurements" FOR UPDATE TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = measurements.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))))
  WITH CHECK (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = measurements.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "admin_all_patient_audit_logs" ON "public"."patient_audit_logs" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL) AND ((patient_id IS NULL) OR (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = patient_audit_logs.patient_id) AND (patient.workspace_id IS NULL)))))))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL) AND ((patient_id IS NULL) OR (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = patient_audit_logs.patient_id) AND (patient.workspace_id IS NULL)))))));
CREATE POLICY "workspace_patient_audit_logs_select_active_member" ON "public"."patient_audit_logs" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = patient_audit_logs.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1)))) AND ((patient_id IS NULL) OR (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = patient_audit_logs.patient_id) AND (patient.workspace_id = patient_audit_logs.workspace_id)))))));
CREATE POLICY "admin_all_patient_exam_request_items" ON "public"."patient_exam_request_items" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "patient_self_read_exam_request_items" ON "public"."patient_exam_request_items" FOR SELECT TO authenticated
  USING ((is_admin_email() OR current_patient_owns_exam_request(request_id)));
CREATE POLICY "workspace_select_exam_request_items" ON "public"."patient_exam_request_items" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM patient_exam_requests r
  WHERE ((r.id = patient_exam_request_items.request_id) AND (r.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(r.workspace_id)))));
CREATE POLICY "admin_all_patient_exam_requests" ON "public"."patient_exam_requests" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "patient_self_read_exam_requests" ON "public"."patient_exam_requests" FOR SELECT TO authenticated
  USING ((is_admin_email() OR (patient_id = current_patient_id())));
CREATE POLICY "workspace_delete_exam_requests" ON "public"."patient_exam_requests" FOR DELETE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)));
CREATE POLICY "workspace_select_exam_requests" ON "public"."patient_exam_requests" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)));
CREATE POLICY "workspace_update_exam_requests" ON "public"."patient_exam_requests" FOR UPDATE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)))
  WITH CHECK (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)));
CREATE POLICY "admin_all_patient_exam_results" ON "public"."patient_exam_results" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "patient_self_read_exam_results" ON "public"."patient_exam_results" FOR SELECT TO authenticated
  USING ((is_admin_email() OR current_patient_owns_exam_request(request_id)));
CREATE POLICY "workspace_select_exam_results" ON "public"."patient_exam_results" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM patient_exam_requests r
  WHERE ((r.id = patient_exam_results.request_id) AND (r.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(r.workspace_id)))));
CREATE POLICY "admin_all_patient_photos" ON "public"."patient_photos" FOR ALL TO authenticated
  USING (((workspace_id IS NULL) AND is_admin_email()))
  WITH CHECK (((workspace_id IS NULL) AND is_admin_email()));
CREATE POLICY "service_only_photos" ON "public"."patient_photos" FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);
CREATE POLICY "workspace_manage_patient_photos" ON "public"."patient_photos" FOR ALL TO authenticated
  USING (can_manage_clinical_patient_scope(patient_id, workspace_id))
  WITH CHECK (can_manage_clinical_patient_scope(patient_id, workspace_id));
CREATE POLICY "admin_manage_patient_portal_accounts" ON "public"."patient_portal_accounts" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "patient_read_own_portal_account" ON "public"."patient_portal_accounts" FOR SELECT TO authenticated
  USING ((auth_user_id = auth.uid()));
CREATE POLICY "admin_manage_patient_portal_settings" ON "public"."patient_portal_settings" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "authenticated_read_patient_portal_settings" ON "public"."patient_portal_settings" FOR SELECT TO authenticated
  USING (true);
CREATE POLICY "patient_portal_workspace_links_select_own_active" ON "public"."patient_portal_workspace_links" FOR SELECT TO authenticated
  USING (((auth_user_id = ( SELECT auth.uid() AS uid)) AND (status = 'active'::text)));
CREATE POLICY "admin_all_patient_reports" ON "public"."patient_reports" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "patient_self_read_reports" ON "public"."patient_reports" FOR SELECT TO authenticated
  USING ((is_admin_email() OR (patient_id = current_patient_id())));
CREATE POLICY "workspace_delete_patient_reports" ON "public"."patient_reports" FOR DELETE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)));
CREATE POLICY "workspace_insert_patient_reports" ON "public"."patient_reports" FOR INSERT TO authenticated
  WITH CHECK (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = patient_reports.patient_id) AND (patient.workspace_id = patient_reports.workspace_id))))));
CREATE POLICY "workspace_select_patient_reports" ON "public"."patient_reports" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)));
CREATE POLICY "workspace_update_patient_reports" ON "public"."patient_reports" FOR UPDATE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)))
  WITH CHECK (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = patient_reports.patient_id) AND (patient.workspace_id = patient_reports.workspace_id))))));
CREATE POLICY "admin_all_patients" ON "public"."patients" FOR ALL TO authenticated
  USING ((is_admin_email() AND (workspace_id IS NULL)))
  WITH CHECK ((is_admin_email() AND (workspace_id IS NULL)));
CREATE POLICY "legacy_patient_self_read_patients" ON "public"."patients" FOR SELECT TO authenticated
  USING (can_read_legacy_clinical_patient(id));
CREATE POLICY "patient_self_read_patients" ON "public"."patients" FOR SELECT TO authenticated
  USING ((id = current_patient_id()));
CREATE POLICY "service_only_patients" ON "public"."patients" FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);
CREATE POLICY "workspace_patients_insert_active_member" ON "public"."patients" FOR INSERT TO authenticated
  WITH CHECK (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = patients.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "workspace_patients_select_active_member" ON "public"."patients" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = patients.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "workspace_patients_update_active_member" ON "public"."patients" FOR UPDATE TO authenticated
  USING (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = patients.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))))
  WITH CHECK (((workspace_id IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = patients.workspace_id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.role = ANY (ARRAY['owner'::text, 'nutritionist'::text])) AND (member.status = 'active'::text) AND (( SELECT count(*) AS count
           FROM workspace_members active_member
          WHERE ((active_member.user_id = ( SELECT auth.uid() AS uid)) AND (active_member.status = 'active'::text))) = 1))))));
CREATE POLICY "Service role can insert payment_logs" ON "public"."payment_logs" FOR INSERT TO service_role
  WITH CHECK (true);
CREATE POLICY "payment_logs_admin_select" ON "public"."payment_logs" FOR SELECT TO authenticated
  USING (is_admin_email());
CREATE POLICY "service_only_payment_logs" ON "public"."payment_logs" FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);
CREATE POLICY "admin_all_prescription_block_items" ON "public"."prescription_block_items" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_delete_prescription_block_items" ON "public"."prescription_block_items" FOR DELETE TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM (prescription_blocks b
     JOIN prescriptions p ON ((p.id = b.prescription_id)))
  WHERE ((b.id = prescription_block_items.block_id) AND (p.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "workspace_insert_prescription_block_items" ON "public"."prescription_block_items" FOR INSERT TO authenticated
  WITH CHECK ((EXISTS ( SELECT 1
   FROM (prescription_blocks b
     JOIN prescriptions p ON ((p.id = b.prescription_id)))
  WHERE ((b.id = prescription_block_items.block_id) AND (p.workspace_id IS NOT NULL) AND (p.workspace_id = prescription_block_items.workspace_id) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "workspace_select_prescription_block_items" ON "public"."prescription_block_items" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM (prescription_blocks b
     JOIN prescriptions p ON ((p.id = b.prescription_id)))
  WHERE ((b.id = prescription_block_items.block_id) AND (p.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "workspace_update_prescription_block_items" ON "public"."prescription_block_items" FOR UPDATE TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM (prescription_blocks b
     JOIN prescriptions p ON ((p.id = b.prescription_id)))
  WHERE ((b.id = prescription_block_items.block_id) AND (p.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(p.workspace_id)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM (prescription_blocks b
     JOIN prescriptions p ON ((p.id = b.prescription_id)))
  WHERE ((b.id = prescription_block_items.block_id) AND (p.workspace_id IS NOT NULL) AND (p.workspace_id = prescription_block_items.workspace_id) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "admin_all_prescription_blocks" ON "public"."prescription_blocks" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_delete_prescription_blocks" ON "public"."prescription_blocks" FOR DELETE TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM prescriptions p
  WHERE ((p.id = prescription_blocks.prescription_id) AND (p.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "workspace_insert_prescription_blocks" ON "public"."prescription_blocks" FOR INSERT TO authenticated
  WITH CHECK ((EXISTS ( SELECT 1
   FROM prescriptions p
  WHERE ((p.id = prescription_blocks.prescription_id) AND (p.workspace_id IS NOT NULL) AND (p.workspace_id = prescription_blocks.workspace_id) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "workspace_select_prescription_blocks" ON "public"."prescription_blocks" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM prescriptions p
  WHERE ((p.id = prescription_blocks.prescription_id) AND (p.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "workspace_update_prescription_blocks" ON "public"."prescription_blocks" FOR UPDATE TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM prescriptions p
  WHERE ((p.id = prescription_blocks.prescription_id) AND (p.workspace_id IS NOT NULL) AND can_manage_workspace_clinical(p.workspace_id)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM prescriptions p
  WHERE ((p.id = prescription_blocks.prescription_id) AND (p.workspace_id IS NOT NULL) AND (p.workspace_id = prescription_blocks.workspace_id) AND can_manage_workspace_clinical(p.workspace_id)))));
CREATE POLICY "admin_all_prescriptions" ON "public"."prescriptions" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_delete_prescriptions" ON "public"."prescriptions" FOR DELETE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)));
CREATE POLICY "workspace_insert_prescriptions" ON "public"."prescriptions" FOR INSERT TO authenticated
  WITH CHECK (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = prescriptions.patient_id) AND (patient.workspace_id = prescriptions.workspace_id))))));
CREATE POLICY "workspace_select_prescriptions" ON "public"."prescriptions" FOR SELECT TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)));
CREATE POLICY "workspace_update_prescriptions" ON "public"."prescriptions" FOR UPDATE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id)))
  WITH CHECK (((workspace_id IS NOT NULL) AND can_manage_workspace_clinical(workspace_id) AND (EXISTS ( SELECT 1
   FROM patients patient
  WHERE ((patient.id = prescriptions.patient_id) AND (patient.workspace_id = prescriptions.workspace_id))))));
CREATE POLICY "admin_all_protocol_exams" ON "public"."protocol_exams" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "service_role_manage_public_request_rate_limits" ON "public"."public_request_rate_limits" FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);
CREATE POLICY "admin_all_ready_formulas" ON "public"."ready_formulas" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_read_ready_formulas" ON "public"."ready_formulas" FOR SELECT TO authenticated
  USING (is_active_workspace_member());
CREATE POLICY "admin_manage_site_content" ON "public"."site_content" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "public_read" ON "public"."site_content" FOR SELECT TO anon,authenticated
  USING (true);
CREATE POLICY "admin_all_smart_substitutions" ON "public"."smart_substitutions" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "admin_all_substrates" ON "public"."substrates" FOR ALL TO authenticated
  USING (is_admin_email())
  WITH CHECK (is_admin_email());
CREATE POLICY "workspace_read_substrates" ON "public"."substrates" FOR SELECT TO authenticated
  USING (is_active_workspace_member());
CREATE POLICY "workout_exercise_catalog_delete" ON "public"."workout_exercise_catalog" FOR DELETE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workout_library(workspace_id)));
CREATE POLICY "workout_exercise_catalog_insert" ON "public"."workout_exercise_catalog" FOR INSERT TO authenticated
  WITH CHECK (((workspace_id IS NOT NULL) AND (created_by = auth.uid()) AND can_manage_workout_library(workspace_id)));
CREATE POLICY "workout_exercise_catalog_read" ON "public"."workout_exercise_catalog" FOR SELECT TO authenticated
  USING (((workspace_id IS NULL) OR can_access_workout_library(workspace_id)));
CREATE POLICY "workout_exercise_catalog_update" ON "public"."workout_exercise_catalog" FOR UPDATE TO authenticated
  USING (((workspace_id IS NOT NULL) AND can_manage_workout_library(workspace_id)))
  WITH CHECK (((workspace_id IS NOT NULL) AND can_manage_workout_library(workspace_id)));
CREATE POLICY "workout_exercise_favorites_delete" ON "public"."workout_exercise_favorites" FOR DELETE TO authenticated
  USING (((user_id = auth.uid()) AND can_access_workout_library(workspace_id)));
CREATE POLICY "workout_exercise_favorites_insert" ON "public"."workout_exercise_favorites" FOR INSERT TO authenticated
  WITH CHECK (((user_id = auth.uid()) AND can_access_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM workout_exercise_catalog exercise
  WHERE ((exercise.id = workout_exercise_favorites.exercise_id) AND ((exercise.workspace_id IS NULL) OR (exercise.workspace_id = workout_exercise_favorites.workspace_id)))))));
CREATE POLICY "workout_exercise_favorites_read" ON "public"."workout_exercise_favorites" FOR SELECT TO authenticated
  USING (((user_id = auth.uid()) AND can_access_workout_library(workspace_id)));
CREATE POLICY "workout_exercise_logs_insert" ON "public"."workout_exercise_logs" FOR INSERT TO authenticated
  WITH CHECK ((EXISTS ( SELECT 1
   FROM (((workout_session_logs l
     JOIN workout_plan_exercises e ON ((e.id = workout_exercise_logs.exercise_id)))
     JOIN workout_sessions s ON (((s.id = e.session_id) AND (NOT (s.workspace_id IS DISTINCT FROM e.workspace_id)))))
     JOIN workout_plan_versions v ON (((v.id = s.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM s.workspace_id)))))
  WHERE ((l.id = workout_exercise_logs.session_log_id) AND (l.workout_session_id = s.id) AND (v.id = l.version_id) AND (e.name = workout_exercise_logs.exercise_name) AND (can_manage_clinical_patient_scope(l.patient_id, l.workspace_id) OR ((l.auth_user_id = ( SELECT auth.uid() AS uid)) AND (((l.workspace_id IS NULL) AND can_read_legacy_clinical_patient(l.patient_id)) OR (EXISTS ( SELECT 1
           FROM patient_portal_workspace_links x
          WHERE ((x.auth_user_id = ( SELECT auth.uid() AS uid)) AND (x.workspace_id = l.workspace_id) AND (x.patient_id = l.patient_id) AND (x.status = 'active'::text)))))))))));
CREATE POLICY "workout_exercise_logs_read" ON "public"."workout_exercise_logs" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM ((workout_session_logs l
     JOIN workout_plan_versions v ON (((v.id = l.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM l.workspace_id)))))
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((l.id = workout_exercise_logs.session_log_id) AND (l.patient_id = p.patient_id) AND (NOT (l.workspace_id IS DISTINCT FROM p.workspace_id)) AND (can_manage_clinical_patient_scope(p.patient_id, p.workspace_id) OR ((l.workspace_id IS NULL) AND can_read_legacy_clinical_patient(l.patient_id)) OR (EXISTS ( SELECT 1
           FROM patient_portal_workspace_links x
          WHERE ((x.auth_user_id = ( SELECT auth.uid() AS uid)) AND (x.workspace_id = l.workspace_id) AND (x.patient_id = l.patient_id) AND (x.status = 'active'::text)))))))));
CREATE POLICY "workout_exercise_presets_insert" ON "public"."workout_exercise_presets" FOR INSERT TO authenticated
  WITH CHECK (((created_by = auth.uid()) AND can_manage_workout_library(workspace_id) AND ((catalog_exercise_id IS NULL) OR (EXISTS ( SELECT 1
   FROM workout_exercise_catalog catalog_row
  WHERE ((catalog_row.id = workout_exercise_presets.catalog_exercise_id) AND ((catalog_row.workspace_id IS NULL) OR (catalog_row.workspace_id = workout_exercise_presets.workspace_id))))))));
CREATE POLICY "workout_exercise_presets_read" ON "public"."workout_exercise_presets" FOR SELECT TO authenticated
  USING (can_access_workout_library(workspace_id));
CREATE POLICY "workout_exercise_presets_update" ON "public"."workout_exercise_presets" FOR UPDATE TO authenticated
  USING (can_manage_workout_library(workspace_id))
  WITH CHECK ((can_manage_workout_library(workspace_id) AND ((catalog_exercise_id IS NULL) OR (EXISTS ( SELECT 1
   FROM workout_exercise_catalog catalog_row
  WHERE ((catalog_row.id = workout_exercise_presets.catalog_exercise_id) AND ((catalog_row.workspace_id IS NULL) OR (catalog_row.workspace_id = workout_exercise_presets.workspace_id))))))));
CREATE POLICY "workout_library_audit_read" ON "public"."workout_library_audit_logs" FOR SELECT TO authenticated
  USING (can_manage_workout_library(workspace_id));
CREATE POLICY "workout_exercises_admin" ON "public"."workout_plan_exercises" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM ((workout_sessions s
     JOIN workout_plan_versions v ON (((v.id = s.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM s.workspace_id)))))
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((s.id = workout_plan_exercises.session_id) AND (NOT (s.workspace_id IS DISTINCT FROM workout_plan_exercises.workspace_id)) AND can_manage_clinical_patient_scope(p.patient_id, p.workspace_id)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM ((workout_sessions s
     JOIN workout_plan_versions v ON (((v.id = s.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM s.workspace_id)))))
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((s.id = workout_plan_exercises.session_id) AND (NOT (s.workspace_id IS DISTINCT FROM workout_plan_exercises.workspace_id)) AND can_manage_clinical_patient_scope(p.patient_id, p.workspace_id)))));
CREATE POLICY "workout_exercises_patient_read" ON "public"."workout_plan_exercises" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM ((workout_sessions s
     JOIN workout_plan_versions v ON (((v.id = s.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM s.workspace_id)))))
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((s.id = workout_plan_exercises.session_id) AND (NOT (s.workspace_id IS DISTINCT FROM workout_plan_exercises.workspace_id)) AND (v.status = 'published'::text) AND (((p.workspace_id IS NULL) AND can_read_legacy_clinical_patient(p.patient_id)) OR (EXISTS ( SELECT 1
           FROM patient_portal_workspace_links l
          WHERE ((l.auth_user_id = ( SELECT auth.uid() AS uid)) AND (l.workspace_id = p.workspace_id) AND (l.patient_id = p.patient_id) AND (l.status = 'active'::text)))))))));
CREATE POLICY "workout_versions_admin" ON "public"."workout_plan_versions" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workout_plans p
  WHERE ((p.id = workout_plan_versions.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM workout_plan_versions.workspace_id)) AND can_manage_clinical_patient_scope(p.patient_id, p.workspace_id)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workout_plans p
  WHERE ((p.id = workout_plan_versions.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM workout_plan_versions.workspace_id)) AND can_manage_clinical_patient_scope(p.patient_id, p.workspace_id)))));
CREATE POLICY "workout_versions_patient_read" ON "public"."workout_plan_versions" FOR SELECT TO authenticated
  USING (((status = 'published'::text) AND (EXISTS ( SELECT 1
   FROM workout_plans p
  WHERE ((p.id = workout_plan_versions.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM workout_plan_versions.workspace_id)) AND (((p.workspace_id IS NULL) AND can_read_legacy_clinical_patient(p.patient_id)) OR (EXISTS ( SELECT 1
           FROM patient_portal_workspace_links l
          WHERE ((l.auth_user_id = ( SELECT auth.uid() AS uid)) AND (l.workspace_id = p.workspace_id) AND (l.patient_id = p.patient_id) AND (l.status = 'active'::text))))))))));
CREATE POLICY "workout_plans_admin" ON "public"."workout_plans" FOR ALL TO authenticated
  USING (can_manage_clinical_patient_scope(patient_id, workspace_id))
  WITH CHECK (can_manage_clinical_patient_scope(patient_id, workspace_id));
CREATE POLICY "workout_plans_patient_read" ON "public"."workout_plans" FOR SELECT TO authenticated
  USING ((((workspace_id IS NULL) AND can_read_legacy_clinical_patient(patient_id)) OR (EXISTS ( SELECT 1
   FROM patient_portal_workspace_links l
  WHERE ((l.auth_user_id = ( SELECT auth.uid() AS uid)) AND (l.workspace_id = workout_plans.workspace_id) AND (l.patient_id = workout_plans.patient_id) AND (l.status = 'active'::text))))));
CREATE POLICY "workout_preset_exercises_delete" ON "public"."workout_preset_exercises" FOR DELETE TO authenticated
  USING ((can_manage_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM (workout_preset_sessions session_row
     JOIN workout_preset_versions version_row ON (((version_row.id = session_row.version_id) AND (version_row.workspace_id = session_row.workspace_id))))
  WHERE ((session_row.id = workout_preset_exercises.session_id) AND (session_row.workspace_id = workout_preset_exercises.workspace_id) AND (version_row.status = 'draft'::text))))));
CREATE POLICY "workout_preset_exercises_insert" ON "public"."workout_preset_exercises" FOR INSERT TO authenticated
  WITH CHECK ((can_manage_workout_library(workspace_id) AND ((catalog_exercise_id IS NULL) OR (EXISTS ( SELECT 1
   FROM workout_exercise_catalog catalog_row
  WHERE ((catalog_row.id = workout_preset_exercises.catalog_exercise_id) AND ((catalog_row.workspace_id IS NULL) OR (catalog_row.workspace_id = workout_preset_exercises.workspace_id)))))) AND (EXISTS ( SELECT 1
   FROM (workout_preset_sessions session_row
     JOIN workout_preset_versions version_row ON (((version_row.id = session_row.version_id) AND (version_row.workspace_id = session_row.workspace_id))))
  WHERE ((session_row.id = workout_preset_exercises.session_id) AND (session_row.workspace_id = workout_preset_exercises.workspace_id) AND (version_row.status = 'draft'::text))))));
CREATE POLICY "workout_preset_exercises_read" ON "public"."workout_preset_exercises" FOR SELECT TO authenticated
  USING (can_access_workout_library(workspace_id));
CREATE POLICY "workout_preset_exercises_update" ON "public"."workout_preset_exercises" FOR UPDATE TO authenticated
  USING ((can_manage_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM (workout_preset_sessions session_row
     JOIN workout_preset_versions version_row ON (((version_row.id = session_row.version_id) AND (version_row.workspace_id = session_row.workspace_id))))
  WHERE ((session_row.id = workout_preset_exercises.session_id) AND (session_row.workspace_id = workout_preset_exercises.workspace_id) AND (version_row.status = 'draft'::text))))))
  WITH CHECK ((can_manage_workout_library(workspace_id) AND ((catalog_exercise_id IS NULL) OR (EXISTS ( SELECT 1
   FROM workout_exercise_catalog catalog_row
  WHERE ((catalog_row.id = workout_preset_exercises.catalog_exercise_id) AND ((catalog_row.workspace_id IS NULL) OR (catalog_row.workspace_id = workout_preset_exercises.workspace_id)))))) AND (EXISTS ( SELECT 1
   FROM (workout_preset_sessions session_row
     JOIN workout_preset_versions version_row ON (((version_row.id = session_row.version_id) AND (version_row.workspace_id = session_row.workspace_id))))
  WHERE ((session_row.id = workout_preset_exercises.session_id) AND (session_row.workspace_id = workout_preset_exercises.workspace_id) AND (version_row.status = 'draft'::text))))));
CREATE POLICY "workout_preset_favorites_delete" ON "public"."workout_preset_favorites" FOR DELETE TO authenticated
  USING (((user_id = auth.uid()) AND can_access_workout_library(workspace_id)));
CREATE POLICY "workout_preset_favorites_insert" ON "public"."workout_preset_favorites" FOR INSERT TO authenticated
  WITH CHECK (((user_id = auth.uid()) AND can_access_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM workout_presets preset
  WHERE ((preset.id = workout_preset_favorites.preset_id) AND (preset.workspace_id = workout_preset_favorites.workspace_id) AND (preset.archived_at IS NULL))))));
CREATE POLICY "workout_preset_favorites_read" ON "public"."workout_preset_favorites" FOR SELECT TO authenticated
  USING (((user_id = auth.uid()) AND can_access_workout_library(workspace_id)));
CREATE POLICY "workout_preset_sessions_delete" ON "public"."workout_preset_sessions" FOR DELETE TO authenticated
  USING ((can_manage_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM workout_preset_versions version_row
  WHERE ((version_row.id = workout_preset_sessions.version_id) AND (version_row.workspace_id = workout_preset_sessions.workspace_id) AND (version_row.status = 'draft'::text))))));
CREATE POLICY "workout_preset_sessions_insert" ON "public"."workout_preset_sessions" FOR INSERT TO authenticated
  WITH CHECK ((can_manage_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM workout_preset_versions version_row
  WHERE ((version_row.id = workout_preset_sessions.version_id) AND (version_row.workspace_id = workout_preset_sessions.workspace_id) AND (version_row.status = 'draft'::text))))));
CREATE POLICY "workout_preset_sessions_read" ON "public"."workout_preset_sessions" FOR SELECT TO authenticated
  USING (can_access_workout_library(workspace_id));
CREATE POLICY "workout_preset_sessions_update" ON "public"."workout_preset_sessions" FOR UPDATE TO authenticated
  USING ((can_manage_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM workout_preset_versions version_row
  WHERE ((version_row.id = workout_preset_sessions.version_id) AND (version_row.workspace_id = workout_preset_sessions.workspace_id) AND (version_row.status = 'draft'::text))))))
  WITH CHECK ((can_manage_workout_library(workspace_id) AND (EXISTS ( SELECT 1
   FROM workout_preset_versions version_row
  WHERE ((version_row.id = workout_preset_sessions.version_id) AND (version_row.workspace_id = workout_preset_sessions.workspace_id) AND (version_row.status = 'draft'::text))))));
CREATE POLICY "workout_preset_versions_insert" ON "public"."workout_preset_versions" FOR INSERT TO authenticated
  WITH CHECK (((created_by = auth.uid()) AND can_manage_workout_library(workspace_id)));
CREATE POLICY "workout_preset_versions_read" ON "public"."workout_preset_versions" FOR SELECT TO authenticated
  USING (can_access_workout_library(workspace_id));
CREATE POLICY "workout_preset_versions_update" ON "public"."workout_preset_versions" FOR UPDATE TO authenticated
  USING (can_manage_workout_library(workspace_id))
  WITH CHECK (can_manage_workout_library(workspace_id));
CREATE POLICY "workout_presets_insert" ON "public"."workout_presets" FOR INSERT TO authenticated
  WITH CHECK (((created_by = auth.uid()) AND can_manage_workout_library(workspace_id)));
CREATE POLICY "workout_presets_read" ON "public"."workout_presets" FOR SELECT TO authenticated
  USING (can_access_workout_library(workspace_id));
CREATE POLICY "workout_presets_update" ON "public"."workout_presets" FOR UPDATE TO authenticated
  USING (can_manage_workout_library(workspace_id))
  WITH CHECK (can_manage_workout_library(workspace_id));
CREATE POLICY "workout_logs_admin" ON "public"."workout_session_logs" FOR ALL TO authenticated
  USING (can_manage_clinical_patient_scope(patient_id, workspace_id))
  WITH CHECK (can_manage_clinical_patient_scope(patient_id, workspace_id));
CREATE POLICY "workout_logs_patient_insert" ON "public"."workout_session_logs" FOR INSERT TO authenticated
  WITH CHECK (((auth_user_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM ((workout_plan_versions v
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
     JOIN workout_sessions s ON (((s.version_id = v.id) AND (s.id = workout_session_logs.workout_session_id) AND (NOT (s.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((v.id = s.version_id) AND (v.status = 'published'::text) AND (p.patient_id = workout_session_logs.patient_id) AND (NOT (p.workspace_id IS DISTINCT FROM workout_session_logs.workspace_id)) AND (((p.workspace_id IS NULL) AND can_read_legacy_clinical_patient(p.patient_id)) OR (EXISTS ( SELECT 1
           FROM patient_portal_workspace_links l
          WHERE ((l.auth_user_id = ( SELECT auth.uid() AS uid)) AND (l.workspace_id = p.workspace_id) AND (l.patient_id = p.patient_id) AND (l.status = 'active'::text))))))))));
CREATE POLICY "workout_logs_patient_read" ON "public"."workout_session_logs" FOR SELECT TO authenticated
  USING ((((workspace_id IS NULL) AND can_read_legacy_clinical_patient(patient_id)) OR (EXISTS ( SELECT 1
   FROM patient_portal_workspace_links l
  WHERE ((l.auth_user_id = ( SELECT auth.uid() AS uid)) AND (l.workspace_id = workout_session_logs.workspace_id) AND (l.patient_id = workout_session_logs.patient_id) AND (l.status = 'active'::text))))));
CREATE POLICY "workout_sessions_admin" ON "public"."workout_sessions" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM (workout_plan_versions v
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((v.id = workout_sessions.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM workout_sessions.workspace_id)) AND can_manage_clinical_patient_scope(p.patient_id, p.workspace_id)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM (workout_plan_versions v
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((v.id = workout_sessions.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM workout_sessions.workspace_id)) AND can_manage_clinical_patient_scope(p.patient_id, p.workspace_id)))));
CREATE POLICY "workout_sessions_patient_read" ON "public"."workout_sessions" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM (workout_plan_versions v
     JOIN workout_plans p ON (((p.id = v.workout_plan_id) AND (NOT (p.workspace_id IS DISTINCT FROM v.workspace_id)))))
  WHERE ((v.id = workout_sessions.version_id) AND (NOT (v.workspace_id IS DISTINCT FROM workout_sessions.workspace_id)) AND (v.status = 'published'::text) AND (((p.workspace_id IS NULL) AND can_read_legacy_clinical_patient(p.patient_id)) OR (EXISTS ( SELECT 1
           FROM patient_portal_workspace_links l
          WHERE ((l.auth_user_id = ( SELECT auth.uid() AS uid)) AND (l.workspace_id = p.workspace_id) AND (l.patient_id = p.patient_id) AND (l.status = 'active'::text)))))))));
CREATE POLICY "booking_availability_member_all" ON "public"."workspace_booking_availability" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_availability.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_availability.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))));
CREATE POLICY "blocked_dates_member_all" ON "public"."workspace_booking_blocked_dates" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_blocked_dates.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_blocked_dates.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))));
CREATE POLICY "booking_services_member_all" ON "public"."workspace_booking_services" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_services.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_services.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))));
CREATE POLICY "booking_settings_member_all" ON "public"."workspace_booking_settings" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_settings.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_booking_settings.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))));
CREATE POLICY "bookings_member_all" ON "public"."workspace_bookings" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_bookings.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_bookings.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))));
CREATE POLICY "wc_member" ON "public"."workspace_consultations" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_consultations.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_consultations.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))));
CREATE POLICY "wdr_member" ON "public"."workspace_dietary_recalls" FOR ALL TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_dietary_recalls.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_dietary_recalls.workspace_id) AND (wm.user_id = auth.uid()) AND (wm.status = 'active'::text)))));
CREATE POLICY "workspace_members_select_self" ON "public"."workspace_members" FOR SELECT TO authenticated
  USING ((user_id = ( SELECT auth.uid() AS uid)));
CREATE POLICY "workspace_subscriptions_select_member" ON "public"."workspace_subscriptions" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members wm
  WHERE ((wm.workspace_id = workspace_subscriptions.workspace_id) AND (wm.user_id = ( SELECT auth.uid() AS uid)) AND (wm.status = 'active'::text)))));
CREATE POLICY "wte_clinical_delete" ON "public"."workspace_training_exercises" FOR DELETE TO authenticated
  USING (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "wte_clinical_insert" ON "public"."workspace_training_exercises" FOR INSERT TO authenticated
  WITH CHECK (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "wte_clinical_select" ON "public"."workspace_training_exercises" FOR SELECT TO authenticated
  USING (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "wte_clinical_update" ON "public"."workspace_training_exercises" FOR UPDATE TO authenticated
  USING (can_manage_workspace_clinical(workspace_id))
  WITH CHECK (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "wtp_clinical_delete" ON "public"."workspace_training_plans" FOR DELETE TO authenticated
  USING (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "wtp_clinical_insert" ON "public"."workspace_training_plans" FOR INSERT TO authenticated
  WITH CHECK (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "wtp_clinical_select" ON "public"."workspace_training_plans" FOR SELECT TO authenticated
  USING (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "wtp_clinical_update" ON "public"."workspace_training_plans" FOR UPDATE TO authenticated
  USING (can_manage_workspace_clinical(workspace_id))
  WITH CHECK (can_manage_workspace_clinical(workspace_id));
CREATE POLICY "workspaces_select_active_member" ON "public"."workspaces" FOR SELECT TO authenticated
  USING ((EXISTS ( SELECT 1
   FROM workspace_members member
  WHERE ((member.workspace_id = workspaces.id) AND (member.user_id = ( SELECT auth.uid() AS uid)) AND (member.status = 'active'::text)))));

-- ================================================================
-- GRANTS
-- ================================================================
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."admin_emails" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."admin_emails" TO service_role;
GRANT INSERT, SELECT, UPDATE ON "public"."anamnesis" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."anamnesis" TO service_role;
GRANT SELECT ON "public"."availability_slots" TO anon;
GRANT DELETE, INSERT, SELECT ON "public"."availability_slots" TO authenticated;
GRANT MAINTAIN, SELECT ON "public"."blog_posts" TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."blog_posts" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."blog_posts" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."bookings" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."bookings" TO service_role;
GRANT SELECT ON "public"."catalog_alias_audit_logs" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."catalog_alias_audit_logs" TO service_role;
GRANT INSERT, SELECT, UPDATE ON "public"."consultation_payment_intents" TO service_role;
GRANT INSERT, SELECT ON "public"."consultation_provider_observations" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."consultation_records" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."consultation_records" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."diet_template_foods" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."diet_template_foods" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."diet_template_meals" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."diet_template_meals" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."diet_templates" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."diet_templates" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."exam_protocols" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."exam_protocols" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."exams_catalog" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."exams_catalog" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."foods" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."foods" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."formula_items" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."formula_items" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."global_exam_protocols" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."global_exam_protocols" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."global_exams_catalog" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."global_exams_catalog" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."global_protocol_items" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."global_protocol_items" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."lab_exams" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."lab_exams" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."lab_results" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."lab_results" TO service_role;
GRANT DELETE, SELECT ON "public"."leads" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."master_foods" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."master_foods" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."meal_foods" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."meal_foods" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."meal_plans" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."meal_plans" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."meal_preset_foods" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."meal_preset_foods" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."meal_presets" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."meal_presets" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."meals" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."meals" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."measurements" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."measurements" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."patient_audit_logs" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_audit_logs" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_exam_request_items" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_exam_request_items" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_exam_requests" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_exam_requests" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_exam_results" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_exam_results" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_photos" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_photos" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_portal_accounts" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_portal_accounts" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_portal_settings" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_portal_settings" TO service_role;
GRANT SELECT ON "public"."patient_portal_workspace_links" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_reports" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patient_reports" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."patients" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."patients" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."prescription_block_items" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."prescription_block_items" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."prescription_blocks" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."prescription_blocks" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."prescriptions" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."prescriptions" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."protocol_exams" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."protocol_exams" TO service_role;
GRANT INSERT, SELECT, UPDATE ON "public"."public_booking_checkout_capabilities" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."public_request_rate_limits" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."ready_formulas" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."ready_formulas" TO service_role;
GRANT MAINTAIN, SELECT ON "public"."site_content" TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."site_content" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."site_content" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."smart_substitutions" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."smart_substitutions" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."substrates" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."substrates" TO service_role;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."workout_exercise_catalog" TO authenticated;
GRANT DELETE, INSERT, SELECT ON "public"."workout_exercise_favorites" TO authenticated;
GRANT INSERT, SELECT ON "public"."workout_exercise_logs" TO authenticated;
GRANT INSERT, SELECT, UPDATE ON "public"."workout_exercise_presets" TO authenticated;
GRANT SELECT ON "public"."workout_library_audit_logs" TO authenticated;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."workout_plan_exercises" TO authenticated;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."workout_plan_versions" TO authenticated;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."workout_plans" TO authenticated;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."workout_preset_exercises" TO authenticated;
GRANT DELETE, INSERT, SELECT ON "public"."workout_preset_favorites" TO authenticated;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."workout_preset_sessions" TO authenticated;
GRANT INSERT, SELECT, UPDATE ON "public"."workout_preset_versions" TO authenticated;
GRANT INSERT, SELECT, UPDATE ON "public"."workout_presets" TO authenticated;
GRANT INSERT, SELECT ON "public"."workout_session_logs" TO authenticated;
GRANT DELETE, INSERT, SELECT, UPDATE ON "public"."workout_sessions" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_availability" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_availability" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_blocked_dates" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_blocked_dates" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_services" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_services" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_settings" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_booking_settings" TO service_role;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_bookings" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_bookings" TO service_role;
GRANT MAINTAIN, SELECT ON "public"."workspace_consultations" TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_consultations" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_consultations" TO service_role;
GRANT MAINTAIN, SELECT ON "public"."workspace_dietary_recalls" TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_dietary_recalls" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_dietary_recalls" TO service_role;
GRANT SELECT ON "public"."workspace_members" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_members" TO service_role;
GRANT SELECT ON "public"."workspace_subscriptions" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_subscriptions" TO service_role;
GRANT MAINTAIN, SELECT ON "public"."workspace_training_exercises" TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_training_exercises" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_training_exercises" TO service_role;
GRANT MAINTAIN, SELECT ON "public"."workspace_training_plans" TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_training_plans" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspace_training_plans" TO service_role;
GRANT SELECT ON "public"."workspaces" TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON "public"."workspaces" TO service_role;

-- ================================================================
-- CONTAGENS (banco fonte qwwltjaoftnsuvpgrsmm):
--   sequences             : 61
--   enums                 : 0
--   tables_private        : 2
--   tables_public         : 85
--   seq_owned_by          : 39
--   indexes               : 142
--   functions             : 111
--   triggers              : 41
--   foreign_keys          : 123
--   rls_tables            : 87
--   policies              : 183
--   grants                : 137
-- ================================================================