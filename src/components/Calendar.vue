<script setup>
import { ref, computed } from 'vue'
import moment from 'moment'

const currentDate = ref(moment())
const selectedDate = ref(null)

const monthNames = moment.months()
const dayNames = moment.weekdaysShort()

const currentMonth = computed(() => currentDate.value.month())
const currentYear = computed(() => currentDate.value.year())

const daysInMonth = computed(() => {
  return currentDate.value.daysInMonth()
})

const firstDayOfMonth = computed(() => {
  return moment(currentDate.value).startOf('month').day()
})

const calendarDays = computed(() => {
  const days = []
  // Add empty cells for days before month starts
  for (let i = 0; i < firstDayOfMonth.value; i++) {
    days.push(null)
  }
  // Add all days of the month
  for (let day = 1; day <= daysInMonth.value; day++) {
    days.push(day)
  }
  return days
})

const isToday = (day) => {
  if (!day) return false
  return moment().isSame(moment(currentDate.value).date(day), 'day')
}

const isSelected = (day) => {
  if (!day || !selectedDate.value) return false
  return selectedDate.value.isSame(moment(currentDate.value).date(day), 'day')
}

const selectDate = (day) => {
  if (day) {
    selectedDate.value = moment(currentDate.value).date(day)
  }
}

const previousMonth = () => {
  currentDate.value = moment(currentDate.value).subtract(1, 'month')
}

const nextMonth = () => {
  currentDate.value = moment(currentDate.value).add(1, 'month')
}

const goToToday = () => {
  currentDate.value = moment()
  selectedDate.value = null
}

</script>

<template>
  <div class="bg-white rounded-lg shadow-lg p-6 max-w-md">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <button 
        @click="previousMonth"
        class="text-gray-600 hover:text-gray-900 text-xl font-bold"
      >
        &#10094;
      </button>
      <h2 class="text-2xl font-bold text-gray-800">
        {{ monthNames[currentMonth] }} {{ currentYear }}
      </h2>
      <button 
        @click="nextMonth"
        class="text-gray-600 hover:text-gray-900 text-xl font-bold"
      >
        &#10095;
      </button>
    </div>

    <!-- Day names -->
    <div class="grid grid-cols-7 gap-2 mb-4">
      <div v-for="day in dayNames" :key="day" class="text-center font-semibold text-gray-600 text-sm">
        {{ day }}
      </div>
    </div>

    <!-- Calendar days -->
    <div class="grid grid-cols-7 gap-2 mb-6">
      <div 
        v-for="(day, index) in calendarDays" 
        :key="index"
        @click="selectDate(day)"
        class="aspect-square flex items-center justify-center rounded-lg font-semibold cursor-pointer transition duration-200"
        :class="{
          'bg-gray-200 text-gray-400 cursor-default': !day,
          'bg-green-500 text-white ring-2 ring-green-700': isSelected(day),
          'bg-blue-500 text-white ring-2 ring-blue-700': isToday(day) && !isSelected(day),
          'bg-gray-100 text-gray-800 hover:bg-gray-200': day && !isToday(day) && !isSelected(day)
        }"
      >
        {{ day }}
      </div>
    </div>

    <!-- Selected date display -->
    <div v-if="selectedDate" class="text-center mb-6 p-4 bg-green-50 rounded-lg">
      <p class="text-gray-600 text-sm">Selected Date:</p>
      <p class="text-xl font-bold text-green-600">
        {{ selectedDate.format('MMMM D, YYYY') }}
      </p>
    </div>

    <!-- Today button -->
    <button 
      @click="goToToday"
      class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-300"
    >
      Today
    </button>
  </div>
</template>
