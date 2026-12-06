<script setup>
import { ref, onMounted } from 'vue'
import { useAxios } from '../composables/useAxios'
import WishlistItem from '../components/WishlistItem.vue'

const props = defineProps({
  wishlistId: {
    type: [String, Number],
    required: true,
  },
})

const { apiClient } = useAxios()

const wishlist = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')

async function fetchWishlist() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    // The wishlist detail endpoint already embeds the items that belong to
    // it, so one request gives us both the list's name and its contents.
    const response = await apiClient.get(`/wishlists/${props.wishlistId}`)
    wishlist.value = response.data
  } catch (error) {
    if (error.response?.status === 404) {
      errorMessage.value = 'Esta lista não foi encontrada. Ela pode ter sido removida.'
    } else {
      errorMessage.value =
        'Não foi possível carregar esta lista. Verifique se o backend está rodando e tente novamente.'
    }
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchWishlist)
</script>

<template>
  <div class="page wishlist-page">
    <RouterLink :to="{ name: 'dashboard' }" class="button button--ghost wishlist-page__back">
      ← Voltar para o dashboard
    </RouterLink>

    <p v-if="isLoading" class="state-message">Carregando sua lista...</p>

    <div v-else-if="errorMessage" class="state-message state-message--error">
      <p>{{ errorMessage }}</p>
      <button type="button" class="button" @click="fetchWishlist">Tentar novamente</button>
    </div>

    <template v-else-if="wishlist">
      <div class="wishlist-page__header">
        <div>
          <h1>{{ wishlist.name }}</h1>
          <p v-if="wishlist.description" class="wishlist-page__description">
            {{ wishlist.description }}
          </p>
        </div>
        <RouterLink
          :to="{ name: 'item-add', params: { wishlistId: wishlist.id } }"
          class="button button--primary"
        >
          + Adicionar item
        </RouterLink>
      </div>

      <p v-if="wishlist.items.length === 0" class="state-message">
        Esta lista ainda está vazia. Adicione o primeiro item que você deseja.
      </p>

      <ul v-else class="wishlist-page__list">
        <li v-for="item in wishlist.items" :key="item.id">
          <WishlistItem :item="item" />
        </li>
      </ul>
    </template>
  </div>
</template>

<style lang="scss" scoped>
@use '../styles/tokens' as *;

.wishlist-page {
  &__back {
    margin-bottom: 20px;
  }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 32px;
    flex-wrap: wrap;
  }

  &__description {
    color: $color-ink-muted;
    margin: 8px 0 0;
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}
</style>
