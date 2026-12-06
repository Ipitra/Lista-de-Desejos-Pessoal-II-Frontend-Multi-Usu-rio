<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAxios } from '../composables/useAxios'

const props = defineProps({
  wishlistId: {
    type: [String, Number],
    required: true,
  },
  id: {
    type: [String, Number],
    required: true,
  },
})

const router = useRouter()
const { apiClient } = useAxios()

const item = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
const isUpdating = ref(false)
const isDeleting = ref(false)

const itemsBasePath = `/wishlists/${props.wishlistId}/items`

async function fetchItem() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const response = await apiClient.get(`${itemsBasePath}/${props.id}`)
    item.value = response.data
  } catch (error) {
    if (error.response?.status === 404) {
      errorMessage.value = 'Este item não foi encontrado. Ele pode ter sido removido.'
    } else {
      errorMessage.value =
        'Não foi possível carregar este item. Verifique sua conexão e tente novamente.'
    }
  } finally {
    isLoading.value = false
  }
}

async function togglePurchased() {
  if (!item.value) return

  const nextValue = !item.value.purchased
  isUpdating.value = true
  errorMessage.value = ''

  try {
    await apiClient.put(`${itemsBasePath}/${props.id}`, { purchased: nextValue })
    item.value = { ...item.value, purchased: nextValue }
  } catch (error) {
    errorMessage.value = 'Não foi possível atualizar o status do item. Tente novamente.'
  } finally {
    isUpdating.value = false
  }
}

async function handleDelete() {
  if (!item.value) return

  const confirmed = window.confirm(`Excluir "${item.value.name}" desta lista?`)
  if (!confirmed) return

  isDeleting.value = true
  errorMessage.value = ''

  try {
    await apiClient.delete(`${itemsBasePath}/${props.id}`)
    router.push({ name: 'wishlist', params: { wishlistId: props.wishlistId } })
  } catch (error) {
    errorMessage.value = 'Não foi possível excluir este item. Tente novamente.'
    isDeleting.value = false
  }
}

onMounted(fetchItem)
</script>

<template>
  <div class="page item-details">
    <RouterLink
      :to="{ name: 'wishlist', params: { wishlistId } }"
      class="button button--ghost item-details__back"
    >
      ← Voltar para a lista
    </RouterLink>

    <p v-if="isLoading" class="state-message">Carregando item...</p>

    <div v-else-if="errorMessage && !item" class="state-message state-message--error">
      <p>{{ errorMessage }}</p>
      <button type="button" class="button" @click="fetchItem">Tentar novamente</button>
    </div>

    <article v-else-if="item" class="item-details__card">
      <span
        class="item-details__status"
        :class="{ 'item-details__status--purchased': item.purchased }"
      >
        {{ item.purchased ? 'Comprado' : 'Desejado' }}
      </span>

      <h1>{{ item.name }}</h1>

      <p v-if="item.description" class="item-details__description">
        {{ item.description }}
      </p>
      <p v-else class="item-details__description item-details__description--empty">
        Nenhuma descrição adicionada.
      </p>

      <a
        v-if="item.link"
        :href="item.link"
        target="_blank"
        rel="noopener noreferrer"
        class="item-details__link"
      >
        Ver item ↗
      </a>

      <p v-if="errorMessage" class="state-message state-message--error">
        {{ errorMessage }}
      </p>

      <div class="button-row item-details__actions">
        <button
          type="button"
          class="button button--primary"
          :disabled="isUpdating"
          @click="togglePurchased"
        >
          {{ item.purchased ? 'Marcar como não comprado' : 'Marcar como comprado' }}
        </button>

        <RouterLink
          :to="{ name: 'item-edit', params: { wishlistId, id: item.id } }"
          class="button"
        >
          Editar item
        </RouterLink>

        <button
          type="button"
          class="button button--danger"
          :disabled="isDeleting"
          @click="handleDelete"
        >
          {{ isDeleting ? 'Excluindo...' : 'Excluir item' }}
        </button>
      </div>
    </article>
  </div>
</template>

<style lang="scss" scoped>
@use '../styles/tokens' as *;

.item-details {
  &__back {
    margin-bottom: 20px;
  }

  &__card {
    background: $color-paper-raised;
    border: 1px solid $color-line;
    border-radius: $radius-md;
    padding: 28px;
  }

  &__status {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 999px;
    background: $color-wish-soft;
    color: darken($color-wish, 20%);
    margin-bottom: 14px;

    &--purchased {
      background: $color-fulfilled-soft;
      color: $color-fulfilled;
    }
  }

  &__description {
    color: $color-ink-muted;
    line-height: 1.6;
    margin: 16px 0;

    &--empty {
      font-style: italic;
    }
  }

  &__link {
    display: inline-block;
    margin-bottom: 20px;
    font-weight: 600;
  }

  &__actions {
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid $color-line;
  }
}
</style>
