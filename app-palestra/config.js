/* ============================================================
   CONFIGURAÇÃO DO SUPABASE
   ------------------------------------------------------------
   Cole aqui os dois valores do seu projeto Supabase.
   Onde encontrar: painel do Supabase → Project Settings → API
     • Project URL   → cole em SUPABASE_URL
     • anon public   → cole em SUPABASE_ANON_KEY  (a chave "anon", NÃO a "service_role")

   A chave "anon" é pública por natureza — pode ficar aqui.
   A segurança vem das políticas (RLS) que você cria no banco,
   conforme o passo a passo em COMO-CONFIGURAR.md.
   ============================================================ */
window.SUPABASE_URL      = "https://ftxpxdgccjevaytedkvo.supabase.co/rest/v1/";
window.SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0eHB4ZGdjY2pldmF5dGVka3ZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc1MjkxNjQsImV4cCI6MjEwMzEwNTE2NH0.m52Pn5KFqTeSubhBXGoYoVnZokDzrUiN_fZJhUOBp_s";

/* Nome da "sala". Como você usa uma sala única, pode deixar assim.
   Se um dia quiser separar eventos, basta trocar este texto. */
window.SALA = "sala-unica";
