# Personal Wishlist II — Frontend Multi-Usuário

SPA em Vue 3 + Vite que consome a **Wishlist API II**: cadastro, login,
múltiplas listas de desejos por usuário e gerenciamento de itens dentro de
cada lista.

## Stack

- Vue 3 (`<script setup>`, Single File Components)
- Vite
- Vue Router 4 (com guardas de navegação)
- Axios (instância central em `useAxios`, com interceptor de Bearer token)
- SASS

## Pré-requisitos

- Node.js 18+
- O backend **Wishlist API II** rodando localmente (por padrão em
  `http://127.0.0.1:5000`).

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Um arquivo `.env` já está incluído neste projeto, apontando para o
   backend padrão. Ajuste se necessário (veja também `.env.example`):

   ```
   VITE_API_BASE_URL=http://127.0.0.1:5000/api
   ```

3. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   A aplicação sobe por padrão em `http://localhost:5173`.

## Fluxo de autenticação

- `POST /auth/register` cria a conta (não retorna token).
- `POST /auth/login` retorna `{ access_token, user }`; o token é salvo em
  `localStorage` e o usuário é redirecionado ao dashboard.
- Um interceptor do Axios (`src/composables/useAxios.js`) lê o token do
  `localStorage` em toda requisição e o anexa como
  `Authorization: Bearer <token>`.
- `src/router/index.js` protege rotas com `meta.requiresAuth`: sem token,
  o usuário é redirecionado para `/login` (com `?redirect=` de volta à rota
  original). Rotas `meta.guestOnly` (login/registro) redirecionam para o
  dashboard se já houver sessão.
- "Sair" (em `App.vue`) limpa o `localStorage` e volta para `/login`.

## Estrutura

```text
src/
  App.vue                     Layout raiz; nav condicional (visitante x logado) + logout
  main.js                     Ponto de entrada, inicializa Vue + Router
  router/index.js             Rotas públicas/protegidas + guardas de navegação
  composables/
    useAxios.js                Instância Axios + interceptor Bearer + login/register/logout
    useAuth.js                  Estado reativo de autenticação (usuário atual, isAuthenticated)
  components/
    AuthForm.vue                Formulário reutilizável de usuário/senha (Login e Register)
    WishlistCard.vue            Card de uma lista no dashboard (link, renomear, excluir)
    WishlistItem.vue            Card reutilizável de um item dentro de uma lista
  views/
    Login.vue                   Formulário de login
    Register.vue                 Formulário de cadastro (registra e já faz login)
    Dashboard.vue                 Lista, cria, renomeia e exclui wishlists do usuário
    Wishlist.vue                  Itens de UMA lista específica (via :wishlistId da rota)
    ItemDetails.vue               Detalhes de um item; alterna comprado; exclui item
    ItemForm.vue                  Cria/edita item, sempre associado à lista ativa
  styles/
    _tokens.scss                 Tokens de cor/tipografia/espaçamento
    main.scss                     Estilos globais e componentes de UI compartilhados
```

## Rotas

| Caminho                              | View          | Auth | Descrição                              |
| ------------------------------------- | ------------- | ---- | --------------------------------------- |
| `/`                                    | —             | —    | Redireciona para `/dashboard` ou `/login` |
| `/login`                               | `Login`       | Não  | Formulário de login                     |
| `/register`                            | `Register`    | Não  | Formulário de cadastro                  |
| `/dashboard`                           | `Dashboard`   | Sim  | Visão geral das listas do usuário       |
| `/wishlists/:wishlistId`               | `Wishlist`    | Sim  | Itens de uma lista específica           |
| `/wishlists/:wishlistId/items/:id`     | `ItemDetails` | Sim  | Detalhes/alternância/exclusão de item   |
| `/wishlists/:wishlistId/add`           | `ItemForm`    | Sim  | Criação de item (associado à lista)     |
| `/wishlists/:wishlistId/items/:id/edit`| `ItemForm`    | Sim  | Edição de item                          |

## Observação sobre CORS

O backend precisa liberar CORS para `http://localhost:5173` (origem do Vite
em desenvolvimento) para que as requisições autenticadas funcionem no
navegador.
