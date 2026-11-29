---
name: cidade-inteligente-frontend
description: Constrói o frontend (React) do Projeto Integrador "Cidade Inteligente" do SENAI Roberto Mange - dashboard de sensores, ambientes, gráficos, mapa, login/cadastro, home e rodapé - cumprindo a rubrica da Prof. Mariany Morais (WCAG 2.1 AA, 10 heurísticas de Nielsen, HTML semântico, componentes reutilizáveis, React Router, consumo de API). Use SEMPRE que o usuário mencionar Projeto Integrador, Cidade Inteligente, dashboard de sensores IoT, SENAI Roberto Mange, telas de Ambientes/Sensores/Gráficos/Mapa, ou pedir para codar, revisar, corrigir acessibilidade, documentar ou entregar este projeto, mesmo sem citar a skill pelo nome.
---

# Projeto Integrador FRONTEND - Cidade Inteligente (SENAI)

Transformar a "Escola e Faculdade de Tecnologia Senai Roberto Mange" em uma Cidade Inteligente simulada: sensores, WiFi, banco de dados e apps web/mobile. Este skill cobre o **frontend web** em formato de **Dashboard**, avaliado por rubrica. Cada decisão de código deve poder ser defendida contra a rubrica (ver `references/rubrica.md`).

## Regra de ouro (leia antes de codar)

> **Todas as páginas, exceto a HOME, dependem do Back-End. Se não existe no Back-End, NÃO deve ser implementado no Front.**

Consequências práticas:
1. **Antes de criar qualquer tela/feature, peça ao usuário** a documentação da API (Swagger, README do back, coleção Postman/Insomnia) ou a lista de endpoints, métodos, payloads e formato de autenticação. Sem isso, não invente.
2. Não crie CRUD, filtros, campos ou gráficos que o back não suporte. Se o usuário pedir algo sem endpoint, avise e sugira alinhar com o back.
3. Só a **HOME** pode ter conteúdo estático/mock (apresentação + prévia dos sensores).
4. Centralize a API em um único módulo (`services/api`), com a base URL em variável de ambiente (`VITE_API_URL`), para trocar facilmente.

## Escopo obrigatório (telas)

| Tela | Rota sugerida | Requisito | Depende do Back? |
|---|---|---|---|
| Home | `/` | Atrativa, apresenta o projeto e dá **prévia dos sensores** | Não (pode ser estática) |
| Login / Cadastro | `/login`, `/cadastro` | Usuário deve fazer login/cadastro | Sim |
| Ambientes | `/ambientes` | Lista ambientes; podem ser **alterados** conforme endpoints | Sim |
| Sensores | `/sensores` | Informação direta, rápida de entender, concisa | Sim |
| Gráficos | `/graficos` | Gráficos **comparativos** com insights visuais sobre os ambientes medidos | Sim |
| Mapa | `/mapa` | Localização dos sensores | Sim |
| 404 | `*` | Página não encontrada com caminho de volta | Não |

Elementos globais, presentes em **todas** as páginas: **Barra de navegação** (header/nav) e **Rodapé** (footer). Rotas privadas (tudo menos Home, Login, Cadastro) devem redirecionar para login sem autenticação.

## Stack e arquitetura

- **React** (Vite recomendado) + **React Router** (navegação funcional entre páginas) + **hooks** (`useState`, `useEffect`, `useContext`, hooks customizados como `useFetch`/`useSensores`).
- Componentes **reutilizáveis** e pequenos. Estrutura clara de pastas (critério da rubrica):

