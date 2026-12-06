<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAxios } from '../composables/useAxios'

const props = defineProps({
  wishlistId: {
    type: [String, Number],
    required: true,
  },
  id: {
    type: [String, Number],
    default: null,
  },
})

const router = useRouter()
const { apiClient } = useAxios()

const isEditMode = computed(() => props.id !== null && props.id !== undefined)
const itemsBasePath = `/wishlists/${props.wishlistId}/items`

const form = ref({
  name: '',
  description: '',
  link: '',
  sort_order: null,
})

const isLoading = ref(isEditMode.value)
const isSaving = ref(false)
const loadErrorMessage = ref('')
const submitErrorMessage = ref('')

async function fetchExistingItem() {
  isLoading.value = true
  loadErrorMessage.value = ''

  try {
    const response = await apiClient.get(`${itemsBasePath}/${props.id}`)
    const data = response.data
    form.value = {
      name: data.name ?? '',
      description: data.description ?? '',
      link: data.link ?? '',
      sort_order: data.sort_order ?? null,
    }
  } catch (error) {
    loadErrorMessage.value = 'Não foi possível carregar os dados deste item para edição.'
  } finally {
    isLoading.value = false
  }
}

function buildPayload() {
  return {
    name: form.value.name.trim(),
    description: form.value.description.trim() || null,
    link: form.value.link.trim() || null,
    sort_order:
      form.value.sort_order === '' || form.value.sort_order === null
        ? null
        : Number(form.value.sort_order),
  }
}

async function handleSubmit() {
  submitErrorMessage.value = ''

  if (!form.value.name.trim()) {
    submitErrorMessage.value = 'O nome do item é obrigatório.'
    return
  }

  isSaving.value = true
  const payload = buildPayload()

  try {
    if (isEditMode.value) {
      await apiClient.put(`${itemsBasePath}/${props.id}`, payload)
      router.push({ name: 'item-details', params: { wishlistId: props.wishlistId, id: props.id } })
    } else {
      // Creating: the item is associated with the active wishlist purely
      // through the URL (/wishlists/:wishlistId/items), so no extra field
      // is needed in the payload itself.
      const response = await apiClient.post(itemsBasePath, payload)
      router.push({
        name: 'item-details',
        params: { wishlistId: props.wishlistId, id: response.data.id },
      })
    }
  } catch (error) {
    submitErrorMessage.value = 'Não foi possível salvar o item. Verifique os dados e tente novamente.'
  } finally {
    isSaving.value = false
  }
}

onMounted(() => {
  if (isEditMode.value) {
    fetchExistingItem()
  }
})
</script>

<template>
  <div class="page item-form-page">
    <RouterLink
      :to="{ name: 'wishlist', params: { wishlistId } }"
      class="button button--ghost item-form-page__back"
    >
      ← Voltar para a lista
    </RouterLink>

    <h1 class="item-form-page__title">
      {{ isEditMode ? 'Editar item' : 'Adicionar item' }}
    </h1>

    <p v-if="isLoading" class="state-message">Carregando dados do item...</p>

    <div v-else-if="loadErrorMessage" class="state-message state-message--error">
      <p>{{ loadErrorMessage }}</p>
      <button type="button" class="button" @click="fetchExistingItem">Tentar novamente</button>
    </div>

    <form v-else class="item-form" @submit.prevent="handleSubmit">
      <div class="form-field">
        <label for="name">Nome</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          maxlength="120"
          required
          placeholder="Ex.: Teclado mecânico"
        />
      </div>

      <div class="form-field">
        <label for="description">Descrição</label>
        <textarea
          id="description"
          v-model="form.description"
          placeholder="Detalhes sobre o item (opcional)"
        ></textarea>
      </div>

      <div class="form-field">
        <label for="link">Link</label>
        <input
          id="link"
          v-model="form.link"
          type="url"
          maxlength="500"
          placeholder="https://exemplo.com/produto"
        />
      </div>

      <div class="form-field">
        <label for="sort_order">Ordem</label>
        <input
          id="sort_order"
          v-model="form.sort_order"
          type="number"
          placeholder="Posição opcional na lista"
        />
        <span class="form-field__hint">
          Define a ordem de exibição do item na lista. Deixe em branco para usar a ordem padrão.
        </span>
      </div>

      <p v-if="submitErrorMessage" class="state-message state-message--error">
        {{ submitErrorMessage }}
      </p>

      <div class="button-row">
        <button type="submit" class="button button--primary" :disabled="isSaving">
          {{ isSaving ? 'Salvando...' : isEditMode ? 'Salvar alterações' : 'Adicionar item' }}
        </button>
        <RouterLink :to="{ name: 'wishlist', params: { wishlistId } }" class="button">
          Cancelar
        </RouterLink>
      </div>
    </form>
  </div>
</template>

<style lang="scss" scoped>
.item-form-page {
  &__back {
    margin-bottom: 20px;
  }

  &__title {
    margin-bottom: 24px;
  }
}
</style>
