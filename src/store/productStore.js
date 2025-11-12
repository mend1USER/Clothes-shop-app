import { defineStore } from 'pinia'
import { reactive } from 'vue'

export const useFilterStore = defineStore('filterStore', () => {
  // 💾 State
  const filters = reactive({
    sortBy: 'title',
    searchQuery: '',
    // 💡 gender здесь
    gender: '' 
  })

  // 🔄 Actions
  
  /**
   * Устанавливает или сбрасывает фильтр по полу.
   * @param {('male' | 'female')} newGender - Выбранный пол.
   */
  const setGenderFilter = (newGender) => {
    // Если кликнули по тому же полу, сбрасываем фильтр, иначе устанавливаем новый.
    filters.gender = filters.gender === newGender ? '' : newGender
  }
  
  // ... (другие экшены: setSortBy, setSearchQuery)

  return { 
    filters, 
    setGenderFilter
    // ...
  }
})