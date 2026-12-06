<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import AuthForm from '../components/AuthForm.vue'

const route = useRoute()
const router = useRouter()
const { login } = useAuth()

const isSubmitting = ref(false)
const errorMessage = ref('')

async function handleLogin(credentials) {
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    await login(credentials)
    const redirectTo = typeof route.query.redirect === 'string' ? route.query.redirect : null
    router.push(redirectTo ?? { name: 'dashboard' })
  } catch (error) {
    if (error.response?.status === 401) {
      errorMessage.value = 'Usuário ou senha inválidos.'
    } else {
      errorMessage.value = 'Não foi possível entrar agora. Tente novamente.'
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="page auth-page">
    <div class="auth-card">
      <h1>Entrar</h1>
      <p class="auth-card__subtitle">Acesse suas listas de desejos.</p>

      <AuthForm
        submit-label="Entrar"
        :is-submitting="isSubmitting"
        :error-message="errorMessage"
        @submit="handleLogin"
      >
        <template #footer>
          <p class="auth-card__switch">
            Não tem uma conta?
            <RouterLink :to="{ name: 'register' }">Cadastre-se</RouterLink>
          </p>
        </template>
      </AuthForm>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../styles/tokens' as *;

.auth-page {
  display: flex;
  justify-content: center;
  padding-top: 64px;
}
</style>
