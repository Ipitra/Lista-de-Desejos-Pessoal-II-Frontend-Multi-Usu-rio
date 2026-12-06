<script setup>
import { ref } from 'vue'

const props = defineProps({
  submitLabel: {
    type: String,
    required: true,
  },
  isSubmitting: {
    type: Boolean,
    default: false,
  },
  errorMessage: {
    type: String,
    default: '',
  },
  requireConfirmation: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['submit'])

const username = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const validationError = ref('')

function handleSubmit() {
  validationError.value = ''

  if (!username.value.trim() || !password.value) {
    validationError.value = 'Preencha usuário e senha.'
    return
  }

  if (props.requireConfirmation && password.value !== passwordConfirmation.value) {
    validationError.value = 'As senhas não coincidem.'
    return
  }

  emit('submit', { username: username.value.trim(), password: password.value })
}
</script>

<template>
  <form class="auth-form" @submit.prevent="handleSubmit">
    <div class="form-field">
      <label for="username">Usuário</label>
      <input
        id="username"
        v-model="username"
        type="text"
        autocomplete="username"
        minlength="3"
        maxlength="80"
        required
        placeholder="seu_usuario"
      />
    </div>

    <div class="form-field">
      <label for="password">Senha</label>
      <input
        id="password"
        v-model="password"
        type="password"
        autocomplete="current-password"
        minlength="6"
        maxlength="128"
        required
        placeholder="••••••••"
      />
    </div>

    <div v-if="requireConfirmation" class="form-field">
      <label for="password-confirmation">Confirmar senha</label>
      <input
        id="password-confirmation"
        v-model="passwordConfirmation"
        type="password"
        autocomplete="new-password"
        minlength="6"
        maxlength="128"
        required
        placeholder="••••••••"
      />
    </div>

    <p v-if="validationError || errorMessage" class="state-message state-message--error">
      {{ validationError || errorMessage }}
    </p>

    <button type="submit" class="button button--primary auth-form__submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Enviando...' : submitLabel }}
    </button>

    <slot name="footer" />
  </form>
</template>

<style lang="scss" scoped>
.auth-form {
  &__submit {
    width: 100%;
    justify-content: center;
    margin-top: 4px;
  }
}
</style>
