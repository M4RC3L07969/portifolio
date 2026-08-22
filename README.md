# Portfólio — Marcelo Maia

Site pessoal em React, construído com Vite e Tailwind CSS, com interface bilíngue (EN / PT-BR).

## Stack

| Camada        | Ferramenta                                         |
| ------------- | -------------------------------------------------- |
| UI            | React 19                                           |
| Build         | Vite 8                                             |
| Estilo        | Tailwind CSS 4 (CSS-first, tokens em `@theme`)     |
| Internacional | i18next + react-i18next + browser-languagedetector |
| Ícones        | react-icons                                        |
| Qualidade     | oxlint (react, jsx-a11y, import) + Prettier        |

## Rodando localmente

```bash
npm install
npm run dev
```

| Script                 | O que faz                                 |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | servidor de desenvolvimento               |
| `npm run build`        | build de produção em `dist/`              |
| `npm run preview`      | serve o build de produção                 |
| `npm run lint`         | oxlint                                    |
| `npm run lint:fix`     | oxlint aplicando as correções automáticas |
| `npm run format`       | Prettier em todo o projeto                |
| `npm run format:check` | falha se algo estiver fora do padrão      |

## Estrutura

```
src/
  components/          seções da página (Hero, About, TechStack, Projects, Contact)
    ui/                primitivos reutilizáveis (Section, SectionHeading, ActionLink)
  data/                projetos e stack técnica
  hooks/               useTypewriter
  i18n/                configuração do i18next
    locales/           en.json e pt-BR.json
  lib/                 utilitários (cn)
  index.css            tokens de design e animações
```

O alias `@/` aponta para `src/` e é usado em todos os imports internos.

## Convenções

- **Sem comentários no código.** Nomes de variáveis e funções pequenas fazem esse trabalho.
- Formatação decidida pelo Prettier (`.prettierrc.json`), incluindo a ordem das classes Tailwind via `prettier-plugin-tailwindcss`. Não ajuste espaçamento na mão.
- Toda string visível passa por `t()`. Nada de texto literal em componente.

## Adicionando conteúdo

**Um projeto:** adicione a entrada em `src/data/projects.js` e a descrição em `projects.items.<id>.description` nos dois arquivos de locale. Use `featured: true` para o card ocupar a largura total da grade.

**Uma tecnologia:** adicione em `src/data/techStack.js`. A distribuição entre os três anéis da órbita e as duas faixas do marquee é calculada a partir do tamanho da lista — não há contagem fixa para atualizar.

**Um idioma:** crie o JSON em `src/i18n/locales/`, registre-o em `resources` e em `SUPPORTED_LANGUAGES` no `src/i18n/index.js`, e adicione a opção em `src/components/LanguageSwitcher.jsx`.

## Notas de implementação

**`.animate-orbit` usa propriedades longhand de propósito.** Ela não pode virar um token `--animate-*` do Tailwind. Um custom property declarado em `:root` que referencia outra var por elemento (`--duration`) é resolvido uma única vez em `:root`, onde `--duration` não existe; o resultado inválido é o que todos os elementos herdam, e `animation: var(--animate-orbit)` acaba computando `none` em todo lugar. As longhands aplicadas direto na regra que atinge o elemento não têm esse problema.

**Dois níveis de borda.** `--color-border` é decorativo (bordas de card, divisórias). `--color-border-strong` é para limites de componentes interativos e atinge 3.71:1 contra o fundo e 3.18:1 contra os cards, cumprindo o mínimo de 3:1 da WCAG 1.4.11. Botões, campos e o seletor de idioma usam o segundo.

**A visualização da stack é decorativa.** A órbita (desktop) e o marquee (mobile) são ambos `aria-hidden`. A lista real de tecnologias é um `<ul className="sr-only">` único, para que leitores de tela não recebam a lista três vezes.

## Licença

MIT
