# Portfólio — Marcelo Maia

Site pessoal em React, bilíngue (EN / PT-BR). React 19, Vite, Tailwind CSS 4 e i18next.

## Rodando localmente

```bash
npm install
npm run dev
```

Além de `dev`, há `build`, `preview`, `lint`, `lint:fix`, `format` e `format:check`.

## Estrutura

```
src/
  components/   seções da página, com os primitivos em ui/
  data/         projetos e stack técnica
  hooks/        useTypewriter, useInView
  i18n/         configuração e locales
  index.css     tokens de design e animações
```

O alias `@/` aponta para `src/`. O código não leva comentários, e a formatação é decidida pelo Prettier — inclusive a ordem das classes Tailwind.

## Adicionando conteúdo

**Um projeto:** entrada em `src/data/projects.js` e a descrição em `projects.items.<id>.description` nos dois locales. `featured: true` faz o card ocupar a grade inteira.

**Uma tecnologia:** só adicionar em `src/data/techStack.js`. A divisão entre os anéis da órbita e as faixas do marquee sai do tamanho da lista.

**Sua foto:** coloque o arquivo em `public/` e troque `PHOTO_SRC` de `null` para o caminho, em `src/components/ui/ProfilePhoto.jsx`. Até lá o Hero mostra um quadrado cinza.

## Nota

`.animate-orbit` usa propriedades longhand de propósito — não transforme em um token `--animate-*`. Um custom property declarado em `:root` que referencia uma var por elemento (`--duration`) resolve uma vez em `:root`, onde ela não existe, e o resultado inválido faz a animação computar `none` em todo lugar.

## Licença

MIT
