# Operação de segurança

Este arquivo reúne as verificações que dependem do ambiente de produção e não
devem ser substituídas por um limitador em memória no Next/Vercel.

## Antes do deploy

1. **Kiwify**: configure o webhook para enviar `x-kiwify-webhook-secret` (ou
   `x-webhook-secret`) e o mesmo valor de `KIWIFY_WEBHOOK_SECRET` no ambiente de
   produção. O endpoint não aceita mais segredo pela query string. Depois de
   confirmar o recebimento, revogue o segredo antigo.
2. **Supabase/RLS**: no SQL Editor, confirme se `xp_events` está protegido:

   ```sql
   select c.relrowsecurity
   from pg_class c
   join pg_namespace n on n.oid = c.relnamespace
   where n.nspname = 'public' and c.relname = 'xp_events';
   ```

   O resultado deve ser `true`. Se for `false`, habilite RLS e mantenha a
   escrita somente pela função `record_lesson_question_attempt`:

   ```sql
   alter table public.xp_events enable row level security;
   ```

   Confirme também que usuários não possuem policies de `INSERT`, `UPDATE` ou
   `DELETE` nessa tabela.
3. **Vercel Firewall/WAF**: crie regras de limite por IP para
   `/api/webhooks/kiwify` e `/api/access/claim`; use um limite mais permissivo
   para `/api/health`. Bloqueios devem responder `429` com `Retry-After` e
   `Cache-Control: no-store`. Para limites distribuídos dentro da aplicação,
   configure um Redis/Upstash antes de adicionar dependências.
4. **Domínios antigos**: confirme no painel da Vercel se os aliases antigos
   devem redirecionar permanentemente para `https://lary-milhas.vercel.app` ou
   ser removidos. Não faça essa alteração apenas no código, pois os aliases são
   controlados pelo projeto de hospedagem.

## Proteções implementadas nesta branch

- Materiais premium exigem claims de sessão e entitlement no servidor, além da
  proteção da API.
- O webhook valida o segredo somente por header, com comparação resistente a
  timing e limite de corpo.
- O CSP usa nonce por requisição para os scripts de hidratação de tema e idioma;
  `script-src 'unsafe-inline'` foi removido sem alterar o `style-src` usado pelo
  design atual.
- O header `X-Powered-By` foi desativado, materiais premium foram removidos do
  sitemap e o `security.txt` aponta para o domínio oficial.
- Dependências de produção do Supabase foram atualizadas; `npm audit
  --omit=dev` não reporta vulnerabilidades.

## Validação após o deploy

- Abrir uma página pública e confirmar que a resposta contém `script-src
  'nonce-...'` e não contém `script-src 'unsafe-inline'`.
- Testar tema e idioma na primeira pintura e após navegar entre páginas.
- Testar material sem sessão, com sessão sem entitlement e com entitlement.
- Enviar webhook sem header, com segredo inválido e com segredo válido; somente
  o último deve ser aceito.
- Conferir logs do WAF para garantir que os limites não bloqueiam tráfego
  legítimo.
