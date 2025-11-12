<!-- eslint-disable vue/multi-word-component-names -->



  <template>

      <div class="flex justify-between items-center mb-8">
        <h2 class="text-3xl font-bold">All Sneakers</h2>


        <div class="flex items-center gap-4">
          <select 
          @change="onChangeSort"
          
          class="py-2 px-3 border rounded-md focus:border-gray-500 focus:ring-1 focus:ring-gray-300 outline-none">
            <option value="name">По Названию</option>
            <option value="-price">По Цене(Дороже:)</option>
            <option value="price">По Цене(Дешевле:)</option>
          </select>


          <div class="relative">
            <img src="/search.svg" class="absolute left-3 top-2.5 w-5 h-5 opacity-50" alt="">
            <input
            @input="onChangeSearch"
             class="border border-gray-300 bg-gray-100 text-gray-800 rounded-md py-2 pl-10 pr-4 w-48 outline-none focus:border-gray-400 focus:bg-gray-100 focus:ring-0"
             type="text"
             placeholder="Поиск...">
          </div>
        </div>
      </div>
      </template>

      <script setup>
    
    const emit = defineEmits(['update:sort', 'update:search'])

function onChangeSort(event) {
  emit('update:sort', event.target.value)
}

function onChangeSearch(event) {
  emit('update:search', event.target.value)
}
    </script>