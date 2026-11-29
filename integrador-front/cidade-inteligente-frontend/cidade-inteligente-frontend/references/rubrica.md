# Rubrica de avaliação - transcrição e como atender

Legenda: **[C] Crítico** (se não atingir = 0) | **[D] Desejável** (atingiu = 1). Avaliação F (formativa) / S (somativa).

## 1. Utilizar semântica de linguagem de marcação conforme normas
| Nível | Critério | Como atender |
|---|---|---|
| C | HTML semântico corretamente em >= 75% das implementações | header/nav/main/section/article/footer, headings em ordem |
| D | HTML semântico em **todas** as implementações | Sem `<div>` clicável, listas com `ul/li`, tabelas com `table` |
| C | `alt` em >= 75% das imagens | Revisar todos os `<img>` |
| D | `alt` em **todas** as imagens | Decorativas `alt=""`; SVG com `<title>` ou `aria-hidden` |
| C | Idioma da página definido (`lang`) | `<html lang="pt-BR">` |
| D | Comentários consistentes e pertinentes no código | Comentar intenção de componentes/hooks/serviços em PT-BR |

## 2. Elaborar formulários de página web
| Nível | Critério | Como atender |
|---|---|---|
| C | Tags adequadas em >= 75% dos conteúdos e formulários (input, label, button) | label+input+button corretos |
| D | Tags adequadas em todos | Idem, em 100% |
| C | Rótulos e instruções claros em 75% dos formulários | Texto de ajuda, obrigatoriedade, formato |
| D | Rótulos e instruções claros em 100% | Idem, em todos (login, cadastro, ambientes) |

## 3. Aplicar técnicas de estilização de páginas web
| Nível | Critério | Como atender |
|---|---|---|
| D | Organização clara de pastas e arquivos (componentes, assets, estilos) | Estrutura descrita no SKILL.md |
| C | CSS correto e com conformidade de nomes (cores, fontes, layout) | Tokens CSS e nomenclatura padronizada |
| C | Classes e IDs semânticos e consistentes - 75% | BEM/CSS Modules |
| D | Classes e IDs semânticos e consistentes - 100% | Idem, em 100% |
| C | Contraste mínimo implementado | 4.5:1 texto, 3:1 texto grande/UI |

## 4. Interfaces web interativas + diferenciar UX e UI
| Nível | Critério | Como atender |
|---|---|---|
| C | Efeitos visuais (hover, transições) para melhorar UX | hover/focus/active com transição curta |
| D | Seguiu as 10 leis de Nielsen | Ver `wcag-nielsen.md` |
| D | Navegação fluida por teclado (TAB) | Ordem lógica, foco visível, skip link |
| C | Cores e tipografias priorizando a experiência do usuário | Justificar no PDF |
| D | Feedback visual para ações (erro/sucesso) | Alert/toast acessível |

## 5. Interfaces web utilizando frameworks
| Nível | Critério | Como atender |
|---|---|---|
| C | Home Page atrativa com os elementos esperados | Apresentação + prévia dos sensores + navbar + rodapé |
| C | Navegação funcional entre páginas (React Router) | Rotas, NavLink, rota privada, 404 |
| C | Telas obrigatórias: Login/Cadastro, Home, Ambientes, Sensores | Implementar as quatro (+ Gráficos e Mapa pelo enunciado) |
| D | Boas práticas de React (componentização, hooks) | Componentes reutilizáveis, hooks customizados |

## 6. Interfaces web consumindo API
| Nível | Critério | Como atender |
|---|---|---|
| C | Exibe informações dos sensores de forma clara e compreensível | Cards com valor, unidade, status, horário |
| D | Carregamento dinâmico dos dados dos sensores | Fetch/axios em hook, loading/erro, atualização |
| D | Requisições seguras | Bearer token, HTTPS, `.env`, tratar 401 |

## 7. Competências socioemocionais e de processo
| Capacidade | Critério | Nível |
|---|---|---|
| Autogestão | Cumpriu o prazo de entrega | C |
| Pensamento analítico | Usou as informações do enunciado para compreender o cenário e fazer inferências | C |
| Pensamento analítico | Tranquilidade e calma diante dos desafios, complexidade e prazos | D |
| Inteligência emocional | Lidou com fracassos/adversidades como aprendizagem e resiliência | C |
| Autonomia | Concluiu as tarefas de forma independente, com projeto diferente dos colegas | C |

Dicas: registrar commits pequenos e frequentes (mostra processo e autonomia), cumprir o prazo, e documentar dificuldades e aprendizados no README (seção "Desafios e aprendizados").

## Critérios gerais do enunciado
- Conformidade com **todos** os requisitos
- Documentação organizada e bem apresentada
- Implementação original
- WCAG nível AA + 10 leis de Nielsen + componentes reutilizáveis
