<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuth } from './composables/useAuth'

const router = useRouter()
const { currentUser, isAuthenticated, logout } = useAuth()

function handleLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <div class="app-header__inner">
        <RouterLink :to="isAuthenticated ? { name: 'dashboard' } : { name: 'login' }" class="app-header__brand">
          <span class="app-header__mark" aria-hidden="true">✦</span>
          <span>Minha Lista de Desejos</span>
        </RouterLink>

        <nav class="app-header__nav">
          <template v-if="isAuthenticated">
            <span v-if="currentUser" class="app-header__user">Olá, {{ currentUser.username }}</span>
            <RouterLink :to="{ name: 'dashboard' }" class="app-header__link">Dashboard</RouterLink>
            <button type="button" class="button button--ghost" @click="handleLogout">
              Sair
            </button>
          </template>
          <template v-else>
            <RouterLink :to="{ name: 'login' }" class="app-header__link">Login</RouterLink>
            <RouterLink :to="{ name: 'register' }" class="button button--primary app-header__cta">
              Cadastrar
            </RouterLink>
          </template>
        </nav>
      </div>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style lang="scss">
@use './styles/tokens' as *;

.app-header {
  border-bottom: 1px solid $color-line;
  background: $color-paper-raised;

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    max-width: $max-width;
    margin: 0 auto;
    padding: 18px 24px;
    flex-wrap: wrap;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: $font-display;
    font-size: 1.25rem;
    font-weight: 600;
    color: $color-ink;
    text-decoration: none;
  }

  &__mark {
    color: $color-wish;
    font-size: 1.1rem;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  &__user {
    font-size: 0.85rem;
    color: $color-ink-muted;
  }

  &__link {
    font-size: 0.9rem;
    font-weight: 600;
    color: $color-ink;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  &__cta {
    padding: 8px 16px;
  }
}
</style>
