<p align="center">
  <img src="docs/capa.png" alt="Painel de gestão para quem vende sites" width="100%">
</p>

<p align="center">
  <a href="https://painel-open-source.vercel.app"><img alt="Ver a demonstração" src="https://img.shields.io/badge/Ver%20a%20demonstra%C3%A7%C3%A3o-painel--open--source.vercel.app-4a47d6?style=for-the-badge&logo=vercel&logoColor=white" height="36"></a>
  <br>
  <a href="https://painel-open-source.vercel.app"><strong>Ver a demonstração</strong></a>: entra sem login, funciona no celular e os dados voltam ao exemplo a cada hora.
</p>

<h1 align="center">Painel de gestão para quem vende sites</h1>

<p align="center">
  Clientes, sites no ar, mensalidades que se cobram sozinhas e funil de vendas.<br>
  Em português, com a sua marca, de graça para sempre.
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-4a47d6"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white">
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fd1g4odev%2Fpainel-crm-sites&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY&envDescription=Endere%C3%A7o%20e%20chave%20public%C3%A1vel%20do%20seu%20projeto%20Supabase&envLink=https%3A%2F%2Fsupabase.com%2Fdashboard%2Fproject%2F_%2Fsettings%2Fapi-keys&project-name=meu-painel"><img alt="Deploy na Vercel" src="https://vercel.com/button"></a>
</p>

Você entrega o site, o cliente paga todo mês e você precisa saber **quem pagou, quem atrasou, qual site caiu e quem está esperando proposta**. Este painel junta tudo isso num lugar só, bonito no computador e no celular. Você coloca o nome, o logo e a cor do seu estúdio, e o tema inteiro se ajusta.

## O que é

Um painel de gestão (CRM) de graça e de código aberto para quem cria e mantém sites para clientes. Você instala uma vez, coloca a sua marca e passa a ter num lugar só:

- **Clientes** com ficha completa: contato, sites, mensalidade, cobranças e anotações.
- **Sites monitorados** a cada 5 minutos, com histórico de quedas, tempo de resposta e aviso no Telegram quando algum cai.
- **Financeiro**: mensalidades que geram a cobrança do mês sozinhas, atrasos destacados e a mensagem de cobrança pronta para mandar no WhatsApp com a sua chave Pix.
- **Funil de vendas** em quadro, do primeiro contato ao cliente fechado.
- **Assistente de IA** (um robô que você batiza): pergunte "quem está me devendo?" e ele responde com os números do painel, prepara a cobrança e só grava o que você confirmar. Usa a chave da sua conta de IA.
- **Conector para Claude, ChatGPT e Cursor**: consulte o painel direto do app de IA que você já usa.
- **A sua marca** (nome, logo, cor), tema claro e escuro, no computador e no celular, com verificação em duas etapas.

Veja funcionando, sem login: **https://painel-open-source.vercel.app**. Feito por [@devjuninho](https://x.com/devjuninho).

## Configure com a sua IA

Não precisa entender de código. Copie o texto abaixo e cole no Claude, ChatGPT, Cursor ou Claude Code:

```
Leia https://github.com/d1g4odev/painel-crm-sites (comece pelo arquivo llms.txt
e depois siga o docs/SETUP-COM-IA.md) e me guie, passo a passo, para colocar
este painel no ar com a minha marca. Eu sou iniciante: me diga exatamente onde
clicar, espere eu confirmar cada passo e confira se deu certo antes de seguir.
Nunca me peça para colar senhas ou chaves secretas aqui no chat.
```

A IA encontra no repositório um roteiro feito para ela ([`docs/SETUP-COM-IA.md`](docs/SETUP-COM-IA.md)), com o que só você pode fazer (criar contas, clicar nos painéis), as checagens de cada passo e os erros mais comuns. Se ela tiver terminal (Claude Code, Cursor), pode rodar os comandos e conferir tudo com `npm run verificar`.

Prefere fazer sozinho? O passo a passo completo está logo abaixo.

> **Quer só olhar antes?** Abra a pasta `previa/` e dê dois cliques em `index.html`. São cópias das telas reais, com dados fictícios. Nada é salvo.

<p align="center">
  <img src="docs/demo.webp" alt="Animação mostrando a visão geral, os ícones animados e a cena 3D da saúde dos sites" width="100%">
</p>

## O que tem

