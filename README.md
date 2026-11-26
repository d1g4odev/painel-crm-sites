<p align="center">
  <img src="docs/imagens/capa.png" alt="Painel de gestão para quem vende sites" width="100%">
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
e depois siga o docs/instalacao/com-ia.md) e me guie, passo a passo, para colocar
este painel no ar com a minha marca. Eu sou iniciante: me diga exatamente onde
clicar, espere eu confirmar cada passo e confira se deu certo antes de seguir.
Nunca me peça para colar senhas ou chaves secretas aqui no chat.
```

A IA encontra no repositório um roteiro feito para ela ([`docs/instalacao/com-ia.md`](docs/instalacao/com-ia.md)), com o que só você pode fazer (criar contas, clicar nos painéis), as checagens de cada passo e os erros mais comuns. Se ela tiver terminal (Claude Code, Cursor), pode rodar os comandos e conferir tudo com `npm run verificar`.

Prefere fazer sozinho? O passo a passo completo está logo abaixo.

> **Quer só olhar antes?** Abra a pasta `previa/` e dê dois cliques em `index.html`. São cópias das telas reais, com dados fictícios. Nada é salvo.

<p align="center">
  <img src="docs/imagens/demo.webp" alt="Animação mostrando a visão geral, os ícones animados e a cena 3D da saúde dos sites" width="100%">
</p>

## O que tem

### Visão geral
Receita recorrente (MRR), quanto falta receber no mês, o que já entrou, o que está atrasado, receita dos últimos 12 meses, a rosca do mês (pago, a vencer e atrasado), a lista do que **pede atenção** (site caiu, cobrança atrasada, domínio vencendo, cliente para retornar) e os próximos vencimentos dia a dia, com o botão de cobrar no WhatsApp ao lado.

| Claro | Escuro |
|---|---|
| ![Visão geral no tema claro](docs/imagens/telas/visao-geral-claro.webp) | ![Visão geral no tema escuro](docs/imagens/telas/visao-geral-escuro.webp) |

### Saúde dos sites, em 3D
Cada site vira uma coluna numa cena 3D (Three.js): a altura é o tempo de resposta e a cor é o status. Ela gira devagar; ao passar o mouse você vê o site e, clicando, abre o detalhe. Embaixo, a lista com disponibilidade em 24 h, 7 e 30 dias e as últimas checagens. **O painel testa todos os sites a cada 5 minutos sozinho**, sem você ter servidor, e pode avisar no Telegram quando um cai.

| Sites | Detalhe de um site |
|---|---|
| ![Saúde dos sites em 3D](docs/imagens/telas/sites-escuro.webp) | ![Detalhe com tempo de resposta e incidentes](docs/imagens/telas/site-detalhe-escuro.webp) |

Sem placa de vídeo compatível, com "reduzir movimento" ligado ou na prévia estática, aparece uma versão desenhada (isométrica), sem perder nada.

### Financeiro
A mensalidade de cada cliente vira cobrança **todo mês, sozinha e nunca em dobro**. Marque como pago com data e forma (Pix, cartão, boleto, dinheiro, transferência), crie cobranças avulsas (implantação, extras) e use o **Cobrar**, que abre o WhatsApp do cliente com a mensagem pronta. Gráficos de fluxo de caixa (previsto x recebido) e da evolução do MRR, e uma agenda em calendário.

| Cobranças e gráficos | Agenda do mês |
|---|---|
| ![Financeiro](docs/imagens/telas/financeiro-claro.webp) | ![Agenda de recebimentos](docs/imagens/telas/agenda-claro.webp) |

### Clientes e vendas
Ficha do cliente com sites, mensalidade, histórico de cobranças e linha do tempo de anotações. Distribuição de quanto cada cliente paga. Funil de vendas em quadro (arrasta no computador, troca por menu no celular), com conversão por etapa, valor das propostas, data para retornar e **converter em cliente** com um clique.

| Clientes | Funil de vendas |
|---|---|
| ![Lista de clientes](docs/imagens/telas/clientes-claro.webp) | ![Quadro do funil](docs/imagens/telas/vendas-claro.webp) |

### No celular
Feito primeiro para o celular: barra de navegação embaixo, botões de 44 px e nada de rolar para o lado.

![Três telas no celular](docs/imagens/telas/celular.webp)

### Sua marca, em um minuto
Em **Configurações**: nome, logo, sua foto, cor principal (o painel muda enquanto você escolhe), WhatsApp, chave Pix e o texto da mensagem de cobrança com prévia de como o cliente recebe. Ali também ficam a verificação em duas etapas e a exportação dos dados (JSON e planilhas).

![Configurações](docs/imagens/telas/configuracoes-claro.webp)

### Painel inteligente (IA)

![Assistente respondendo quem está devendo, com a mensagem de cobrança pronta](docs/imagens/telas/assistente-claro.webp)

- **Um robô que conversa com você:** o botão flutuante no canto da tela abre o chat. Ele acena, pensa enquanto consulta e comemora quando você confirma um pagamento. Dê o nome que quiser em Configurações (Bia, Max...).
- **Pergunte em português:** "quem está me devendo?", "algum site caiu?", "me dá um resumo do mês". O assistente consulta clientes, cobranças, sites, quedas, funil e a evolução do MRR e responde com os números do seu painel. Abre pelo robô no canto da tela, pelo menu (ou `Ctrl/Cmd + J`): gaveta lateral no computador, tela cheia no celular.
- **Ele não mexe em nada sozinho.** Quando faz sentido agir, ele prepara: a mensagem de cobrança com o botão do WhatsApp, ou um cartão "Confirmar pagamento" / "Criar cobrança". Só grava quando **você** clica.
- **Use a sua própria chave** (Claude, ChatGPT, Gemini, DeepSeek ou OpenRouter). Você paga direto ao provedor, só o que usar. A chave fica cifrada no banco e não volta para a tela.
- **Conecte no app de IA que você já usa.** Em Configurações, gere um código e ligue o painel ao Claude, ao Claude Code, ao ChatGPT ou ao Cursor (protocolo MCP). Por lá, a IA só **lê**.

Como ligar e como a chave é protegida: [Inteligência artificial](docs/ia.md).

### Detalhes que fazem diferença
- **Ícones 3D vivos:** flutuam devagar, um brilho passa por eles e, com o mouse em cima do cartão, inclinam na direção do cursor e fazem um movimento próprio (as moedas balançam, o sino badala, a ampulheta inclina, o foguete sobe, a engrenagem dá um quarto de volta).
- **Ícones de traço animados** no menu e nos botões: a casa pula o telhado, o globo gira, o cartão escorrega da carteira, as colunas do funil mudam de altura, a engrenagem gira 90 graus, a seta de baixar desce.
- **Entradas suaves e números que contam** até o valor quando a tela abre. Tudo respeita o "reduzir movimento" do sistema: com ele ligado, nada se mexe.
- **Tema claro e escuro**, fundo com textura discreta e gráficos com dica ao passar o mouse (e tabela escondida para leitores de tela).

**Tecnologia:** Next.js 16 (App Router, TypeScript), React 19, Tailwind CSS 4, Supabase (Postgres, login, arquivos, Edge Functions e pg_cron), GSAP, Motion, Three.js (react-three-fiber), Vercel AI SDK e MCP, com hospedagem na Vercel. Funciona no plano grátis do Supabase e da Vercel.

---

## Começo rápido

Precisa de três contas grátis: [GitHub](https://github.com), [Supabase](https://supabase.com) e [Vercel](https://vercel.com). Uns 30 minutos.

1. **Supabase:** crie um projeto (região São Paulo) e rode, no SQL Editor e em ordem, os arquivos de [`supabase/migrations/`](supabase/migrations) e depois o [`supabase/seed.sql`](supabase/seed.sql).
2. **Monitoramento:** publique a função `monitorar` com Verify JWT desligado e guarde o endereço e a senha dela no cofre (duas linhas de SQL).
3. **Vercel:** clique em **Deploy** (botão lá em cima) e cole a `NEXT_PUBLIC_SUPABASE_URL` e a `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. **Nunca** a chave secreta.
4. **Primeiro acesso:** abra `/criar-conta`. A primeira conta vira a dona e o cadastro fecha. Coloque a sua marca em Configurações e ative a verificação em duas etapas.

