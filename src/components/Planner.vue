<script setup>
import { ref, computed, watch } from 'vue'
import logoUrl from '../assets/images/Images/ENABWODAHS_Logo.png'

const toLocalDateString = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const parseLocalDate = (dateString) => {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day)
}

const selectedDate = ref(toLocalDateString(new Date()))
const entries = ref([])
const entryTitle = ref('')
const entryNotes = ref('')
const entryTime = ref('')
const statusMessage = ref('')
const errorMessage = ref('')

const googleAccessToken = ref('')
const tokenClient = ref(null)

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

const STORAGE_KEY = 'plannerEntries'

const formattedDate = computed(() => {
  const date = parseLocalDate(selectedDate.value)
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const loadEntries = () => {
  const raw = localStorage.getItem(STORAGE_KEY)
  const data = raw ? JSON.parse(raw) : {}
  entries.value = data[selectedDate.value] || []
}

const saveEntries = (newEntries) => {
  const raw = localStorage.getItem(STORAGE_KEY)
  const data = raw ? JSON.parse(raw) : {}
  data[selectedDate.value] = newEntries
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  entries.value = newEntries
}

const addEntry = () => {
  if (!entryTitle.value.trim() || !entryNotes.value.trim()) {
    statusMessage.value = 'Please add a title and notes before saving.'
    setTimeout(() => (statusMessage.value = ''), 3000)
    return
  }

  const newEntry = {
    id: crypto.randomUUID(),
    title: entryTitle.value.trim(),
    notes: entryNotes.value.trim(),
    time: entryTime.value.trim(),
    createdAt: new Date().toISOString()
  }

  const updated = [newEntry, ...entries.value]
  saveEntries(updated)

  if (googleAccessToken.value) {
    createCalendarEvent(newEntry)
  }

  entryTitle.value = ''
  entryNotes.value = ''
  entryTime.value = ''
  statusMessage.value = 'Saved!'
  setTimeout(() => (statusMessage.value = ''), 2000)
}

const removeEntry = (id) => {
  const updated = entries.value.filter((entry) => entry.id !== id)
  saveEntries(updated)
}

watch(selectedDate, () => {
  loadEntries()
})

loadEntries()

const loadGoogleIdentityScript = () => {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve()
      return
    }

    const existing = document.querySelector('script[data-google-identity]')
    if (existing) {
      existing.addEventListener('load', resolve)
      existing.addEventListener('error', reject)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.dataset.googleIdentity = 'true'
    script.onload = resolve
    script.onerror = reject
    document.head.appendChild(script)
  })
}

const initGoogleClient = async () => {
  if (!GOOGLE_CLIENT_ID) {
    errorMessage.value = 'Missing Google Client ID. Set VITE_GOOGLE_CLIENT_ID in your .env file.'
    return
  }

  await loadGoogleIdentityScript()

  tokenClient.value = window.google.accounts.oauth2.initTokenClient({
    client_id: GOOGLE_CLIENT_ID,
    scope: 'https://www.googleapis.com/auth/calendar.events',
    callback: (response) => {
      if (response?.access_token) {
        googleAccessToken.value = response.access_token
        statusMessage.value = 'Google Calendar connected.'
        errorMessage.value = ''
        setTimeout(() => (statusMessage.value = ''), 2000)
      }
    }
  })
}

const connectGoogleCalendar = async () => {
  try {
    errorMessage.value = ''
    await initGoogleClient()
    if (!tokenClient.value) {
      errorMessage.value = 'Google sign-in not ready. Check your VITE_GOOGLE_CLIENT_ID and reload.'
      return
    }
    tokenClient.value.requestAccessToken({ prompt: 'consent' })
  } catch (error) {
    console.error('Google auth error:', error)
    errorMessage.value = 'Unable to connect to Google Calendar.'
  }
}

const disconnectGoogleCalendar = () => {
  googleAccessToken.value = ''
  statusMessage.value = 'Google Calendar disconnected.'
  setTimeout(() => (statusMessage.value = ''), 2000)
}

const buildEventPayload = (entry) => {
  const date = selectedDate.value

  if (entry.time) {
    const [hour, minute] = entry.time.split(':').map(Number)
    const start = new Date(parseLocalDate(date))
    start.setHours(hour, minute, 0, 0)
    const end = new Date(start)
    end.setHours(start.getHours() + 1)

    return {
      summary: entry.title,
      description: entry.notes,
      start: {
        dateTime: start.toISOString()
      },
      end: {
        dateTime: end.toISOString()
      }
    }
  }

  const nextDate = new Date(parseLocalDate(date))
  nextDate.setDate(nextDate.getDate() + 1)

  return {
    summary: entry.title,
    description: entry.notes,
    start: { date },
    end: { date: toLocalDateString(nextDate) }
  }
}