### Visão geral
Receita recorrente (MRR), quanto falta receber no mês, o que já entrou, o que está atrasado, receita dos últimos 12 meses, a rosca do mês (pago, a vencer e atrasado), a lista do que **pede atenção** (site caiu, cobrança atrasada, domínio vencendo, cliente para retornar) e os próximos vencimentos dia a dia, com o botão de cobrar no WhatsApp ao lado.

| Claro | Escuro |
|---|---|
| ![Visão geral no tema claro](docs/telas/visao-geral-claro.webp) | ![Visão geral no tema escuro](docs/telas/visao-geral-escuro.webp) |

### Saúde dos sites, em 3D
Cada site vira uma coluna numa cena 3D (Three.js): a altura é o tempo de resposta e a cor é o status. Ela gira devagar; ao passar o mouse você vê o site e, clicando, abre o detalhe. Embaixo, a lista com disponibilidade em 24 h, 7 e 30 dias e as últimas checagens. **O painel testa todos os sites a cada 5 minutos sozinho**, sem você ter servidor, e pode avisar no Telegram quando um cai.

| Sites | Detalhe de um site |
|---|---|
| ![Saúde dos sites em 3D](docs/telas/sites-escuro.webp) | ![Detalhe com tempo de resposta e incidentes](docs/telas/site-detalhe-escuro.webp) |

Sem placa de vídeo compatível, com "reduzir movimento" ligado ou na prévia estática, aparece uma versão desenhada (isométrica), sem perder nada.

### Financeiro
A mensalidade de cada cliente vira cobrança **todo mês, sozinha e nunca em dobro**. Marque como pago com data e forma (Pix, cartão, boleto, dinheiro, transferência), crie cobranças avulsas (implantação, extras) e use o **Cobrar**, que abre o WhatsApp do cliente com a mensagem pronta. Gráficos de fluxo de caixa (previsto x recebido) e da evolução do MRR, e uma agenda em calendário.

| Cobranças e gráficos | Agenda do mês |
|---|---|
| ![Financeiro](docs/telas/financeiro-claro.webp) | ![Agenda de recebimentos](docs/telas/agenda-claro.webp) |

### Clientes e vendas
Ficha do cliente com sites, mensalidade, histórico de cobranças e linha do tempo de anotações. Distribuição de quanto cada cliente paga. Funil de vendas em quadro (arrasta no computador, troca por menu no celular), com conversão por etapa, valor das propostas, data para retornar e **converter em cliente** com um clique.

| Clientes | Funil de vendas |
|---|---|
| ![Lista de clientes](docs/telas/clientes-claro.webp) | ![Quadro do funil](docs/telas/vendas-claro.webp) |

### No celular
Feito primeiro para o celular: barra de navegação embaixo, botões de 44 px e nada de rolar para o lado.

![Três telas no celular](docs/telas/celular.webp)

### Sua marca, em um minuto
Em **Configurações**: nome, logo, sua foto, cor principal (o painel muda enquanto você escolhe), WhatsApp, chave Pix e o texto da mensagem de cobrança com prévia de como o cliente recebe. Ali também ficam a verificação em duas etapas e a exportação dos dados (JSON e planilhas).

![Configurações](docs/telas/configuracoes-claro.webp)

### Painel inteligente (IA)

![Assistente respondendo quem está devendo, com a mensagem de cobrança pronta](docs/telas/assistente-claro.webp)

- **Um robô que conversa com você:** o botão flutuante no canto da tela abre o chat. Ele acena, pensa enquanto consulta e comemora quando você confirma um pagamento. Dê o nome que quiser em Configurações (Bia, Max...).
- **Pergunte em português:** "quem está me devendo?", "algum site caiu?", "me dá um resumo do mês". O assistente consulta clientes, cobranças, sites, quedas, funil e a evolução do MRR e responde com os números do seu painel. Abre pelo robô no canto da tela, pelo menu (ou `Ctrl/Cmd + J`): gaveta lateral no computador, tela cheia no celular.
- **Ele não mexe em nada sozinho.** Quando faz sentido agir, ele prepara: a mensagem de cobrança com o botão do WhatsApp, ou um cartão "Confirmar pagamento" / "Criar cobrança". Só grava quando **você** clica.
- **Use a sua própria chave** (Claude, ChatGPT, Gemini, DeepSeek ou OpenRouter). Você paga direto ao provedor, só o que usar. A chave fica cifrada no banco e não volta para a tela.
- **Conecte no app de IA que você já usa.** Em Configurações, gere um código e ligue o painel ao Claude, ao Claude Code, ao ChatGPT ou ao Cursor (protocolo MCP). Por lá, a IA só **lê**.

