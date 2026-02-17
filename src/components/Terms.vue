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

    <!-- Terms of Service Content -->
    <section class="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div class="bg-white rounded-lg shadow-lg p-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
        <p class="text-gray-600 mb-8">Last updated: January 30, 2026</p>

        <div class="space-y-6 text-gray-700">
          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Agreement to Terms</h2>
            <p>
              By accessing or using MyApp ("the Service"), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access the Service.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Description of Service</h2>
            <p>
              MyApp is a daily planner application that allows users to:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Create and manage daily reminders and notes</li>
              <li>Store planner data locally in their browser</li>
              <li>Optionally connect their Google Calendar to sync events</li>
              <li>Contact us through our contact form</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">User Accounts and Google Integration</h2>
            <p class="mb-3">
              Our Service does not require account creation. However, you may choose to connect your Google account to enable calendar synchronization.
            </p>
            <p>
              When connecting Google Calendar, you are responsible for:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Maintaining the security of your Google account credentials</li>
              <li>All activities that occur through your connected Google account</li>
              <li>Ensuring you have the right to sync data to the connected calendar</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Acceptable Use</h2>
            <p class="mb-3">You agree NOT to:</p>
            <ul class="list-disc list-inside ml-4 space-y-2">
              <li>Use the Service for any illegal purpose or in violation of any laws</li>
              <li>Attempt to gain unauthorized access to our systems or networks</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Use automated systems to access the Service without permission</li>
              <li>Transmit viruses, malware, or any harmful code</li>
              <li>Violate the rights of others, including privacy rights</li>
              <li>Impersonate any person or entity</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Data and Privacy</h2>
            <p class="mb-3">
              <strong>Local Storage:</strong> Your planner data is stored locally in your browser. You are responsible for maintaining backups of important data.
            </p>
            <p class="mb-3">
              <strong>Google Calendar:</strong> When you connect Google Calendar, we access only the permissions necessary to create calendar events. We do not read, modify, or delete your existing calendar data.
            </p>
            <p>
              For more information about how we handle your data, please review our <router-link to="/privacy" class="text-blue-600 hover:underline">Privacy Policy</router-link>.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Intellectual Property</h2>
            <p class="mb-3">
              The Service and its original content, features, and functionality are owned by MyApp and are protected by international copyright, trademark, and other intellectual property laws.
            </p>
            <p>
              Your planner entries and personal data remain your property. By using the Service, you do not grant us any rights to your personal content.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Third-Party Services</h2>
            <p class="mb-3">
              Our Service integrates with third-party services:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-2">
              <li><strong>Google Calendar API:</strong> Subject to Google's Terms of Service and API policies</li>
              <li><strong>EmailJS:</strong> Used for contact form submissions</li>
              <li><strong>Firebase Hosting:</strong> Our hosting provider</li>
            </ul>
            <p class="mt-3">
              Your use of these third-party services is subject to their respective terms and policies.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Disclaimer of Warranties</h2>
            <p class="mb-3">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Warranties of merchantability or fitness for a particular purpose</li>
              <li>Warranties that the Service will be uninterrupted or error-free</li>
              <li>Warranties regarding the accuracy or reliability of data</li>
            </ul>
            <p class="mt-3">
              We do not guarantee that the Service will be available at all times or that data stored locally will not be lost.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Limitation of Liability</h2>
            <p class="mb-3">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, MYAPP SHALL NOT BE LIABLE FOR:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-2">
              <li>Any indirect, incidental, special, consequential, or punitive damages</li>
              <li>Loss of data, use, goodwill, or other intangible losses</li>
              <li>Any damages resulting from your use or inability to use the Service</li>
              <li>Unauthorized access to or alteration of your transmissions or data</li>
              <li>Any damages related to third-party services (Google Calendar, EmailJS, etc.)</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Data Loss and Backups</h2>
            <p>
              Since your planner data is stored locally in your browser, it may be lost if you:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Clear your browser's cache or localStorage</li>
              <li>Use browser private/incognito mode</li>
              <li>Uninstall or reset your browser</li>
              <li>Switch devices or browsers</li>
            </ul>
            <p class="mt-3">
              You are responsible for maintaining backups of important data. We are not responsible for any data loss.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Modifications to Service</h2>
            <p>
              We reserve the right to modify, suspend, or discontinue the Service (or any part thereof) at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of the Service.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Changes to Terms</h2>
            <p>
              We reserve the right to update or modify these Terms of Service at any time. We will notify users of any changes by updating the "Last updated" date. Your continued use of the Service after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Termination</h2>
            <p class="mb-3">
              We may terminate or suspend your access to the Service immediately, without prior notice, for any reason, including but not limited to:
            </p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Breach of these Terms of Service</li>
              <li>At our discretion without cause</li>
              <li>At your request</li>
            </ul>
            <p class="mt-3">
              Upon termination, you should disconnect any Google Calendar integrations and clear your local data if desired.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary so that these Terms shall otherwise remain in full force and effect.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Entire Agreement</h2>
            <p>
              These Terms of Service, together with our Privacy Policy, constitute the entire agreement between you and MyApp regarding the use of the Service.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-3">Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us through our 
              <router-link to="/contact" class="text-blue-600 hover:underline">contact page</router-link>.
            </p>
          </section>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>© 2026 MyApp. All rights reserved. | 
          <router-link to="/privacy" class="hover:underline">Privacy Policy</router-link> | 
          <router-link to="/terms" class="hover:underline">Terms of Service</router-link>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import logoUrl from '../assets/images/Images/ENABWODAHS_Logo.png'
</script>