```
src/
├── assets/            # imagens, ícones, fontes
├── components/
│   ├── layout/        # Header(Navbar), Footer, Layout, PrivateRoute
│   ├── ui/            # Button, Input, FormField, Card, Alert, Loader, Modal
│   ├── sensores/      # SensorCard, SensorList, SensorStatus
│   ├── ambientes/     # AmbienteCard, AmbienteForm
│   └── graficos/      # ChartCard, wrappers de gráfico
├── pages/             # Home, Login, Cadastro, Ambientes, Sensores, Graficos, Mapa, NotFound
├── hooks/             # useAuth, useFetch, ...
├── services/          # api.js (axios/fetch), authService, sensoresService...
├── context/           # AuthContext
├── styles/            # tokens.css (variáveis), global.css, módulos por componente
├── routes/            # AppRoutes.jsx
└── utils/
```

- Bibliotecas sugeridas (confirmar com o usuário): `react-router-dom`, `axios` (ou fetch), `recharts` ou `chart.js` (gráficos), `react-leaflet` + `leaflet` (mapa). Gráficos e mapa precisam de alternativa acessível (ver abaixo).
- **Originalidade conta** ("projetos diferentes dos colegas"): proponha identidade visual própria (paleta, tipografia, nome/logo, microinterações). Não entregue o template genérico.

## Fluxo de trabalho recomendado

1. **Levantar contexto**: API (endpoints, auth), nome/turma do aluno, preferências de identidade visual. Se faltar, perguntar de uma vez só.
2. **Definir identidade visual** (UI/UX): paleta com contraste AA, tipografia legível, escala de espaçamento, tokens CSS. Registrar as justificativas (vão para o PDF).
3. **Criar design tokens e componentes de UI** (Button, FormField, Card, Alert...) antes das páginas.
4. **Layout global** (Navbar + Footer + skip link + `<main>`), rotas e `AuthContext`.
5. **Páginas**, uma a uma, na ordem: Login/Cadastro → Ambientes → Sensores → Gráficos → Mapa → Home.
6. **Estados de interface** em toda chamada de API: carregando, sucesso, erro, vazio.
7. **Revisão** com os checklists (`references/rubrica.md`, `references/wcag-nielsen.md`). Corrigir antes de entregar.
8. **Documentação**: README + conteúdo do PDF (`references/entregaveis.md`).

## Requisitos de código por capacidade (rubrica)

### HTML semântico e acessibilidade básica
- Usar `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<h1>`-`<h6>` em ordem hierárquica (um `<h1>` por página). Evitar `<div>` onde há elemento semântico.
- `<html lang="pt-BR">` no `index.html` (WCAG 3.1.1, critério crítico). Trechos em outro idioma recebem `lang` próprio, ex.: `<span lang="en">dashboard</span>` (3.1.2).
- `<title>` único por página (atualizar ao navegar).
- **Todas** as imagens com `alt`. Informativas: descrição útil. Decorativas: `alt=""` (e `aria-hidden` em SVG decorativo). Ícones que funcionam como botão precisam de nome acessível. (1.1.1; crítico 75%, desejável 100%.)
- Comentários **consistentes e pertinentes** no código: explicar o "porquê" de cada componente/hook/decisão, em português, sem comentar o óbvio.

### Formulários (Login, Cadastro, Ambientes etc.)
- Sempre `<label htmlFor>` ligado a `<input id>`; `<button type="submit">`; usar `<form>` e `<fieldset>/<legend>` quando agrupar.
- Rótulos e instruções claros em **100%** dos formulários (3.3.2): indicar campos obrigatórios, formato esperado (ex.: "mínimo 8 caracteres") via texto visível ligado por `aria-describedby`.
- `autocomplete` correto em campos pessoais: `email`, `current-password`, `new-password`, `name`, `username` (1.3.5, AA). Usar `type` adequado (`email`, `password`).
- **Erros** (3.3.1): identificar o campo com erro, descrever em texto o problema e como corrigir; `aria-invalid="true"`, mensagem ligada por `aria-describedby`, região `role="alert"` ou foco no primeiro erro. Nunca depender só de cor (1.4.1): usar ícone + texto.
- Feedback de **sucesso e erro** para toda ação (login, salvar/alterar ambiente, falha de rede) com componente `Alert`/toast acessível (`role="status"` / `role="alert"`).

