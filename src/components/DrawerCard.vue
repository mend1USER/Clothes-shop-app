<template>
    <div>
        <TransitionRoot as="template" :show="props.open">
            <Dialog class="relative z-10" @close="emit('close')">
                <TransitionChild as="template" enter="ease-in-out duration-500" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in-out duration-500" leave-from="opacity-100" leave-to="opacity-0">
                    <div class="fixed inset-0 bg-gray-500/75 transition-opacity" />
                </TransitionChild>

                <div class="fixed inset-0 overflow-hidden">
                    <div class="absolute inset-0 overflow-hidden">
                        <div class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
                            <TransitionChild as="template" enter="transform transition ease-out duration-500" enter-from="translate-x-full" enter-to="translate-x-0" leave="transition transform ease-in duration-500" leave-from="translate-x-0 opacity-100" leave-to="translate-x-full opacity-0">
                                <DialogPanel class="pointer-events-auto w-screen max-w-md">
                                    <div class="flex h-full flex-col overflow-y-auto bg-white shadow-xl">
                                        <div class="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                                            <div class="flex items-start justify-between">
                                                <DialogTitle class="text-lg font-medium text-gray-900">Shopping Cart</DialogTitle>
                                                <div class="ml-3 flex h-7 items-center">
                                                    <button type="button" class="relative -m-2 p-2 text-gray-400 hover:text-gray-500" @click="emit('close')" >
                                                        <span class="absolute -inset-0.5" />
                                                        <span class="sr-only">Close Panel</span>
                                                        <XMarkIcon class="size-6" aria-hidde="true"/>
                                                    </button>
                                                </div>
                                            </div>

                                            <div class="mt-8">
                                                <div class="flow-root">
                                                    <div v-if="!totalPrice || orderId" class="flex h-full justify-center">
                                                        <InfoBlock 
                                                        v-if="!totalPrice && !orderId"
                                                        class="flex items-center justify-center"
                                                        title="Ваша Корзина Пуста"
                                                        description="Добавьте Хотя бы Один Товар, чтобы сделать Заказ"
                                                        image-url="/package-icon.png"
                                                        />
                                                    </div>
                                                    <div v-if="!totalPrice || orderId" class="flex h-full justify-center">
                                                        <InfoBlock 
                                                        v-if="orderId"
                                                        class="flex items-center justify-center"
                                                        title="Заказ Оформлен"
                                                        :description="`Ваш Заказ Номер #${orderId} скоро будет передан Курьерской Службе`"
                                                        image-url="/order-success-icon.png"
                                                        />
                                                    </div>
                                                    <ul role="list" class="-my-6 divide-y divide-gray-200">
                                                        <li v-for="product in cart" :key="product.id" class="flex py-6">
                                                            <div class="size-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
                                                                <img :src="product.imageUrl" alt="Pic" class="size-full object-cover" />
                                                            </div>

                                                            <div class="ml-4 flex flex-1 flex-col">
                                                                <div>
                                                                    <div class="flex justify-between text-base font-medium text-gray-900">
                                                                        <h3>
                                                                            <a>{{ product.title }}</a>
                                                                        </h3>
                                                                        <p class="ml-4">{{ product.price }}</p>
                                                                    </div>
                                                                    <p class="mt-1 text-sm text-gray-500">Orange | Blue</p>
                                                                </div>
                                                                <div class="flex flex-1 items=end justify-between text-sn">
                                                                    <p class="text-gray-500">Qty | 2</p>

                                                                    <div class="flex">
                                                                        <button @click="onClickProductRemoveFromCart(product)" type="button" class="font-medium text-indigo-600 hover:text-indigo-500">Remove</button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="border-t border-gray-200 px-4 py-6 sm:px-6">
                                            <div class="flex justify-between text-base font-medium text-gray-900">
                                                <p>Subtotal</p>
                                                <p>${{props.totalPrice}}.00</p>
                                            </div>
                                            <p class="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                                            <div class="mt-6">
                                                <button href="#" :disabled="buttonIsDisabled" @click="createOrder" class="disabled:bg-slate-400 flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:bg-indigo-700">Checkout</button>
                                            </div>
                                            <div class="mt-6 flex justify-center text-center text-sm text-gray-500">
                                                <p>
                                                    Or {{ '  ' }}
                                                    <button type="button" class="font-medium text-indigo-600 hover:text-indigo-500" @click="emit('close')" >
                                                        Continue Shopping
                                                        <span aria-hidden="true">&rarr</span>
                                                    </button>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
    </div>
</template>




<script setup>
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue';
import { XMarkIcon } from '@heroicons/vue/24/outline';
import axios from 'axios';
import { ref, inject, computed } from 'vue';
import InfoBlock from './InfoBlock.vue';


const isCreating = ref(false)
const orderId = ref(null)
const {cart, removeFromCart, } = inject('cart')


const props = defineProps({
   open: Boolean,
   totalPrice: Number,
   buttonIsDisabled: Boolean
})
const emit = defineEmits(['close'])

const onClickProductRemoveFromCart = (product) => {
    removeFromCart(product)
    product.isAdded = false
}

const createOrder = async() => {
try {
    isCreating.value = true

    const {data} = await axios.post('https://e59ff3ed5d4be313.mokky.dev/orders', {
       items: cart.value,
       totalPrice: props.totalPrice.value
    })

    cart.value = []

    orderId.value = data.id
} catch (error) {
    console.log(error)
} finally {
    isCreating.value = false
} console.log(cart.value)}

const cartIsEmpty = computed(() => cart.value.length === 0)

const buttonIsDisabled = computed(() => isCreating.value || cartIsEmpty.value)


</script>