const createCalendarEvent = async (entry) => {
  try {
    const payload = buildEventPayload(entry)
    const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${googleAccessToken.value}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      const err = await response.json()
      throw new Error(err?.error?.message || 'Failed to create event')
    }

    statusMessage.value = 'Saved and added to Google Calendar.'
    setTimeout(() => (statusMessage.value = ''), 2000)
  } catch (error) {
    console.error('Calendar event error:', error)
    errorMessage.value = 'Saved locally, but Google Calendar failed.'
  }
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100">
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
            <router-link to="/planner" class="text-blue-600 font-medium">Planner</router-link>
            <router-link to="/contact" class="text-gray-700 hover:text-blue-600 font-medium">Contact</router-link>
          </div>
        </div>
      </div>
    </nav>

    <section class="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div class="mb-10">
        <h1 class="text-4xl font-bold text-gray-900">Daily Planner</h1>
        <p class="text-lg text-gray-600 mt-2">Select a day, then capture reminders and important notes.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Date & Summary -->
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4">Select a Day</h2>
          <input
            v-model="selectedDate"
            type="date"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <div class="mt-6 space-y-3">
            <button
              v-if="!googleAccessToken"
              @click="connectGoogleCalendar"
              class="w-full bg-white border border-gray-300 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 transition"
            >
              Connect Google Calendar
            </button>
            <button
              v-else
              @click="disconnectGoogleCalendar"
              class="w-full bg-gray-100 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition"
            >
              Disconnect Google Calendar
            </button>
            <p class="text-xs text-gray-500">
              Your reminders will be added to your primary Google Calendar after you connect.
            </p>
          </div>

          <div class="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
            <p class="text-sm text-blue-700 font-semibold">Selected Date</p>
            <p class="text-xl font-bold text-blue-900 mt-1">{{ formattedDate }}</p>
          </div>

          <div class="mt-6">
            <h3 class="text-lg font-semibold text-gray-900">Today’s Focus</h3>
            <p class="text-gray-600 mt-2">Keep your most important reminders at the top. Add notes to stay organized.</p>
          </div>
        </div>

        <!-- Entry Form -->
        <div class="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-semibold text-gray-900">Add Reminder</h2>
            <span v-if="statusMessage" class="text-sm text-green-600 font-semibold">{{ statusMessage }}</span>
          </div>
          <p v-if="errorMessage" class="mb-4 text-sm text-red-600 font-semibold">{{ errorMessage }}</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2" for="entry-title">Title</label>
              <input
                id="entry-title"
                v-model="entryTitle"
                type="text"
                placeholder="Doctor appointment"
                class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2" for="entry-time">Time (optional)</label>
              <input
                id="entry-time"
                v-model="entryTime"
                type="time"
                class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div class="mt-4">
            <label class="block text-sm font-semibold text-gray-700 mb-2" for="entry-notes">Notes</label>
            <textarea
              id="entry-notes"
              v-model="entryNotes"
              rows="4"
              placeholder="Add any important details or reminders..."
              class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            ></textarea>
          </div>

          <button
            @click="addEntry"
            class="mt-6 w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-300"
          >
            Save Reminder
          </button>
        </div>
      </div>

      <!-- Entries List -->
      <div class="mt-10 bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-semibold text-gray-900">Reminders for {{ formattedDate }}</h2>
          <span class="text-sm text-gray-500">{{ entries.length }} item(s)</span>
        </div>

        <div v-if="entries.length === 0" class="text-gray-500">No reminders yet. Add one above to get started.</div>

        <div class="space-y-4">
          <div
            v-for="entry in entries"
            :key="entry.id"
            class="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div>
              <div class="flex items-center gap-2">
                <h3 class="text-lg font-semibold text-gray-900">{{ entry.title }}</h3>
                <span v-if="entry.time" class="text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{{ entry.time }}</span>
              </div>
              <p class="text-gray-600 mt-2">{{ entry.notes }}</p>
            </div>
            <button
              @click="removeEntry(entry.id)"
              class="text-red-600 hover:text-red-700 font-semibold"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2026 MyApp. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>
