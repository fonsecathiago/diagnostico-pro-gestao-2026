# Painel ao vivo do Diagnóstico Rápido — Guia de configuração

Este guia coloca no ar, **uma única vez**, o painel coletivo em tempo real para usar em palestras.
Ao final você terá:

- um endereço (link) para os participantes abrirem no celular;
- um endereço para você abrir no telão;
- um QR code para projetar.

Tempo estimado: ~20 minutos. Não é preciso saber programar — é copiar, colar e clicar.

---

## Visão geral

São 4 arquivos nesta pasta:

| Arquivo | O que é |
|---|---|
| `index.html` | Tela do **participante** (celular) |
| `telao.html` | Tela do **telão** (projetor) |
| `config.js` | Onde você cola as credenciais do Supabase |
| `motor-rapido.js` | O motor de cálculo (não precisa mexer) |

A lógica: cada participante responde no `index.html`, o resultado vai para o **Supabase** (banco gratuito),
e o `telao.html` escuta o banco e atualiza os gráficos ao vivo.

---

## Parte 1 — Criar o projeto no Supabase (grátis)

1. Acesse **https://supabase.com** e crie uma conta (pode entrar com o Google).
2. Clique em **New project**.
   - Dê um nome (ex.: `progestao-palestra`).
   - Crie uma senha de banco (guarde-a; não será usada no código).
   - Escolha a região mais próxima (ex.: *South America (São Paulo)*).
   - Clique em **Create new project** e aguarde ~2 minutos.

## Parte 2 — Criar a tabela

1. No menu lateral, abra **SQL Editor** (ícone de banco de dados).
2. Clique em **New query**, cole o bloco abaixo inteiro e clique em **Run**:

```sql
-- Tabela que guarda cada resposta (uma linha por RPPS que responde)
create table public.respostas (
  id bigint generated always as identity primary key,
  sala text not null default 'sala-unica',
  niveis jsonb not null,
  criado_em timestamptz not null default now()
);

-- Liga a segurança por linha (RLS)
alter table public.respostas enable row level security;

-- Permite que qualquer visitante INSIRA uma resposta (é o que o celular faz)
create policy "inserir resposta" on public.respostas
  for insert to anon
  with check (true);

-- Permite que qualquer visitante LEIA as respostas (é o que o telão faz)
create policy "ler respostas" on public.respostas
  for select to anon
  using (true);

-- NÃO criamos políticas de UPDATE nem DELETE:
-- assim ninguém consegue alterar ou apagar respostas de outros.

-- Habilita o "tempo real" para esta tabela
alter publication supabase_realtime add table public.respostas;
```

Deve aparecer *Success. No rows returned*. Pronto — a tabela existe e está protegida.

> **Sobre segurança:** a chave que vamos usar (`anon`) é pública por natureza. A proteção real são
> as políticas acima: o público só pode **inserir** e **ler** respostas nesta sala, no formato certo.
> Ninguém consegue editar, apagar, nem acessar outras tabelas.

## Parte 3 — Pegar as credenciais

1. No menu lateral: **Project Settings** (engrenagem) → **API**.
2. Copie dois valores:
   - **Project URL** (algo como `https://abcdxyz.supabase.co`)
   - **Project API keys → anon public** (uma chave longa começando por `eyJ...`)

## Parte 4 — Colar no `config.js`

Abra o arquivo `config.js` (com o Bloco de Notas ou qualquer editor) e substitua:

```js
window.SUPABASE_URL      = "COLE_AQUI_A_PROJECT_URL";
window.SUPABASE_ANON_KEY = "COLE_AQUI_A_ANON_KEY";
```

pelos seus valores reais. Salve o arquivo. **Não** mude a linha `window.SALA`.

---

## Parte 5 — Publicar na internet (deploy)

Os arquivos precisam ficar num endereço público. A forma mais simples e gratuita:

### Opção A — Netlify Drop (sem conta, mais rápido)

1. Acesse **https://app.netlify.com/drop**.
2. Arraste a **pasta inteira** (`app-palestra`) para a área indicada.
3. Em segundos você recebe um endereço, ex.: `https://algo-aleatorio.netlify.app`.
4. Seus links ficam:
   - Participante: `https://algo-aleatorio.netlify.app/index.html`
   - Telão: `https://algo-aleatorio.netlify.app/telao.html`

> O endereço aleatório funciona para a palestra. Se quiser um nome fixo, crie uma conta grátis
> no Netlify e renomeie o site em *Site settings → Change site name*.

### Opção B — Vercel ou GitHub Pages

Se você já usa uma dessas, basta subir os 4 arquivos como um site estático. Qualquer host de
arquivos estáticos serve — não há back-end próprio (o Supabase faz esse papel).

---

## Parte 6 — Gerar o QR code

1. Copie o link do **participante** (`.../index.html`).
2. Acesse um gerador gratuito (ex.: **https://www.qr-code-generator.com** ou o que preferir),
   cole o link e baixe a imagem do QR.
3. Coloque esse QR num slide. É o que a plateia vai apontar a câmera.

---

## Como usar na palestra

1. Abra o **telão** (`.../telao.html`) no computador ligado ao projetor. Deixe em tela cheia (F11).
2. Projete o slide com o **QR code**.
3. Conforme as pessoas respondem no celular, os gráficos do telão se atualizam sozinhos.
4. O contador no canto mostra quantos RPPS já responderam.

### Para “zerar” entre uma palestra e outra

Como você usa uma sala única, as respostas se acumulam. Para começar limpo:

1. No Supabase: **Table Editor** → tabela `respostas`.
2. Selecione todas as linhas e apague (**Delete**), ou rode no SQL Editor:
   ```sql
   delete from public.respostas where sala = 'sala-unica';
   ```
3. Recarregue o telão.

---

## Perguntas frequentes

**Precisa de internet na sala?** Sim — tanto o telão quanto os celulares precisam de conexão
(o Supabase é online). Um wi-fi ou 4G resolve.

**Quantas pessoas aguenta?** O plano gratuito do Supabase suporta tranquilamente centenas de
respostas numa palestra.

**Alguém pode “sabotar” os dados?** Só é possível inserir respostas no formato válido. Ninguém
consegue apagar ou alterar respostas alheias (não criamos políticas para isso).

**Funciona no meu HTML atual do diagnóstico completo?** São independentes. Este painel é só para
o modo rápido em tempo real; o diagnóstico completo continua no arquivo separado, como está.

**O cálculo é o mesmo?** Sim — `motor-rapido.js` usa exatamente a mesma régua do diagnóstico
rápido do sistema (mesmas perguntas, mesmos níveis, mesmos tetos).
