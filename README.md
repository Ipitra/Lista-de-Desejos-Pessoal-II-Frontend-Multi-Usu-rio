# 🎁 Wishlist Frontend v2 (`wishlist-frontend-v2`)

![Vue.js](https://img.shields.io/badge/Vue.js-%2335495E.svg?style=for-the-badge&logo=vue.js&logoColor=%234FC08D)
![Vite](https://img.shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-%23CC6699.svg?style=for-the-badge&logo=sass&logoColor=white)
![Status](https://img.shields.io/badge/Status-Concluído-brightgreen?style=for-the-badge)

Uma aplicação frontend moderna desenvolvida em **Vue 3** com **Vite** e **Sass** para gerenciamento de listas de desejos (wishlists), oferecendo autenticação de usuários, painel de controle (dashboard) e gerenciamento completo de itens desejados.

---

## 🎯 Qual problema resolve?
Organizar e acompanhar desejos de presentes ou compras futuras de forma centralizada e acessível pode ser difícil sem uma interface web dedicada. Este projeto resolve essa necessidade ao fornecer uma aplicação frontend componentizada, responsiva e integrada a APIs para controle de contas e listas de desejos personalizadas.

---

## 🚀 Funcionalidades

* **Autenticação de Usuários:** Telas de login e registro (`Login.vue`, `Register.vue`) com gerenciamento de sessão via composables dedicados (`useAuth.js`).
* **Painel de Controle (Dashboard):** Visão geral e central de gerenciamento para o usuário autenticado.
* **Gerenciamento de Wishlists:** Listagem, visualização de detalhes e formulários robustos para adição e edição de itens (`ItemForm.vue`, `ItemDetails.vue`).
* **Composables Reutilizáveis:** Lógica modularizada para requisições HTTP seguras (`useAxios.js`) e autenticação.
* **Estilização Moderna com Sass:** Uso de design tokens estruturados (`_tokens.scss`) e estilos globais customizados (`main.scss`).

---

## 📂 Estrutura do Repositório

* `wishlist-frontend-v2/`
  * `src/`
    * `components/` — Componentes reutilizáveis (`WishlistCard.vue`, `WishlistItem.vue`, `AuthForm.vue`)
    * `views/` — Páginas principais da aplicação (`Dashboard.vue`, `Login.vue`, `Register.vue`, `Wishlist.vue`, `ItemDetails.vue`, `ItemForm.vue`)
    * `composables/` — Funções de composição (`useAxios.js`, `useAuth.js`)
    * `router/` — Configuração de rotas (`index.js`)
    * `styles/` — Folhas de estilo SCSS e design tokens (`main.scss`, `_tokens.scss`)
    * `App.vue`, `main.js`
  * `public/` — Arquivos públicos e favicon
  * `package.json`, `vite.config.js`, `.env`[cite: 14]

---

## 🛠️ Como Usar

### Pré-requisitos
* Ter o **Node.js** e o **npm** (ou gerenciador compatível) instalados na sua máquina.

### Passo a passo

1. Baixe e descompacte o arquivo do projeto (`3870.zip`).
2. Abra o terminal na pasta raiz do projeto (`wishlist-frontend-v2/`).
3. Instale as dependências:
   ```bash
   npm install
