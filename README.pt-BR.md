# Streaming / React

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Plataforma de streaming (OTT) em React 19 + Tailwind: lado consumidor (home com carrosséis, catálogo, detalhe do título, player mock, minha lista, planos) e painel de gestão com dashboard (assinantes, churn, horas, MRR), conteúdo, assinantes e audiência. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Home com carrosséis e hero de destaque
- Catálogo, detalhe do título e player mock
- Minha lista e continue assistindo
- Dashboard: assinantes, churn, horas, MRR
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Home: Hero e carrosséis
- Título: Detalhe e episódios
- Player: Reprodução (mock)
- Dashboard: Assinantes e MRR

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS v4
- Zustand
- React Router 7
- ApexCharts
- Formik

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `admin@stream.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  consumer, layout, player, title, ui
├── data/
├── hooks/
├── i18n/  locales
├── lib/
├── pages/  app, consumer
├── stores/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- Vue 3: https://github.com/danilo62x/streaming-vue3
- Angular 19: https://github.com/danilo62x/streaming-angular
- Laravel 11: https://github.com/danilo62x/streaming-laravel
- HTML estático: https://github.com/danilo62x/streaming-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
