# Painel de gestão para quem vende sites

Um painel completo para o freelancer de sites cuidar do negócio: **clientes**, **sites no ar ou fora do ar**, **mensalidades que viram cobrança sozinhas**, **cobrança pelo WhatsApp com um clique** e **funil de vendas**. Código aberto (MIT), em português, pronto para você colocar a sua marca.

> **Quer só olhar antes?** Abra a pasta `previa/` e dê dois cliques em `index.html`. É uma cópia visual das telas reais, com dados fictícios. Nada é salvo.

![Visão geral do painel](docs/prints/visao-geral.webp)

## O que ele faz

| Tela | Para quê |
|---|---|
| **Visão geral** | Receita recorrente (MRR), quanto falta receber no mês, o que já entrou, o que está atrasado, sites no ar e fora, próximos vencimentos dia a dia, receita dos últimos 12 meses e a lista do que **pede atenção** (site caiu, cobrança atrasada, domínio vencendo, cliente para retornar). |
| **Clientes** | Cadastro com WhatsApp, e-mail, CPF/CNPJ opcional, foto ou logo e situação (ativo, pausado, cancelado). A ficha mostra os sites, a mensalidade, todas as cobranças e uma linha do tempo com anotações. |
| **Sites** | Endereço, hospedagem, domínio e quando ele vence, data de entrega e valor da implantação. **Monitoramento automático a cada 5 minutos**: no ar/fora, código HTTP, tempo de resposta, disponibilidade em 24 h, 7 e 30 dias, gráfico das últimas checagens e histórico de quedas. Botão **Testar agora**. Aviso opcional no Telegram quando um site cai. |
| **Financeiro** | Mensalidade por cliente (valor, dia do vencimento, início e fim). A cobrança de cada mês é criada sozinha, **nunca em dobro**. Marque como pago (data e forma: Pix, cartão, boleto, dinheiro, transferência), crie cobranças avulsas (implantação, extras) e use o **Cobrar no WhatsApp**, que abre a conversa com a mensagem pronta. Agenda em calendário com o valor de cada dia. |
| **Vendas** | Quadro com as etapas novo contato, em conversa, proposta enviada, fechado e perdido. Valor da proposta, data para retornar e **converter em cliente** com um clique. |
| **Configurações** | Nome do estúdio, logo, sua foto, cor principal (o tema inteiro sai dela, no claro e no escuro), WhatsApp, chave Pix, mensagem de cobrança, verificação em duas etapas (2FA) e exportação dos dados (JSON e planilhas CSV). |

| | |
|---|---|
| ![Sites no tema escuro](docs/prints/sites-escuro.webp) | ![Financeiro](docs/prints/financeiro.webp) |
| ![Funil de vendas](docs/prints/vendas.webp) | ![No celular](docs/prints/celular.webp) |

**Tecnologia:** Next.js 16 (App Router, TypeScript), React 19, Tailwind CSS 4, Supabase (banco Postgres, login e arquivos) e hospedagem na Vercel. Funciona no plano grátis dos dois.

---

## Antes de começar

Você vai precisar de três contas gratuitas:

1. **GitHub** (guarda o código): https://github.com
2. **Supabase** (banco de dados e login): https://supabase.com
3. **Vercel** (coloca o painel no ar): https://vercel.com (entre com o GitHub)

E, se for rodar no seu computador, do **Node.js 20 ou mais novo**: https://nodejs.org

Tempo total: uns 30 minutos na primeira vez.

---

## Passo 1. Criar o projeto no Supabase

1. Em https://supabase.com/dashboard clique em **New project**.
2. Dê um nome (ex.: `meu-painel`), crie uma **senha do banco** forte e guarde.
3. Em **Region**, escolha **South America (São Paulo)**.
4. Clique em **Create new project** e espere uns 2 minutos.

## Passo 2. Criar as tabelas (migrations)

As migrations são arquivos SQL que criam tudo: tabelas, regras de segurança, rotinas automáticas e a pasta de imagens.

