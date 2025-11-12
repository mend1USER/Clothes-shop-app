<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { onMounted, ref } from 'vue';
import CartItemList from '@/components/CartItemList.vue';
import axios from 'axios';


const favorites = ref([])
 
onMounted( async () => {
 try {
    const {data} = await axios.get('https://e59ff3ed5d4be313.mokky.dev/favorites?_relations=products')
 favorites.value = data.map((obj) => obj.product)
 } catch (err) {
    console.log(err)
    
 }
})

</script>

<template>
    <div>
        <h2 class="text-3xl font-bold mb-8">My Favorites</h2>


        <CartItemList :products="favorites" is-favorites />
    </div>
</template>