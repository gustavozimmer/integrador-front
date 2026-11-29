# WCAG 2.1 (nível AA) e 10 Heurísticas de Nielsen aplicadas ao projeto

## Critérios WCAG que serão avaliados

### 1.1.1 Conteúdo Não Textual (A)
- `<img alt="Gráfico de linhas: temperatura da Sala 3 nas últimas 24 h">` (informativa) ou `alt=""` (decorativa).
- Gráficos e mapa: oferecer **resumo textual + tabela/lista de dados** equivalente.
- Ícone-botão: `<button aria-label="Atualizar leituras"><Icon aria-hidden="true"/></button>`.

### 1.3.5 Identificar o Objetivo de Entrada (AA)
```jsx
<input id="email" type="email" name="email" autoComplete="email" />
<input id="senha" type="password" autoComplete="current-password" />  // cadastro: "new-password"
<input id="nome" type="text" autoComplete="name" />
```

### 1.4.1 Utilização de Cores (A)
Status do sensor: `🟢 Normal` / `🟠 Alerta` / `🔴 Crítico` = cor **+ ícone + texto**. Links no corpo com sublinhado. Campos com erro: borda + ícone + mensagem. Gráficos: marcadores/padrões diferentes por série.

### 1.4.3 Contraste Mínimo (AA)
Texto normal >= **4.5:1**; texto grande >= **3:1**; (boa prática 1.4.11) bordas de campos, ícones e elementos de gráfico >= **3:1**. Testar em: texto sobre hero/imagem, placeholders, botões desabilitados, links, foco, tema escuro (se houver). Ferramentas: WebAIM Contrast Checker, aba Acessibilidade do DevTools, Lighthouse.

### 2.1.1 Teclado (A)
- Todos os controles via `<button>`, `<a>`, `<input>`, `<select>`.
- Skip link:
```jsx
<a className="skip-link" href="#conteudo">Ir para o conteúdo principal</a>
<main id="conteudo" tabIndex={-1}>...</main>
```
- Menu mobile: `aria-expanded`, Esc fecha. Modal: foco preso dentro e retorno ao gatilho.
- Mapa/gráficos: elementos interativos focáveis ou alternativa em lista/tabela.

### 3.1.1 Idioma da página (A)
`<html lang="pt-BR">`

### 3.1.2 Idioma das partes (AA)
Termos em inglês: `<span lang="en">dashboard</span>`, `<span lang="en">login</span>` se aparecerem no texto visível. Preferir termos em português quando houver.

### 3.3.1 Identificação do Erro
```jsx
<label htmlFor="email">E-mail</label>
<input id="email" aria-invalid={!!erro} aria-describedby="email-erro email-ajuda" />
<p id="email-ajuda">Use o e-mail institucional.</p>
{erro && <p id="email-erro" role="alert">⚠ Informe um e-mail válido, como nome@dominio.com.</p>}
```
Resumo de erros no topo do formulário ou foco no primeiro campo inválido.

### 3.3.2 Rótulos ou Instruções (A)
Todo campo tem `<label>` visível (placeholder não substitui label). Indicar obrigatórios ("* obrigatório" explicado no início), formato e limites.

## 10 Heurísticas de Nielsen - como demonstrar no projeto

| # | Heurística | Aplicação no dashboard |
|---|---|---|
| 1 | Visibilidade do status do sistema | Loaders, "última atualização às 14:32", status do sensor, indicador de conexão, página atual no menu |
| 2 | Correspondência com o mundo real | Linguagem do cotidiano ("Sala 3", "Temperatura"), unidades (°C, %), ícones familiares |
| 3 | Controle e liberdade do usuário | Botão cancelar/voltar, desfazer quando possível, sair a qualquer momento, fechar modal com Esc |
| 4 | Consistência e padrões | Mesmos componentes, cores, posições e termos em todas as telas; seguir convenções web |
| 5 | Prevenção de erros | Validação em tempo real, `type`/`min`/`max`, confirmação antes de alterar/excluir, desabilitar envio duplicado |
| 6 | Reconhecimento em vez de memorização | Navbar sempre visível, rótulos visíveis, opções listadas, breadcrumbs quando útil |
| 7 | Flexibilidade e eficiência de uso | Atalhos por teclado, filtros, links diretos para telas frequentes, skip link |
| 8 | Design estético e minimalista | Hierarquia visual, espaço em branco, só informação relevante nos cards |
| 9 | Ajudar a reconhecer, diagnosticar e corrigir erros | Mensagens em linguagem simples dizendo o que houve e como resolver, sem códigos técnicos |
| 10 | Ajuda e documentação | Textos de ajuda contextuais, tooltips acessíveis, página/seção "Como usar" ou FAQ curta |

No PDF, inclua uma tabela "heurística -> onde foi aplicada no projeto" para evidenciar o critério.