1. No Supabase, abra **SQL Editor** (menu da esquerda) e clique em **New query**.
2. Abra no seu computador o arquivo `supabase/migrations/0001_base.sql`, copie **tudo**, cole no editor e clique em **Run**. Deve aparecer "Success".
3. Repita, **nesta ordem**, com:
   - `0002_clientes_vendas.sql`
   - `0003_sites_financeiro.sql`
   - `0004_monitoramento.sql`
   - `0005_storage.sql`
4. Por fim rode `supabase/seed.sql`.

> **Deu erro na 0004 falando de `pg_cron` ou `pg_net`?** Vá em **Database > Extensions**, procure `pg_cron` e ative. Faça o mesmo com `pg_net`. Depois rode a 0004 de novo. (Normalmente a própria migration já ativa as duas.)

**Quer estudar com dados de exemplo?** Rode também `demo/seed-exemplo.sql`. Ele cria 12 clientes, 14 sites, um ano de cobranças e um funil de vendas, tudo fictício. Só faça isso num projeto de teste. No fim do arquivo há o bloco para apagar.

## Passo 3. Ajustar o login

1. Em **Authentication > URL Configuration**, coloque em **Site URL** o endereço do painel (você só vai saber depois do Passo 4; volte aqui e ajuste). Ex.: `https://meu-painel.vercel.app`.
2. Em **Authentication > Sign In / Providers > Email**:
   - **Confirm email** ligado é o mais seguro (você confirma o seu e-mail no primeiro acesso). Se preferir entrar direto, pode desligar: o cadastro fecha sozinho depois da primeira conta, então ninguém mais consegue criar conta.
3. A verificação em duas etapas (app autenticador) já vem liberada no Supabase. Você ativa dentro do painel, em Configurações.

## Passo 4. Colocar no ar na Vercel

### Jeito rápido (botão)

Primeiro suba este código para um repositório seu no GitHub (pode ser privado). Depois troque `SEU-USUARIO` no link abaixo pelo seu usuário do GitHub e abra o link:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSEU-USUARIO%2Fpainel-crm-modelo&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY&envDescription=Endere%C3%A7o%20e%20chave%20public%C3%A1vel%20do%20seu%20projeto%20Supabase&envLink=https%3A%2F%2Fsupabase.com%2Fdashboard%2Fproject%2F_%2Fsettings%2Fapi-keys&project-name=meu-painel)

```
https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSEU-USUARIO%2Fpainel-crm-modelo&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY&project-name=meu-painel
```

A Vercel vai pedir duas variáveis:

