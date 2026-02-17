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
            <router-link to="/planner" class="text-gray-700 hover:text-blue-600 font-medium">Planner</router-link>
            <router-link to="/contact" class="text-gray-700 hover:text-blue-600 font-medium">Contact</router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Privacy Policy Content -->
    <section class="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div class="bg-white rounded-lg shadow-lg p-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
        <p class="text-gray-600 mb-8">Last updated: January 30, 2026</p>

        <div class="space-y-6 text-gray-700">
          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Introduction</h2>
            <p>
              Welcome to MyApp ("we," "our," or "us"). This Privacy Policy explains how we collect, use, and protect your information when you use our daily planner application.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Information We Collect</h2>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Local Storage</h3>
            <p class="mb-3">
              Your planner entries (titles, notes, times, and dates) are stored locally in your browser's localStorage. This data never leaves your device unless you explicitly connect to Google Calendar.
            </p>
            
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Google Calendar Integration</h3>
            <p>
              When you choose to connect Google Calendar, we request access to:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Create events in your Google Calendar</li>
              <li>Access to the calendar.events scope</li>
            </ul>
            <p class="mt-3">
              We only use this access to add events you create in the planner to your Google Calendar. We do not read, modify, or delete existing calendar events.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">How We Use Your Information</h2>
            <ul class="list-disc list-inside ml-4 space-y-2">
              <li>To provide and maintain our planner service</li>
              <li>To sync your planner entries with Google Calendar (only when you authorize it)</li>
              <li>To improve our application functionality</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Data Storage and Security</h2>
            <p class="mb-3">
              <strong>Local Data:</strong> All planner entries are stored locally in your browser. We do not have access to this data, and it is not transmitted to our servers.
            </p>
            <p>
              <strong>Google Calendar:</strong> When you connect to Google Calendar, we use OAuth 2.0 for secure authentication. Your Google credentials are never stored by our application. Access tokens are managed by Google's secure infrastructure.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Third-Party Services</h2>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Google Calendar API</h3>
            <p class="mb-3">
              Our application uses Google Calendar API to add events to your calendar. Google's use of information received from their APIs will adhere to the 
              <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" class="text-blue-600 hover:underline">Google API Services User Data Policy</a>, 
              including the Limited Use requirements.
            </p>
            
            <h3 class="text-xl font-semibold text-gray-800 mb-2">EmailJS</h3>
            <p>
              We use EmailJS for contact form submissions. When you submit the contact form, your name, email, and message are sent through EmailJS to deliver the message to us.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Your Rights and Choices</h2>
            <p>You have the right to:</p>
            <ul class="list-disc list-inside ml-4 space-y-2">
              <li><strong>Disconnect Google Calendar:</strong> You can disconnect Google Calendar integration at any time by clicking the "Disconnect" button</li>
              <li><strong>Revoke Access:</strong> You can revoke our app's access to your Google account at any time through your <a href="https://myaccount.google.com/permissions" target="_blank" class="text-blue-600 hover:underline">Google Account permissions</a></li>
              <li><strong>Delete Local Data:</strong> You can clear all planner data by clearing your browser's localStorage or cache</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Data Retention</h2>
            <p class="mb-3">
              <strong>Local Storage:</strong> Your planner entries remain in your browser until you manually delete them or clear your browser data.
            </p>
            <p>
              <strong>Google Calendar:</strong> Events created in your Google Calendar remain there according to Google's data retention policies. We do not store copies of calendar events.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Children's Privacy</h2>
            <p>
              Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us through our 
              <router-link to="/contact" class="text-blue-600 hover:underline">contact page</router-link>.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Limited Use Disclosure</h2>
            <p>
              MyApp's use and transfer to any other app of information received from Google APIs will adhere to 
              <a href="https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes" target="_blank" class="text-blue-600 hover:underline">Google API Services User Data Policy</a>, 
              including the Limited Use requirements.
            </p>
          </section>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>© 2026 MyApp. All rights reserved. | <router-link to="/privacy" class="hover:underline">Privacy Policy</router-link></p>
      </div>
    </footer>
  </div>
import logoUrl from '../assets/images/Images/ENABWODAHS_Logo.png'
</template>

<script setup>
</script>
