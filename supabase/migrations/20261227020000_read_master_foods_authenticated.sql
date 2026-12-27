-- O catálogo de alimentos só tinha a política do administrador, então os
-- profissionais logados recebiam zero linhas (busca e tela Alimentos vazias).
--
-- Libera somente a leitura. Incluir, alterar e excluir continuam restritos a
-- admin_all_master_foods, e anon segue sem acesso.
DROP POLICY IF EXISTS "authenticated_read_master_foods" ON public.master_foods;
CREATE POLICY "authenticated_read_master_foods" ON public.master_foods
  FOR SELECT TO authenticated USING (true);