| Variável | Onde achar no Supabase |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | **Project Settings > Data API > Project URL** (ex.: `https://abcd1234.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | **Project Settings > API Keys > Publishable key** (começa com `sb_publishable_`) |

> **Nunca** use a chave secreta (`secret` / `service_role`) no painel. Ela dá acesso total ao banco. As duas variáveis acima são públicas por natureza: quem protege os dados é a segurança do banco (RLS), explicada mais abaixo.

### Jeito manual

1. Na Vercel, **Add New > Project**, escolha o repositório.
2. Em **Environment Variables**, cadastre as duas variáveis da tabela acima.
3. Clique em **Deploy**. Em 1 ou 2 minutos o painel está no ar.

O arquivo `vercel.json` já coloca o servidor em São Paulo (`gru1`), perto do Supabase.

## Passo 5. Primeiro acesso

1. Abra o endereço do painel e clique em **Crie a conta do dono** (ou acesse `/criar-conta`).
2. Cadastre o seu e-mail e uma senha.
3. Pronto: **a primeira conta vira a dona do painel e o cadastro fecha na hora**. Essa trava fica dentro do banco de dados, então não adianta tentar pela API.
4. Você cai em **Configurações**. Coloque o nome do estúdio, o logo, a sua foto e escolha a cor. O painel inteiro muda de cor na hora.
5. Ative a **verificação em duas etapas**. É o que protege o painel se alguém descobrir a sua senha.

## Passo 6. Ligar o monitoramento dos sites

O painel testa todos os sites a cada 5 minutos **sem você ter servidor**. Quem faz isso é o próprio Supabase:

```
pg_cron (relógio dentro do banco)
   a cada 5 min -> disparar_monitoramento()
                     -> pg_net faz um POST na Edge Function "monitorar"
                          -> a função abre cada site, mede o tempo, tenta de novo se falhar
                          -> grava o resultado em site_checks
                               -> um gatilho atualiza o status do site e abre/fecha o incidente
```

**Por que uma Edge Function e não só o pg_net?** O pg_net sozinho faz a requisição, mas não mede o tempo de resposta direito, não tenta de novo antes de dizer que o site caiu (evita alarme falso) e não consegue mandar o aviso do Telegram com o token guardado fora do banco. A função faz as três coisas; o pg_net só dá o "toque" a cada 5 minutos.

### 6.1 Publicar a função

**Pelo terminal (recomendado):**

```bash
npx supabase login
npx supabase link --project-ref SEU-PROJECT-REF      # o código que aparece na URL do projeto
npx supabase functions deploy monitorar --no-verify-jwt
```

**Ou pelo site:** em **Edge Functions > Deploy a new function > Via Editor**, dê o nome `monitorar`, apague o código de exemplo, cole o conteúdo de `supabase/functions/monitorar/index.ts` e publique. Depois, em **Edge Functions > monitorar > Details**, **desligue** a opção **Verify JWT** (o cron não tem login; a função confere uma senha própria, explicada abaixo).

### 6.2 Guardar o endereço e a senha no cofre (Vault)

No **SQL Editor**, rode (troque `SEU-PROJETO` pelo código do seu projeto):

```sql
select vault.create_secret('https://SEU-PROJETO.supabase.co/functions/v1/monitorar', 'monitor_url');
select vault.create_secret(encode(extensions.gen_random_bytes(24), 'hex'), 'monitor_secret');
```

A segunda linha cria uma senha aleatória e já guarda. Você não precisa copiar: o banco envia e a função confere direto no cofre.

### 6.3 Testar

```sql
select public.disparar_monitoramento();
```

Espere uns 20 segundos e abra a tela **Sites**. No topo deve aparecer "Monitoramento automático ligado". Para ver a resposta da função:

```sql
select status_code, content from net._http_response order by id desc limit 1;
-- esperado: 200 e algo como {"checados":3,"no_ar":3,"fora_do_ar":0}
```

Daí em diante o `pg_cron` chama sozinho a cada 5 minutos. Para conferir as rotinas: `select * from cron.job;`

### Rotinas automáticas que já vêm configuradas

| Nome | Quando | O que faz |
|---|---|---|
| `monitorar-sites` | a cada 5 min | Testa os sites com monitoramento ligado |
| `gerar-cobrancas` | todo dia 00h15 (Brasília) | Cria a cobrança do mês de cada mensalidade ativa, sem repetir |
| `limpar-checagens` | todo dia 00h30 | Resume as checagens por dia, apaga as brutas com mais de 31 dias e limpa o histórico do próprio cron |

## Passo 7 (opcional). Aviso no Telegram quando um site cair

1. No Telegram, fale com **@BotFather**, mande `/newbot` e siga os passos. Ele devolve um **token** (algo como `123456:ABC...`).
2. Mande qualquer mensagem para o seu bot novo. Depois abra no navegador `https://api.telegram.org/botSEU_TOKEN/getUpdates` e procure `"chat":{"id":` . Esse número é o **chat id**.
3. Guarde os dois como **segredos da função** (nunca no banco, nunca no código):

```bash
npx supabase secrets set TELEGRAM_BOT_TOKEN=123456:ABC... TELEGRAM_CHAT_ID=987654321
```

(ou em **Edge Functions > Secrets** no site do Supabase).

Pronto. Você recebe "Fora do ar: ..." quando um site cai e "Voltou ao ar: ..., ficou fora por X min" quando ele volta. Só na mudança, nunca de 5 em 5 minutos.

---

## Personalizar

### Marca, cor e mensagem

Tudo em **Configurações**, sem mexer em código: nome, logo, foto, cor principal, WhatsApp, chave Pix e o texto da mensagem de cobrança. Na mensagem você pode usar `{nome}`, `{descricao}`, `{valor}`, `{vencimento}`, `{competencia}`, `{pix}` e `{empresa}`.

A cor escolhida vira a variável `--brand` no `<html>`. Os tons de fundo, hover, texto de destaque e gráficos são calculados a partir dela em `src/app/globals.css` (com `color-mix`), tanto no tema claro quanto no escuro.

### Trocar os ícones 3D

Os ícones 3D dos cartões ficam em `public/icones-3d/` e são todos lidos por um componente só, `src/components/Icone3D.tsx`.

- **Trocar o conjunto inteiro:** substitua os arquivos por outros com **os mesmos nomes** (`moedas.webp`, `globo.webp`, `servidor.webp`...), em **WebP, 256 x 256 px, fundo transparente**. Não precisa mudar nenhuma linha de código.
- **Trocar um ícone num lugar só:** em `Icone3D.tsx`, mude o arquivo daquele nome no mapa `ICONES_3D`.
- **Converter PNG em WebP:** qualquer conversor serve. Exemplo no terminal com o `sharp` que já vem no projeto:
  `node -e "require('sharp')('meu-icone.png').resize(256,256,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp({quality:90}).toFile('public/icones-3d/moedas.webp')"`

> **Cuidado com licença.** Os ícones deste projeto são próprios e MIT. Muitos pacotes de ícones 3D bonitos da internet (por exemplo, os do Thiings) **não permitem redistribuir** ou exigem licença paga para uso comercial. Leia a licença antes de usar num painel que você vai vender ou entregar a um cliente.

### Usar com uma IA de código

Os arquivos `CLAUDE.md` e `AGENTS.md` (mesmo conteúdo) explicam o projeto para o Claude Code, Cursor, Codex e outras. Eles trazem o mapa das pastas, as regras que não podem ser quebradas e exemplos de pedidos prontos.

---

## Rodar no seu computador

Precisa de Node.js 20+ e do Docker Desktop (para o Supabase local).

```bash
npm install
npx supabase start                   # sobe banco, login e arquivos locais (primeira vez demora)
npx supabase db reset                # aplica as migrations e o seed
psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -f demo/seed-exemplo.sql   # opcional
cp .env.example .env.local           # e preencha com os dados que o "supabase start" mostrou
npm run dev                          # http://localhost:3000
```

Para o monitoramento automático no local:

```bash
npx supabase functions serve         # deixa a função rodando
```

e no banco local:

```sql
select vault.create_secret('http://host.docker.internal:54321/functions/v1/monitorar', 'monitor_url');
select vault.create_secret(encode(extensions.gen_random_bytes(24), 'hex'), 'monitor_secret');
```

Comandos do dia a dia: `npm run dev`, `npm run lint`, `npm run build`.

---

## Segurança, em português claro

- **Um dono só.** A primeira conta criada vira admin; depois disso o banco recusa qualquer cadastro novo (gatilho `handle_new_user` em `0001_base.sql`).
- **RLS em todas as tabelas.** Cada tabela só libera leitura e escrita para `is_admin()`. Quem não está logado não lê nem escreve nada; até o acesso direto pela API é negado.
- **2FA de verdade.** Se você ativou a verificação em duas etapas, o banco só libera os dados com a sessão confirmada pelo código do celular (`aal2`). Senha vazada sozinha não basta.
- **Nada de chave secreta no navegador.** O painel usa só a chave publicável. A chave secreta existe apenas dentro da Edge Function, no servidor do Supabase.
- **Server actions conferem tudo de novo.** Toda ação começa com `assertAdmin()` e valida os campos no servidor.
- **Cabeçalhos de segurança** (CSP, HSTS, anti-iframe) em `next.config.ts`, e o painel pede para não ser indexado pelo Google.
- **Sessão de 90 dias** só quando você marca "Manter conectado"; sem isso, fechar o navegador desloga.

## Limites conhecidos

- **Fuso horário fixo em Brasília** para vencimentos e para o "hoje" (função `public.hoje()`).
- **Moeda só BRL.** O campo existe nas configurações, mas o painel não converte moedas.
- **Uma cobrança por mensalidade por mês.** A trava contra duplicidade é por mensalidade + mês (`charges_contrato_mes_unico`). Um cliente com duas mensalidades (dois sites, por exemplo) recebe duas cobranças, uma de cada.
- **Mensalidade criada com data de início no passado** gera só a cobrança do mês atual em diante. Meses anteriores, se quiser registrar, entram como cobrança avulsa.
- **Monitoramento:** cada site espera até 10 s e é testado de novo antes de contar como fora. A função testa 15 sites ao mesmo tempo; até uns 150 sites cabe com folga no tempo limite das Edge Functions. Ela checa se o site responde (código HTTP), não se o conteúdo está certo.
- **Plano grátis do Supabase** pausa projetos parados por uma semana. Use o painel com frequência ou considere o plano pago para não perder o monitoramento.
- **Sem multiusuário.** É um painel para uma pessoa (o dono). Equipe com permissões diferentes exige mudar as políticas de RLS.

## Perguntas frequentes

**Perdi o celular da verificação em duas etapas.** No Supabase, **Authentication > Users**, abra o seu usuário e remova o fator MFA. Entre com a senha e ative de novo.

**Quero passar o painel para outra pessoa (reabrir o cadastro).** Apague o usuário atual em **Authentication > Users**. Sem dono, a tela `/criar-conta` volta a funcionar para a próxima pessoa. Os dados continuam lá.

**A cobrança do mês não apareceu.** Ela só é criada para mensalidade **ativa**, de cliente **ativo**, que já tenha começado. Abrir o painel também gera (sem duplicar). Confira na ficha do cliente.

**Posso usar os dados de exemplo num cliente de verdade?** Não. `demo/seed-exemplo.sql` e a pasta `previa/` existem só para estudo.

## Estrutura de pastas

```
src/app/(painel)/        telas do painel (exigem login): visão geral, clientes, sites, financeiro, vendas, configurações
src/app/entrar|criar-conta   login e criação da conta do dono
src/app/api/exportar/    exportação JSON e CSV
src/components/          peças de interface (ui.tsx, Icone3D.tsx, formulários de cada área)
src/lib/                 regras e utilidades (format.ts, whatsapp.ts, tema.ts, monitor.ts, actions/)
src/lib/supabase/        clientes do Supabase, proxy de sessão, guarda do admin, "manter conectado"
src/proxy.ts             o "middleware" do Next 16: protege todas as páginas
supabase/migrations/     banco: 0001 base e acesso, 0002 clientes e vendas, 0003 sites e financeiro, 0004 monitoramento e cron, 0005 arquivos
supabase/functions/monitorar/   Edge Function que testa os sites
demo/seed-exemplo.sql    dados fictícios para estudar
previa/                  prévia estática (abre com dois cliques)
scripts/gerar-previa.mjs gera a prévia a partir do painel rodando
docs/prints/             imagens deste README
```

## Créditos e licença

- Código sob a **licença MIT** (arquivo `LICENSE`). Pode usar, mudar, vender e entregar a clientes.
- **Ícones 3D próprios do projeto, licença MIT**, gerados para este painel (originais em `design/icones-3d/`).
- Fonte **Geist** (SIL Open Font License), via pacote `geist`.