### Estilização (CSS)
- Tokens em `:root` (`--cor-primaria`, `--fonte-base`, `--espaco-2`...) com **nomes consistentes** (cores, fontes, layout).
- Classes/IDs semânticos e consistentes em 100% (ex.: BEM ou CSS Modules: `.sensor-card__valor`). Nada de `.div1`, `.box2`.
- Layout responsivo (mobile-first), com Grid/Flex. Dashboard: grade de cards, sidebar ou navbar superior.
- **Contraste mínimo AA (1.4.3)**: texto normal >= 4.5:1; texto grande (>= 24px, ou >= 18.66px negrito) >= 3:1; componentes de UI e gráficos >= 3:1 (1.4.11). Verificar cada par cor/fundo, inclusive estados hover, foco, desabilitado e dentro de gráficos.
- **Cor nunca é o único meio** (1.4.1): status de sensor = cor + ícone + texto ("Normal", "Alerta", "Crítico"); séries de gráfico = cor + padrão/marcador/legenda.
- Efeitos visuais (hover, transições) para melhorar UX, curtos (150-300ms) e respeitando `@media (prefers-reduced-motion: reduce)`.
- Indicador de **foco visível** (`:focus-visible`) com contraste, nunca `outline: none` sem substituto.

### Interação, UX/UI e teclado
- **Navegação 100% por teclado** (2.1.1): tudo acessível com Tab/Shift+Tab/Enter/Espaço/Esc; ordem de foco lógica; sem armadilha de foco; modais devolvem o foco ao fechar; **skip link** "Ir para o conteúdo" como primeiro elemento focável. Usar `<button>` e `<a>`, nunca `<div onClick>`.
- Menu de navegação indica página atual (`aria-current="page"`).
- Escolha de cores e tipografia justificada pela experiência do usuário (legibilidade, hierarquia, tom "tecnologia/cidade inteligente"). Fonte sem serifa legível, corpo >= 16px, `line-height` ~1.5. Carregar fonte com fallback.
- Seguir as **10 heurísticas de Nielsen** (ver `references/wcag-nielsen.md`) com exemplos concretos no projeto.

### React e consumo de API
- Rotas com React Router (`BrowserRouter`, `Routes`, `Route`, `Link/NavLink`, `Navigate`, rota privada, 404).
- Boas práticas: componentização, props tipadas/documentadas, hooks (incluindo customizados), `key` estáveis em listas, sem lógica de API dentro do JSX, estado mínimo e derivado quando possível, limpeza em `useEffect` (AbortController).
- **Carregamento dinâmico** dos sensores: dados vêm da API, com *loading*, erro e vazio; atualização periódica (polling a cada N s) ou botão "Atualizar" **se** o back permitir; mostrar "última atualização".
- **Requisições seguras**: HTTPS quando disponível; token (JWT) enviado em `Authorization: Bearer` via interceptor; nunca logar/exibir senha; token em memória/`sessionStorage` com consciência do trade-off (documentar); tratar 401/403 (logout + redirecionar); não colocar segredos no código nem no repositório (`.env` no `.gitignore`, `.env.example` versionado); validar entradas no cliente (sem substituir o back); nunca usar `dangerouslySetInnerHTML` com dado externo; `encodeURIComponent` em parâmetros de URL.
- Exibir sensores de forma **clara e compreensível**: valor grande + unidade, nome do sensor, ambiente, status (texto + ícone + cor), horário da leitura. Evitar tabelas densas na visão inicial.

## Especificação por página

**Home (`/`)** - Hero com proposta ("Cidade Inteligente Senai Roberto Mange"), explicação curta do projeto, prévia de sensores (cards com valores de exemplo/estáticos ou, opcionalmente, públicos se o back permitir), chamada para ação (Entrar/Cadastrar/Ver painel), seções de benefícios. Atrativa, mas leve e acessível. Navbar + footer.

