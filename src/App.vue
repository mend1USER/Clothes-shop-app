<template>
  <Header @openCart="openDrawer"/>
  


  <DrawerCard :open="isDrawerOpen" @close="closeDrawer" :total-price="totalPrice"/>


  <div class="p-10">
    <router-view></router-view>
  </div>
  </template>
  
 

<script setup>
import Header from './components/Header.vue';
import DrawerCard from './components/DrawerCard.vue';

import {provide, ref, computed} from 'vue'

const cart = ref([])
const isDrawerOpen = ref(false)

const openDrawer = () => {
  isDrawerOpen.value = true
}

const closeDrawer = () => {
  isDrawerOpen.value = false
}

const addToCart = (product) => {
    cart.value.push(product)
    product.isAdded = true
  
}

const totalPrice = computed(() => {
    return cart.value.reduce((acc, product) => acc + product.price, 0)
})

const removeFromCart = (product) => {
   cart.value.splice(cart.value.indexOf(product), 1)
   product.isAdded = false
}

const onClikcAddPlusButton = (product) => {
  if(!product.isAdded) {
    addToCart(product)
  } else {
    removeFromCart(product)
  }

}



provide('cart', {
  cart,
  onClikcAddPlusButton,
  removeFromCart,
  totalPrice
})

</script>