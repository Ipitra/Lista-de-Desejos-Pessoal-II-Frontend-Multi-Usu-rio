<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink
    :to="{ name: 'item-details', params: { wishlistId: item.wishlist_id, id: item.id } }"
    class="wishlist-item"
    :class="{ 'wishlist-item--purchased': item.purchased }"
  >
    <span class="wishlist-item__marker" aria-hidden="true"></span>

    <span class="wishlist-item__body">
      <span class="wishlist-item__name">{{ item.name }}</span>
      <span v-if="item.description" class="wishlist-item__description">
        {{ item.description }}
      </span>
    </span>

    <span
      class="wishlist-item__status"
      :class="{ 'wishlist-item__status--purchased': item.purchased }"
    >
      {{ item.purchased ? 'Comprado' : 'Desejado' }}
    </span>
  </RouterLink>
</template>

<style lang="scss" scoped>
@use '../styles/tokens' as *;

.wishlist-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border: 1px solid $color-line;
  border-radius: $radius-md;
  background: $color-paper-raised;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s ease;

  &:hover,
  &:focus-visible {
    border-color: $color-wish;
  }

  &--purchased {
    &:hover,
    &:focus-visible {
      border-color: $color-fulfilled;
    }
  }

  &__marker {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: $color-wish;

    .wishlist-item--purchased & {
      background: $color-fulfilled;
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  &__name {
    font-family: $font-display;
    font-size: 1.05rem;
    font-weight: 600;

    .wishlist-item--purchased & {
      color: $color-ink-muted;
      text-decoration: line-through;
      text-decoration-color: $color-line;
    }
  }

  &__description {
    font-size: 0.875rem;
    color: $color-ink-muted;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__status {
    flex: none;
    margin-left: auto;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 999px;
    background: $color-wish-soft;
    color: darken($color-wish, 20%);

    &--purchased {
      background: $color-fulfilled-soft;
      color: $color-fulfilled;
    }
  }
}
</style>