**Login/Cadastro** - Formulários acessíveis (regras acima), mostrar/ocultar senha com botão rotulado, mensagens de erro da API traduzidas para linguagem humana, link cruzado entre as telas, redirecionar ao painel após sucesso. Cadastro só com os campos que o back aceitar.

**Ambientes** - Listagem (cards ou tabela com `<caption>` e `scope`) vinda da API; ações de **alterar** (e criar/excluir apenas se existirem endpoints) com formulário acessível, confirmação para ações destrutivas, e feedback de sucesso/erro. Busca/filtro somente se o back suportar ou se for filtragem local simples e sem inventar dados.

**Sensores** - Visão inicial direta e rápida: cards com valor atual + unidade + status + ambiente + horário. Agrupar/filtrar por ambiente ou tipo (temperatura, umidade, luminosidade, etc. - **conforme o que o back retornar**). Destacar alertas no topo. Detalhe opcional por sensor se houver endpoint.

**Gráficos** - Gráficos **comparativos** entre ambientes/sensores (linha para tendência, barras para comparação, etc.) com títulos, eixos rotulados com unidades, legenda, tooltip acessível por teclado quando possível, e **alternativa textual**: resumo em texto (insight, ex.: "Sala 3 teve a maior temperatura média") e/ou tabela de dados alternável (1.1.1). Seletor de período/ambiente só se o back suportar.

**Mapa** - Mapa (ex.: Leaflet) com marcadores dos sensores usando coordenadas/localização vindas da API; popups com nome, valor e status; marcadores focáveis e operáveis por teclado; **lista textual equivalente** dos sensores e localizações ao lado/abaixo do mapa; contraste e legenda dos marcadores (não só cor). Se o back não fornecer coordenadas, perguntar ao usuário (ex.: planta/croqui da escola com posições).

**Navbar + Footer (global)** - Navbar com logo/nome, links para todas as páginas, estado ativo, menu mobile (botão com `aria-expanded`/`aria-controls`), botão sair; Footer com identificação do projeto/escola, autoria (nome e turma), links úteis e ano.

## Checklist final antes de entregar

Rode mentalmente (e, se possível, com ferramentas: Lighthouse, axe DevTools, WAVE, verificador de contraste, navegação só com Tab):
- [ ] Todas as telas obrigatórias + Navbar + Footer em todas as páginas
- [ ] Nada implementado sem endpoint correspondente (fora a Home)
- [ ] `lang="pt-BR"`, HTML semântico, `alt` em todas as imagens
- [ ] Formulários com label, instruções, autocomplete, erros e sucesso
- [ ] Contraste AA verificado; cor nunca é a única pista
- [ ] 100% navegável por teclado, foco visível, skip link
- [ ] Estados loading/erro/vazio em toda chamada de API
- [ ] Requisições autenticadas e seguras, sem segredos no repo
- [ ] Componentes reutilizáveis, hooks, estrutura de pastas clara, comentários úteis
- [ ] Identidade visual original e justificada
- [ ] README (nome, turma) e PDF completos (`references/entregaveis.md`)
- [ ] Entrega **dentro do prazo** (critério crítico de autogestão)

## Arquivos de referência (leia quando necessário)

- `references/rubrica.md` - rubrica completa transcrita, com como atender cada critério (crítico vs. desejável).
- `references/wcag-nielsen.md` - os 9 critérios WCAG avaliados + as 10 heurísticas de Nielsen aplicadas ao projeto, com exemplos de código.
- `references/entregaveis.md` - modelo de README, estrutura do PDF (descrição, identidade visual, diagrama de navegação) e orientações do GitHub.

## Como se comunicar com o usuário

O usuário é aluno do curso técnico de Desenvolvimento de Sistemas (2DS). Responda em português do Brasil, explique brevemente o "porquê" das escolhas (ele precisará defendê-las e documentá-las), e gere código completo e funcional em vez de trechos soltos. Sinalize qualquer ponto que dependa do back-end em vez de supor.
