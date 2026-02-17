<script setup>
import Calendar from './Calendar.vue'
import logoUrl from '../assets/images/Images/ENABWODAHS_Logo.png'
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Navigation -->
    <nav class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-3">
            <img :src="logoUrl" alt="Logo" class="h-20 w-20 object-contain" />
            <router-link to="/" class="text-2xl font-bold text-purple-600">MyPortfolio</router-link>
          </div>
          <div class="flex gap-6">
            <router-link to="/" class="text-gray-700 hover:text-purple-600 font-medium">Home</router-link>
            <a href="#" class="text-gray-700 hover:text-purple-600 font-medium">About</a>
            <router-link to="/contact" class="text-gray-700 hover:text-purple-600 font-medium">Contact</router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Left Content -->
        <div>
          <h2 class="text-5xl font-bold text-gray-900 mb-4">Welcome to Your App</h2>
          <p class="text-xl text-gray-600 mb-6">
            Stay organized and keep track of your schedule with our interactive calendar. Plan your days, manage your time, and achieve your goals.
          </p>
          <div class="flex gap-4">
            <router-link
              to="/planner"
              class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300"
            >
              Get Started
            </router-link>
            <button class="bg-white hover:bg-gray-100 text-blue-600 border-2 border-blue-600 font-bold py-3 px-8 rounded-lg transition duration-300">
              Learn More
            </button>
          </div>
        </div>

        <!-- Right Content - Calendar -->
        <div class="flex justify-center">
          <Calendar />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="bg-white py-16 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 class="text-4xl font-bold text-center text-gray-900 mb-12">Why Choose Us?</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-blue-50 p-8 rounded-lg">
            <div class="text-4xl mb-4">📅</div>
            <h4 class="text-2xl font-bold text-gray-900 mb-3">Easy Scheduling</h4>
            <p class="text-gray-600">Navigate through months effortlessly with our intuitive calendar interface.</p>
          </div>
          <div class="bg-indigo-50 p-8 rounded-lg">
            <div class="text-4xl mb-4">⚡</div>
            <h4 class="text-2xl font-bold text-gray-900 mb-3">Fast & Responsive</h4>
            <p class="text-gray-600">Built with Vue 3 and Tailwind CSS for optimal performance and smooth interactions.</p>
          </div>
          <div class="bg-purple-50 p-8 rounded-lg">
            <div class="text-4xl mb-4">🎨</div>
            <h4 class="text-2xl font-bold text-gray-900 mb-3">Beautiful Design</h4>
            <p class="text-gray-600">Modern, clean design that looks great on all devices and screen sizes.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2026 MyApp. All rights reserved. | <router-link to="/privacy" class="hover:underline">Privacy Policy</router-link> | <router-link to="/terms" class="hover:underline">Terms of Service</router-link></p>
      </div>
    </footer>
  </div>
</template>
