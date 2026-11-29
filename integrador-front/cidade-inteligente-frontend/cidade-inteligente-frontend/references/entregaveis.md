# Entregáveis

## 1. PDF (arquivo de texto) - conteúdo obrigatório
1. **Nome do aluno** (e turma, ex.: 2DS)
2. **Mini descrição do projeto** + **descrição das funcionalidades básicas** (Home, Login/Cadastro, Ambientes, Sensores, Gráficos, Mapa, Navbar/Rodapé)
3. **Identidade do projeto e justificativas**: nome/logo, paleta (com razões de contraste e psicologia das cores), tipografia (legibilidade), layout/grid, ícones, tom de voz. Cada escolha com o "porquê" ligado a UX/acessibilidade.
4. **Diagrama de navegação**: fluxograma das páginas e transições (ex.: Home -> Login/Cadastro -> Painel -> Ambientes / Sensores / Gráficos / Mapa; Sair -> Home; rotas protegidas; 404). Pode ser feito em Mermaid, Figma, Draw.io ou Whimsical e exportado como imagem.
5. **Link do GitHub** (adicionar como colaboradora `@marianymorais` se preferir)
Extras recomendados: tabela de heurísticas de Nielsen aplicadas, tabela WCAG (critério -> onde atendido), prints das telas, tabela de endpoints consumidos.

### Exemplo de diagrama (Mermaid)
```mermaid
flowchart TD
  H[Home] --> L[Login]
  H --> C[Cadastro]
  L --> P[Painel]
  C --> L
  P --> A[Ambientes]
  P --> S[Sensores]
  P --> G[Gráficos]
  P --> M[Mapa]
  P --> X[Sair] --> H
  N[404 Não encontrada]
```

## 2. GitHub
- Repositório organizado: pastas conforme arquitetura, commits claros e frequentes (`feat: tela de sensores`, `fix: contraste do botão`).
- `.gitignore` com `node_modules`, `.env`, `dist`; `.env.example` com `VITE_API_URL=`.
- **README.md** com informações necessárias (Nome e turma são obrigatórios).

### Modelo de README
```md
# Cidade Inteligente - Frontend
Projeto Integrador - Escola e Faculdade de Tecnologia Senai Roberto Mange

**Aluno(a):** Nome Completo  
**Turma:** 2DS  
**Professora:** Mariany Morais

## Sobre o projeto
Descrição curta e objetivo.

## Funcionalidades
- Home, Login/Cadastro, Ambientes, Sensores, Gráficos, Mapa (somente o que o back-end oferece)

## Tecnologias
React, React Router, (axios/fetch), (recharts/chart.js), (leaflet), CSS...

## Identidade visual
Paleta, tipografia e justificativas resumidas.

## Acessibilidade e usabilidade
WCAG 2.1 AA (critérios 1.1.1, 1.3.5, 1.4.1, 1.4.3, 2.1.1, 3.1.1, 3.1.2, 3.3.1, 3.3.2) e 10 heurísticas de Nielsen.

## Como executar
npm install
cp .env.example .env   # configurar VITE_API_URL
npm run dev

## Estrutura de pastas
(árvore resumida)

## Endpoints consumidos
| Método | Rota | Uso |

## Diagrama de navegação
(imagem)

## Desafios e aprendizados
```
