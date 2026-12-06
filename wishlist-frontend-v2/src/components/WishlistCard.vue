<script setup>
import { ref } from 'vue'

const props = defineProps({
  wishlist: {
    type: Object,
    required: true,
  },
  isSaving: {
    type: Boolean,
    default: false,
  },
  isDeleting: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['rename', 'delete'])

const isEditing = ref(false)
const draftName = ref(props.wishlist.name)

function startEditing() {
  draftName.value = props.wishlist.name
  isEditing.value = true
}

function cancelEditing() {
  isEditing.value = false
}

function confirmRename() {
  const trimmed = draftName.value.trim()
  if (!trimmed || trimmed === props.wishlist.name) {
    isEditing.value = false
    return
  }
  emit('rename', trimmed)
}

function handleDelete() {
  const confirmed = window.confirm(
    `Excluir a lista "${props.wishlist.name}"? Todos os itens dela também serão removidos.`,
  )
  if (confirmed) {
    emit('delete')
  }
}
</script>

<template>
  <li class="wishlist-card">
    <template v-if="isEditing">
      <form class="wishlist-card__edit-form" @submit.prevent="confirmRename">
        <input
          v-model="draftName"
          type="text"
          maxlength="120"
          required
          class="wishlist-card__edit-input"
          :disabled="isSaving"
        />
        <div class="button-row">
          <button type="submit" class="button button--primary" :disabled="isSaving">
            {{ isSaving ? 'Salvando...' : 'Salvar' }}
          </button>
          <button type="button" class="button" :disabled="isSaving" @click="cancelEditing">
            Cancelar
          </button>
        </div>
      </form>
    </template>

    <template v-else>
      <RouterLink
        :to="{ name: 'wishlist', params: { wishlistId: wishlist.id } }"
        class="wishlist-card__link"
      >
        <span class="wishlist-card__name">{{ wishlist.name }}</span>
        <span class="wishlist-card__count">
          {{ wishlist.items?.length ?? 0 }} {{ wishlist.items?.length === 1 ? 'item' : 'itens' }}
        </span>
      </RouterLink>

      <div class="button-row wishlist-card__actions">
        <button type="button" class="button" @click="startEditing">Editar</button>
        <button
          type="button"
          class="button button--danger"
          :disabled="isDeleting"
          @click="handleDelete"
        >
          {{ isDeleting ? 'Excluindo...' : 'Excluir' }}
        </button>
      </div>
    </template>
  </li>
</template>

<style lang="scss" scoped>
@use '../styles/tokens' as *;

.wishlist-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 18px 20px;
  border: 1px solid $color-line;
  border-radius: $radius-md;
  background: $color-paper-raised;

  &__link {
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-decoration: none;
    color: inherit;
    min-width: 0;

    &:hover .wishlist-card__name {
      text-decoration: underline;
    }
  }

  &__name {
    font-family: $font-display;
    font-size: 1.1rem;
    font-weight: 600;
  }

  &__count {
    font-size: 0.8rem;
    color: $color-ink-muted;
  }

  &__actions {
    flex: none;
  }

  &__edit-form {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    flex: 1;
  }

  &__edit-input {
    flex: 1 1 200px;
    border: 1px solid $color-line;
    border-radius: $radius-sm;
    padding: 8px 12px;
    background: $color-paper;
    color: $color-ink;

    &:focus-visible {
      border-color: $color-fulfilled;
    }
  }
}
</style>
