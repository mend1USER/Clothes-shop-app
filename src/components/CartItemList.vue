<script setup>
import CardList from './CardList.vue';

defineProps({
    products: Array,
    isFavorites: Boolean
})

const emit = defineEmits(['onClickAdd', 'addToFavorite'])

</script>

<template>
      <div class="flex justify-center">

  <div class="grid grid-cols-4 gap-6 max-w-7xl p-4">
    <CardList 
        v-for="product in products"
        :key="product.id"
        :id="product.id"
        :imageUrl="product.imageUrl"
        :title="product.title"
        :price="product.price"
        :onClickAdd="isFavorites ? null : () => emit('onClickAdd', product)"
        :addToFavorite="isFavorites ? null : () => emit('addToFavorite', product)"
        :isFavorite="product.isFavorite"
        :isAdded="product.isAdded"/>
    </div>
    </div>
</template>