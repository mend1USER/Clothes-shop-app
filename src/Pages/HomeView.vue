<script setup>
import {onMounted, inject, reactive, ref, watch} from 'vue'
import { useFilterStore } from '@/store/productStore' // 💡 Используем ОДИН стор
import CardItemList from '../components/CartItemList.vue'
import Selector from '@/components/Selector.vue';
import axios from 'axios';


const products = ref([])
const filterStore = useFilterStore()
const filters = reactive({
  sortBy: 'title',
  searchQuery: ''
})


const addToFavorite = async(product) => {
  try {

    if(!product.isFavorite) {
      const obj = {
        product_id: product.id,
        product
      }

      product.isFavorite = true

      const {data} = await axios.post('https://e59ff3ed5d4be313.mokky.dev/favorites ', obj) 

      product.favoriteId = data.id
    } else {
      product.isFavorite = false
    await axios.delete(`https://e59ff3ed5d4be313.mokky.dev/favorites/${product.favoriteId}`)
    product.favoriteId = null
    }
    
  } catch (err) {
    console.log(err)
    
  }
}



const fetchFavorites = async() => {
  try {
    const {data: favorites} = await axios.get('https://e59ff3ed5d4be313.mokky.dev/favorites')
    products.value =  products.value.map((product) => {
      const favorite = favorites.find((favorite) => favorite.product_id === product.id)

      if(!favorite) {
        return product
      }

      return{
        ...product,
        isFavorite: true,
        favoriteId: favorite.id
      }
    })
    console.log(favorites)

    
     
  } catch (err) {
    console.log(err)
    
  }
}

const getData = async() => {
 try {
  const params = {
    sortBy: filterStore.filters.sortBy
  }


  if(filterStore.filters.searchQuery) {
    params.title = `*${filterStore.filters.searchQuery}*`
  }

  if(filterStore.filters.gender) {
    params.gender = filterStore.filters.gender // 'male' или 'female'
  }
  const {data} = await axios.get('https://e59ff3ed5d4be313.mokky.dev/products', {params})

products.value = data.map((obj) => ({
 ...obj,
 isFavorite: false,
 isAdded: false,
 favoriteId: null
}))

console.log(products.value)
  
 } catch (err) {
  console.log(err)
  
 }
}


const onClickAdd = (product) => {
  onClikcAddPlusButton(product)
}


onMounted(async() => {
  await  getData(),
  await fetchFavorites()
})
watch( () => filterStore.filters, getData, {deep: true})

const {onClikcAddPlusButton} = inject('cart')

</script>

<template>
  <div class="flex justify-center">
    <div class="max-w-6xl w-full p-4">

 
    <Selector 
    v-model:sort="filterStore.filters.sortBy"
    v-model:search="filterStore.filters.searchQuery"
    
    />

    <CardItemList :products="products" @add-to-favorite="addToFavorite" @on-click-add="onClickAdd"/>
    </div>
    </div>
</template>