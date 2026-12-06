<script setup>
import { ref, onMounted } from 'vue'
import { useAxios } from '../composables/useAxios'
import WishlistCard from '../components/WishlistCard.vue'

const { apiClient } = useAxios()

const wishlists = ref([])
const isLoading = ref(true)
const loadErrorMessage = ref('')

const newListName = ref('')
const isCreating = ref(false)
const createErrorMessage = ref('')

const savingId = ref(null)
const deletingId = ref(null)
const actionErrorMessage = ref('')

async function fetchWishlists() {
  isLoading.value = true
  loadErrorMessage.value = ''

  try {
    const response = await apiClient.get('/wishlists')
    wishlists.value = response.data.wishlists
  } catch (error) {
    loadErrorMessage.value =
      'Não foi possível carregar suas listas. Verifique sua conexão e tente novamente.'
  } finally {
    isLoading.value = false
  }
}

async function handleCreate() {
  const name = newListName.value.trim()
  if (!name) {
    createErrorMessage.value = 'Dê um nome para a nova lista.'
    return
  }

  isCreating.value = true
  createErrorMessage.value = ''

  try {
    const response = await apiClient.post('/wishlists', { name })
    wishlists.value.push({ id: response.data.id, name, description: null, items: [] })
    newListName.value = ''
  } catch (error) {
    createErrorMessage.value = 'Não foi possível criar a lista. Tente novamente.'
  } finally {
    isCreating.value = false
  }
}

async function handleRename(wishlist, newName) {
  savingId.value = wishlist.id
  actionErrorMessage.value = ''

  try {
    await apiClient.put(`/wishlists/${wishlist.id}`, { name: newName })
    wishlist.name = newName
  } catch (error) {
    actionErrorMessage.value = 'Não foi possível renomear a lista. Tente novamente.'
  } finally {
    savingId.value = null
  }
}

async function handleDelete(wishlist) {
  deletingId.value = wishlist.id
  actionErrorMessage.value = ''

  try {
    await apiClient.delete(`/wishlists/${wishlist.id}`)
    wishlists.value = wishlists.value.filter((item) => item.id !== wishlist.id)
  } catch (error) {
    actionErrorMessage.value = 'Não foi possível excluir a lista. Tente novamente.'
  } finally {
    deletingId.value = null
  }
}

onMounted(fetchWishlists)
</script>

<template>
  <div class="page dashboard-page">
    <div class="section-header">
      <h1>Minhas listas</h1>
    </div>

    <form class="card inline-form dashboard-page__create-form" @submit.prevent="handleCreate">
      <div class="form-field">
        <label for="new-list-name">Nova lista</label>
        <input
          id="new-list-name"
          v-model="newListName"
          type="text"
          maxlength="120"
          placeholder="Ex.: Aniversário, Casa nova..."
          :disabled="isCreating"
        />
      </div>
      <button type="submit" class="button button--primary" :disabled="isCreating">
        {{ isCreating ? 'Criando...' : '+ Criar lista' }}
      </button>
    </form>
    <p v-if="createErrorMessage" class="state-message state-message--error">
      {{ createErrorMessage }}
    </p>

    <p v-if="isLoading" class="state-message">Carregando suas listas...</p>

    <div v-else-if="loadErrorMessage" class="state-message state-message--error">
      <p>{{ loadErrorMessage }}</p>
      <button type="button" class="button" @click="fetchWishlists">Tentar novamente</button>
    </div>

    <p v-else-if="wishlists.length === 0" class="state-message">
      Você ainda não tem nenhuma lista. Crie a primeira acima.
    </p>

    <template v-else>
      <p v-if="actionErrorMessage" class="state-message state-message--error">
        {{ actionErrorMessage }}
      </p>

      <ul class="dashboard-page__list">
        <WishlistCard
          v-for="wishlist in wishlists"
          :key="wishlist.id"
          :wishlist="wishlist"
          :is-saving="savingId === wishlist.id"
          :is-deleting="deletingId === wishlist.id"
          @rename="(newName) => handleRename(wishlist, newName)"
          @delete="handleDelete(wishlist)"
        />
      </ul>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.dashboard-page {
  &__create-form {
    margin-bottom: 12px;
  }

  &__list {
    list-style: none;
    margin: 24px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}
</style>