O detalhe de cada passo, com o que conferir em cada um, está em **[Instalação passo a passo](docs/instalacao/passo-a-passo.md)**. Tem terminal? `npm run verificar` confere a instalação sem pedir segredo nenhum.

## Documentação

| | |
|---|---|
| [Instalação passo a passo](docs/instalacao/passo-a-passo.md) | Do zero ao painel no ar, com o monitoramento e o Telegram |
| [Roteiro para IA](docs/instalacao/com-ia.md) | O mesmo caminho, escrito para uma IA te guiar |
| [Rodar no computador](docs/instalacao/no-computador.md) | Supabase local, dados de exemplo e comandos |
| [Personalizar](docs/personalizar.md) | Marca, cor, mensagem, ícones 3D e animações |
| [Inteligência artificial](docs/ia.md) | Assistente, conector MCP e como a chave é protegida |
| [Segurança](docs/seguranca.md) | Um dono só, RLS, 2FA, chaves e cabeçalhos |
| [Limites e perguntas](docs/limites-e-perguntas.md) | O que o painel não faz e as dúvidas comuns |
| [Arquitetura](docs/arquitetura.md) | Pastas, fluxo dos dados e diagramas |
| [`AGENTS.md`](AGENTS.md) | Guia para IAs de código (Claude Code, Cursor, Codex) |
| [Contribuir](CONTRIBUTING.md) · [Segurança: avisar falha](SECURITY.md) · [Mudanças](CHANGELOG.md) | |

Índice completo em [`docs/`](docs/README.md). Mantém a demonstração pública? Veja [Demonstração pública](docs/demo-publica.md).

## Créditos e licença

- **Autor:** [@devjuninho](https://x.com/devjuninho).

- Código sob a **licença MIT** (arquivo [`LICENSE`](LICENSE)). Pode usar, mudar, vender e entregar a clientes.
- **Ícones 3D próprios do projeto, licença MIT**, gerados para este painel.
- **Mascote do assistente (robô)**: arte própria do projeto, licença MIT (`public/assistente/`, folha original em `docs/design-fonte/assistente/folha-robo.png`).
- Ícones de traço: desenhos próprios, alguns adaptados do **Lucide** (licença ISC, https://lucide.dev).
- Fonte **Geist** (SIL Open Font License), via pacote `geist`.
- IA: **Vercel AI SDK** (`ai` e provedores `@ai-sdk/*`, Apache-2.0), **OpenRouter provider** (Apache-2.0), **MCP TypeScript SDK** (`@modelcontextprotocol/sdk`, MIT) e **Zod** (MIT).
- Bibliotecas: **GSAP** (licença gratuita da GreenSock), **Motion** (MIT), **Three.js** e **react-three-fiber** (MIT), **Supabase** e **Next.js** (MIT/Apache).