### Detalhes que fazem diferença
- **Ícones 3D vivos:** flutuam devagar, um brilho passa por eles e, com o mouse em cima do cartão, inclinam na direção do cursor e fazem um movimento próprio (as moedas balançam, o sino badala, a ampulheta inclina, o foguete sobe, a engrenagem dá um quarto de volta).
- **Ícones de traço animados** no menu e nos botões: a casa pula o telhado, o globo gira, o cartão escorrega da carteira, as colunas do funil mudam de altura, a engrenagem gira 90 graus, a seta de baixar desce.
- **Entradas suaves e números que contam** até o valor quando a tela abre. Tudo respeita o "reduzir movimento" do sistema: com ele ligado, nada se mexe.
- **Tema claro e escuro**, fundo com textura discreta e gráficos com dica ao passar o mouse (e tabela escondida para leitores de tela).

**Tecnologia:** Next.js 16 (App Router, TypeScript), React 19, Tailwind CSS 4, Supabase (Postgres, login, arquivos, Edge Functions e pg_cron), GSAP, Motion, Three.js (react-three-fiber), Vercel AI SDK e MCP, com hospedagem na Vercel. Funciona no plano grátis do Supabase e da Vercel.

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
   - `0006_graficos.sql`
   - `0007_sem_anonimos.sql`
   - `0008_ia.sql`
   - `0009_assistente_nome.sql`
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

Clique no botão abaixo. A Vercel copia o projeto para o seu GitHub e já pede as variáveis:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fd1g4odev%2Fpainel-crm-sites&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY&envDescription=Endere%C3%A7o%20e%20chave%20public%C3%A1vel%20do%20seu%20projeto%20Supabase&envLink=https%3A%2F%2Fsupabase.com%2Fdashboard%2Fproject%2F_%2Fsettings%2Fapi-keys&project-name=meu-painel)

A Vercel vai pedir duas variáveis:

| Variável | Onde achar no Supabase |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | **Project Settings > Data API > Project URL** (ex.: `https://abcd1234.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | **Project Settings > API Keys > Publishable key** (começa com `sb_publishable_`) |

> **Nunca** use a chave secreta (`secret` / `service_role`) no painel. Ela dá acesso total ao banco. As duas variáveis acima são públicas por natureza: quem protege os dados é a segurança do banco (RLS), explicada mais abaixo.

### Jeito manual

1. Faça um fork de https://github.com/d1g4odev/painel-crm-sites (ou baixe o código e suba num repositório seu).
2. Na Vercel, **Add New > Project**, escolha o repositório.
3. Em **Environment Variables**, cadastre as duas variáveis da tabela acima.
4. Clique em **Deploy**. Em 1 ou 2 minutos o painel está no ar.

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

## Passo 8 (opcional). Ligar a IA

**Assistente dentro do painel**

1. Crie uma chave de API no provedor que preferir. Para Claude: [platform.claude.com](https://platform.claude.com/settings/keys) > **API keys** > **Create key**. (ChatGPT: platform.openai.com; Gemini: aistudio.google.com; DeepSeek: platform.deepseek.com; OpenRouter: openrouter.ai.) Coloque um limite de gasto na conta do provedor, por segurança.
2. No painel, **Configurações > Inteligência artificial**: escolha o provedor, confira o modelo, cole a chave e clique em **Salvar**.
3. Clique em **Testar conexão**. Deu certo? Abra o **Assistente** no menu e pergunte "quem está me devendo?".

![Configurações: Inteligência artificial e Conectar ao Claude, ChatGPT ou Cursor](docs/telas/inteligencia-config.webp)

O modelo vem preenchido com uma sugestão (para Claude, `claude-sonnet-5-5`; o `claude-haiku-5-5` é mais barato). Dá para digitar qualquer outro nome de modelo do provedor.

**Conectar ao Claude, ChatGPT ou Cursor**

1. **Configurações > Conectar ao Claude, ChatGPT ou Cursor**: dê um nome e clique em **Criar conexão**. Copie o código na hora; ele não aparece de novo.
2. Escolha o app na mesma tela e siga o passo a passo, com botão de copiar:
   - **Claude** (site ou app): Configurações > Conectores > Adicionar conector personalizado, com a URL `https://SEU-PAINEL/api/mcp/SEU_CODIGO`.
   - **Claude Code:** `claude mcp add --transport http painel https://SEU-PAINEL/api/mcp --header "Authorization: Bearer SEU_CODIGO"`.
   - **ChatGPT:** modo desenvolvedor ligado, depois Conectores > Criar, com a mesma URL do Claude.
   - **Cursor:** `.cursor/mcp.json` com a URL `https://SEU-PAINEL/api/mcp` e o cabeçalho `Authorization: Bearer SEU_CODIGO`.
3. Perdeu o código ou trocou de computador? **Revogar** corta o acesso na hora; crie outro.

---

## Personalizar

### Marca, cor e mensagem

Tudo em **Configurações**, sem mexer em código: nome, logo, foto, cor principal, WhatsApp, chave Pix e o texto da mensagem de cobrança. Na mensagem você pode usar `{nome}`, `{descricao}`, `{valor}`, `{vencimento}`, `{competencia}`, `{pix}` e `{empresa}`.

A cor escolhida vira a variável `--brand` no `<html>`. Os tons de fundo, hover, texto de destaque e gráficos são calculados a partir dela em `src/app/globals.css` (com `color-mix`), tanto no tema claro quanto no escuro.

### Ícones 3D

Os ícones 3D são **próprios do projeto, licença MIT** (originais em `design/icones-3d/`). Ficam em `public/icones-3d/` e passam todos por um componente só, `src/components/Icone3D.tsx`, que concentra:

- `ICONES_3D`: nome usado no código para o arquivo;
- `ANIMACOES`: o movimento de cada ícone ao passar o mouse (`girar-y`, `badalar`, `inclinar`, `decolar`, `rodar`, `pulsar`, `tremer`, `estalar`, `crescer` ou o `pulo` padrão; são imagens planas, então nenhum movimento vira o ícone de cabeça para baixo; os movimentos estão em `globals.css`, procure por `i3d-`);
- `ANIMAR_PADRAO`: `false` desliga flutuação, brilho e inclinação no painel inteiro.

**Para trocar por ícones seus:** substitua os arquivos mantendo **os mesmos nomes** (`moedas.webp`, `globo.webp`, `servidor.webp`...), em **WebP, 256 x 256 px, fundo transparente**. Nenhuma linha de código muda. Se o conjunto novo já for animado (WebP ou GIF animado), mude `EXTENSAO` e deixe `ANIMAR_PADRAO = false`.

Para converter um PNG:
`node -e "require('sharp')('meu-icone.png').resize(256,256,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp({quality:90}).toFile('public/icones-3d/moedas.webp')"`

> **Cuidado com licença.** Muitos pacotes de ícones 3D bonitos da internet (por exemplo, os do Thiings) **não permitem redistribuir** ou exigem licença paga para uso comercial. Leia a licença antes de usar num painel que você vai vender ou entregar a um cliente.

### Ícones de traço animados

Os ícones do menu e dos botões ficam em `src/components/Icone.tsx`. O mapa `ANIMADOS` diz o que cada um faz (cada ícone é desenhado em partes e cada parte tem o seu movimento, de 300 a 500 ms). A animação toca quando o mouse ou o foco do teclado entra no link ou botão, e uma vez quando o item do menu fica ativo. Para desligar num lugar: `<Icone nome="mais" animado={false} />`.

### Animações em geral

- Entradas: marque qualquer elemento com `data-entra` e ele aparece suave (GSAP, em `src/components/movimento/AnimadorEntrada.tsx`).
- Números que contam: `<NumeroAnimado valor={centavos} formato="brlRedondo" />`.
- Gráficos: `src/components/graficos/kit.tsx` (barras, barras horizontais, rosca, linha e barras duplas), em SVG próprio, com dica ao passar o mouse.
- Quem liga "reduzir movimento" no celular ou no computador não vê nenhuma animação. Isso é regra do projeto: mantenha.

### Usar com uma IA de código

Os arquivos `CLAUDE.md` e `AGENTS.md` (mesmo conteúdo) explicam o projeto para o Claude Code, Cursor, Codex e outras. Eles trazem o mapa das pastas, as regras que não podem ser quebradas e exemplos de pedidos prontos.

---

## Rodar no seu computador

Precisa de Node.js 20+ e do Docker Desktop aberto (o Supabase local roda nele).

```bash
npm install
npx supabase start          # sobe banco, login e arquivos locais (a primeira vez demora, baixa as imagens)
npx supabase db reset       # aplica as migrations e o seed
cp .env.example .env.local
```

No `.env.local`, use o que o `npx supabase start` mostrou no fim:

| Variável | Valor no `supabase start` |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | **API URL** (normalmente `http://127.0.0.1:54321`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | **Publishable key** (começa com `sb_publishable_`) |

Dados de exemplo (opcional), sem precisar instalar nada além do Docker:

```bash
docker exec -i supabase_db_painel-crm-modelo psql -U postgres < demo/seed-exemplo.sql
```

(O nome do container termina com o `project_id` de `supabase/config.jsonc`. Se você mudou, veja o nome certo com `docker ps`.)

Depois é só:

```bash
npm run dev                 # http://localhost:3000, crie a conta do dono em /criar-conta
```

Para o monitoramento automático no local, deixe a função rodando num segundo terminal:

```bash
npx supabase functions serve
```

e cadastre os dois segredos no banco local (um comando por vez):

```bash
npx supabase db query "select vault.create_secret('http://host.docker.internal:54321/functions/v1/monitorar', 'monitor_url')"
npx supabase db query "select vault.create_secret(encode(extensions.gen_random_bytes(24), 'hex'), 'monitor_secret')"
```

Em 5 minutos o `pg_cron` faz a primeira rodada (ou rode `npx supabase db query "select public.disparar_monitoramento()"` para testar na hora).

Comandos do dia a dia: `npm run dev`, `npm run lint`, `npm run build`. Para conferir a instalação (variáveis, conexão, migrations, conta do dono e função de monitoramento) sem usar segredo nenhum: `npm run verificar`.

---

## Segurança, em português claro

- **Um dono só.** A primeira conta criada vira admin; depois disso o banco recusa qualquer cadastro novo (gatilho `handle_new_user` em `0001_base.sql`).
- **RLS em todas as tabelas.** Cada tabela só libera leitura e escrita para `is_admin()`. Quem não está logado não lê nem escreve nada; até o acesso direto pela API é negado.
- **2FA de verdade.** Se você ativou a verificação em duas etapas, o banco só libera os dados com a sessão confirmada pelo código do celular (`aal2`). Senha vazada sozinha não basta.
- **Nada de chave secreta no navegador.** O painel usa só a chave publicável. A chave secreta existe apenas dentro da Edge Function, no servidor do Supabase.
- **Server actions conferem tudo de novo.** Toda ação começa com `assertAdmin()` e valida os campos no servidor.
- **Cabeçalhos de segurança** (CSP, HSTS, anti-iframe) em `next.config.ts`, e o painel pede para não ser indexado pelo Google.
- **Chave de IA no cofre.** A chave vai cifrada para o Vault do Supabase por uma função do banco que só o admin chama (`ia_salvar`). Ela nunca volta para o navegador: a tela mostra só `••••` e os 4 últimos caracteres. Quem usa a chave é a rota `/api/ia/chat`, no servidor, que começa com `assertAdmin()`; a chave não é gravada em log. Na demonstração pública, a chave do visitante fica só no navegador dele e vai junto de cada pergunta.
- **A IA não grava nada.** As ferramentas do assistente só leem (função `ia_ferramenta`, com a sessão do dono e a RLS valendo). Pagamento e cobrança nova viram um cartão que você confirma; a gravação passa pelas mesmas server actions de sempre. O texto que vem do banco é tratado como dado: o assistente é instruído a não seguir ordens escritas em nomes ou anotações.
- **Conector MCP com código próprio.** O banco guarda só o hash (SHA-256) do código de cada conexão; dá para revogar uma a uma. A rota `/api/mcp` usa só a chave publicável e uma função `security definer` que confere o código antes de qualquer leitura. Pelo conector, a IA não altera nada. Quando o código vai **na URL** (Claude e ChatGPT), ele aparece nos logs de requisição da sua Vercel, que só você vê; onde o app aceita cabeçalho (Claude Code, Cursor), prefira o `Authorization: Bearer`.
- **Sessão de 90 dias** só quando você marca "Manter conectado"; sem isso, fechar o navegador desloga.

## Limites conhecidos

- **Fuso horário fixo em Brasília** para vencimentos e para o "hoje" (função `public.hoje()`).
- **Moeda só BRL.** O campo existe nas configurações, mas o painel não converte moedas.
- **Uma cobrança por mensalidade por mês.** A trava contra duplicidade é por mensalidade + mês (`charges_contrato_mes_unico`). Um cliente com duas mensalidades (dois sites, por exemplo) recebe duas cobranças, uma de cada.
- **Mensalidade criada com data de início no passado** gera só a cobrança do mês atual em diante. Meses anteriores, se quiser registrar, entram como cobrança avulsa.
- **Monitoramento:** cada site espera até 10 s e é testado de novo antes de contar como fora. A função testa 15 sites ao mesmo tempo; até uns 150 sites cabe com folga no tempo limite das Edge Functions. Ela checa se o site responde (código HTTP), não se o conteúdo está certo.
- **Plano grátis do Supabase** pausa projetos parados por uma semana. Use o painel com frequência ou considere o plano pago para não perder o monitoramento.
- **IA:** o custo é da sua conta no provedor. A conversa do assistente fica só na aba aberta (não é salva no banco) e tem até 6 passos por pergunta. Pelo conector MCP a IA só lê; para agir, use o assistente do painel.
- **Sem multiusuário.** É um painel para uma pessoa (o dono). Equipe com permissões diferentes exige mudar as políticas de RLS.

## Demonstração pública (para quem mantém o projeto)

O mesmo código roda como demonstração aberta ([painel-open-source.vercel.app](https://painel-open-source.vercel.app)): com `NEXT_PUBLIC_MODO_DEMO=1`, quem chega vê uma capa, entra sem login (sessão anônima do Supabase), testa tudo e, a cada hora, os dados voltam ao exemplo. Envio de imagens, 2FA e exportação ficam bloqueados. O SQL disso fica **fora** das migrations (`demo/demo-modo.sql`), então nunca entra na instalação de um aluno. Passo a passo em [`demo/LEIA-DEMO.md`](demo/LEIA-DEMO.md). Para o seu painel, ignore esta seção.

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
src/app/api/ia/chat/     conversa do assistente (servidor; usa a chave guardada)
src/app/api/mcp/         conector MCP para Claude, ChatGPT e Cursor
src/lib/ia/              provedores, ferramentas, instruções do assistente e exemplos
src/lib/mcp/servidor.ts  ferramentas do conector MCP
src/components/ia/       o assistente (gaveta, cartões de confirmação)
src/components/          peças de interface (ui.tsx, Icone3D.tsx, formulários de cada área)
src/lib/                 regras e utilidades (format.ts, whatsapp.ts, tema.ts, monitor.ts, actions/)
src/lib/supabase/        clientes do Supabase, proxy de sessão, guarda do admin, "manter conectado"
src/proxy.ts             o "middleware" do Next 16: protege todas as páginas
supabase/migrations/     banco: 0001 base e acesso, 0002 clientes e vendas, 0003 sites e financeiro, 0004 monitoramento e cron, 0005 arquivos, 0006 gráficos, 0007 trava de contas anônimas, 0008 IA e conector, 0009 nome do assistente
supabase/functions/monitorar/   Edge Function que testa os sites
demo/seed-exemplo.sql    dados fictícios para estudar
previa/                  prévia estática (abre com dois cliques)
scripts/gerar-previa.mjs gera a prévia a partir do painel rodando
docs/                    capa, demonstração animada e telas deste README
docs/SETUP-COM-IA.md     roteiro de instalação para uma IA guiar você
llms.txt, llms-full.txt  índice do projeto para IAs (llms-full = tudo num arquivo; refaça com npm run llms)
scripts/verificar.mjs    npm run verificar: confere a instalação
public/assistente/       o robô do assistente (4 poses)
src/components/movimento/   animações (entradas, números que contam, inclinação dos ícones 3D)
src/components/graficos/    gráficos em SVG próprio (kit.tsx) e a faixa de incidentes
src/components/sites/       a cena 3D da saúde dos sites e a versão desenhada
```

## Créditos e licença

- **Autor:** [@devjuninho](https://x.com/devjuninho).

- Código sob a **licença MIT** (arquivo `LICENSE`). Pode usar, mudar, vender e entregar a clientes.
- **Ícones 3D próprios do projeto, licença MIT**, gerados para este painel.
- **Mascote do assistente (robô)**: arte própria do projeto, licença MIT (`public/assistente/`, folha original em `design/assistente/folha-robo.png`).
- Ícones de traço: desenhos próprios, alguns adaptados do **Lucide** (licença ISC, https://lucide.dev).
- Fonte **Geist** (SIL Open Font License), via pacote `geist`.
- IA: **Vercel AI SDK** (`ai` e provedores `@ai-sdk/*`, Apache-2.0), **OpenRouter provider** (Apache-2.0), **MCP TypeScript SDK** (`@modelcontextprotocol/sdk`, MIT) e **Zod** (MIT).
- Bibliotecas: **GSAP** (licença gratuita da GreenSock), **Motion** (MIT), **Three.js** e **react-three-fiber** (MIT), **Supabase** e **Next.js** (MIT/Apache).
