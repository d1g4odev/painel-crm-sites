# Mudanças

Todas as versões abaixo são de 2026-11-26.

## 0.7: Repositório organizado

- Pastas por assunto: `supabase/exemplo/` e `supabase/demo-publica/`, `docs/instalacao/`, `docs/imagens/`, `docs/design-fonte/`, `scripts/previa/`, `scripts/docs/`, `scripts/demo-publica/`.
- README mais curto, com começo rápido e links; documentação dividida em `docs/` (arquitetura com diagramas, segurança, IA, personalizar, limites e perguntas).
- `CONTRIBUTING.md` e `SECURITY.md` em `.github/`, este `CHANGELOG.md` e o `llms.txt` em `docs/`, `.claude/CLAUDE.md` importando o `AGENTS.md`: na raiz ficam só os arquivos que as ferramentas exigem.
- README compacto com galeria em grade; descrições longas em `docs/recursos.md`.
- `.editorconfig`, modelos de issue e PR, CI com lint, links e build.

## 0.6: Assistente com mascote e repositório pronto para IA

- Robô do assistente com poses, botão flutuante, saudação e nome configurável (migration 0009).
- Cartões de IA e do conector redesenhados.
- `llms.txt`, `llms-full.txt`, roteiro de instalação para IA e `npm run verificar`.

## 0.5: Painel inteligente

- Assistente de IA com a chave do dono (Claude, ChatGPT, Gemini, DeepSeek, OpenRouter), guardada no Vault.
- Ferramentas só de leitura e propostas que você confirma.
- Conector MCP para Claude, ChatGPT e Cursor (migration 0008).

## 0.4: Demonstração pública

- Modo demonstração com login anônimo, capa, limites e volta ao exemplo a cada hora.
- Pop-up de boas-vindas e créditos.
- Trava extra contra conta anônima virar dona (migration 0007).

## 0.3: Capa e revisão final

- Nova capa da prévia e revisão de lançamento.

## 0.2: Movimento e visual

- Animações (GSAP e Motion), ícones 3D e de traço animados, textura, gráficos próprios em SVG.
- Cena 3D da saúde dos sites e README com imagens.

## 0.1: Primeira versão

- Clientes, sites com monitoramento a cada 5 minutos (pg_cron, pg_net e Edge Function), mensalidades e cobranças, funil de vendas, configurações da marca, exportação e 2FA.
- RLS em todas as tabelas e um dono só (migrations 0001 a 0006).
