<script setup>
import { ref } from 'vue'
import emailjs from '@emailjs/browser'
import logoUrl from '../assets/images/Images/ENABWODAHS_Logo.png'

const linkedinUrl = 'https://www.linkedin.com/in/summer-colbert-7a54831b5/'
const email = 'Sesolstice1997@yahoo.com'
const githubUrl = 'https://github.com/Enabwodahs1997'

// Form data
const formData = ref({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)
const submitStatus = ref('')
const errorMessage = ref('')

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_vrmh1kf'
const EMAILJS_TEMPLATE_ID = 'template_evn9y2m'
const EMAILJS_PUBLIC_KEY = 'dd-mAOMt9EEzpT3_v'

const sendEmail = async (e) => {
  e.preventDefault()
  
  // Trim whitespace and debug logging
  const name = formData.value.name.trim()
  const emailVal = formData.value.email.trim()
  const message = formData.value.message.trim()
  
  console.log('Form submission attempted')
  console.log('Name:', `"${name}"`, 'Length:', name.length)
  console.log('Email:', `"${emailVal}"`, 'Length:', emailVal.length)
  console.log('Message:', `"${message}"`, 'Length:', message.length)
  
  if (!name || !emailVal || !message) {
    errorMessage.value = 'Please fill in all fields'
    submitStatus.value = 'error'
    console.log('❌ Validation failed - missing fields')
    setTimeout(() => submitStatus.value = '', 3000)
    return
  }

  isSubmitting.value = true
  submitStatus.value = ''
  errorMessage.value = ''
  console.log('✓ Validation passed, sending email...')

  try {
    // EmailJS send function
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: name,
        from_email: emailVal,
        message: message,
        to_email: email
      },
      EMAILJS_PUBLIC_KEY
    )

    submitStatus.value = 'success'
    console.log('✓ Email sent successfully')
    // Clear form
    formData.value = { name: '', email: '', message: '' }
  } catch (error) {
    console.error('❌ Email send error:', error)
    errorMessage.value = error.message || 'Failed to send message'
    submitStatus.value = 'error'
  } finally {
    isSubmitting.value = false
    setTimeout(() => submitStatus.value = '', 5000)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Navigation -->
    <nav class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-3">
            <img :src="logoUrl" alt="Logo" class="h-16 w-16 object-contain" />
            <router-link to="/" class="text-2xl font-bold text-blue-600">MyApp</router-link>
          </div>
          <div class="flex gap-6">
            <router-link to="/" class="text-gray-700 hover:text-blue-600 font-medium">Home</router-link>
            <a href="#" class="text-gray-700 hover:text-blue-600 font-medium">About</a>
            <router-link to="/contact" class="text-blue-600 font-medium">Contact</router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Contact Section -->
    <section class="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h1 class="text-5xl font-bold text-gray-900 mb-4">Get In Touch</h1>
        <p class="text-xl text-gray-600">
          I'd love to hear from you! Connect with me on LinkedIn or send me a message.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <!-- Contact Info Card -->
        <div class="bg-white rounded-lg shadow-lg p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
          
          <!-- LinkedIn -->
          <div class="mb-6">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white text-2xl">
                💼
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">LinkedIn</h3>
                <p class="text-gray-600 text-sm">Professional Network</p>
              </div>
            </div>
            <a
              :href="linkedinUrl" 
              target="_blank"
              rel="noopener noreferrer"
              class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 mt-2"
            >
              Connect on LinkedIn
            </a>
          </div>

          <!-- Email -->
          <div class="mb-6">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-2xl">
                📧
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">Email</h3>
                <p class="text-gray-600 text-sm">{{ email }}</p>
              </div>
            </div>
            <a 
              :href="`mailto:${email}`"
              class="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 mt-2"
            >
              Send Email
            </a>
          </div>

          <!-- Location -->
          <div>
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white text-2xl">
                📍
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">Location</h3>
                <p class="text-gray-600 text-sm">Available for remote work</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-white rounded-lg shadow-lg p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
          
          <!-- Success/Error Messages -->
          <div v-if="submitStatus === 'success'" class="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            ✓ Message sent successfully! I'll get back to you soon.
          </div>
          <div v-if="submitStatus === 'error'" class="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            ✗ {{ errorMessage || 'Please fill in all fields.' }}
          </div>

          <form @submit="sendEmail" class="space-y-4">
            <div>
              <label for="name" class="block text-gray-700 font-semibold mb-2">Name</label>
              <input 
                type="text" 
                id="name"
                v-model="formData.name"
                :disabled="isSubmitting"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label for="email" class="block text-gray-700 font-semibold mb-2">Email</label>
              <input 
                type="email" 
                id="email"
                v-model="formData.email"
                :disabled="isSubmitting"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div>
              <label for="message" class="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea 
                id="message"
                v-model="formData.message"
                :disabled="isSubmitting"
                rows="4"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="Your message..."
                required
              ></textarea>
            </div>
            <button 
              type="submit"
              :disabled="isSubmitting"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Social Links -->
      <div class="bg-white rounded-lg shadow-lg p-8">
        <h2 class="text-2xl font-bold text-gray-900 text-center mb-6">Follow Me</h2>
        <div class="flex justify-center gap-4">
          <a 
            :href="linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white text-2xl transition duration-300"
            title="LinkedIn"
          >
            💼
          </a>
          <a 
            :href="githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="w-14 h-14 bg-gray-800 hover:bg-gray-900 rounded-full flex items-center justify-center text-white text-2xl transition duration-300"
            title="GitHub"
          >
            💻
          </a>
          <a 
            href="#"
            class="w-14 h-14 bg-pink-600 hover:bg-pink-700 rounded-full flex items-center justify-center text-white text-2xl transition duration-300"
            title="Portfolio"
          >
            🎨
          </a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2026 MyApp. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>
