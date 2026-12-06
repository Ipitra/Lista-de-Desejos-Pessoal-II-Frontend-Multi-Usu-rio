<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import AuthForm from '../components/AuthForm.vue'

const router = useRouter()
const { register, login } = useAuth()

const isSubmitting = ref(false)
const errorMessage = ref('')

async function handleRegister(credentials) {
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    await register(credentials)
    // The API doesn't return a token on registration, only on login, so we
    // log the freshly created user in right away to satisfy the "redirect
    // straight to the dashboard" flow.
    await login(credentials)
    router.push({ name: 'dashboard' })
  } catch (error) {
    if (error.response?.status === 400) {
      errorMessage.value = error.response.data?.msg || 'Este usuário já está cadastrado.'
    } else {
      errorMessage.value = 'Não foi possível criar sua conta agora. Tente novamente.'
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="page auth-page">
    <div class="auth-card">
      <h1>Criar conta</h1>
      <p class="auth-card__subtitle">Crie uma conta para montar suas listas de desejos.</p>

      <AuthForm
        submit-label="Cadastrar"
        :is-submitting="isSubmitting"
        :error-message="errorMessage"
        require-confirmation
        @submit="handleRegister"
      >
        <template #footer>
          <p class="auth-card__switch">
            Já tem uma conta?
            <RouterLink :to="{ name: 'login' }">Entrar</RouterLink>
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
