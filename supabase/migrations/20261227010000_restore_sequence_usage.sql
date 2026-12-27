-- A cópia do banco para o servidor próprio perdeu a permissão de uso das
-- sequências de id. Sem ela, gravar em tabelas com id "serial" (consultas,
-- recordatórios, treinos) falha com "permission denied for sequence" (42501),
-- que o app mostrava como MIGRATION_PENDING.
--
-- Visitantes sem login (anon) não recebem nada. O acesso às tabelas e as
-- políticas de linha continuam iguais.
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated, service_role;
