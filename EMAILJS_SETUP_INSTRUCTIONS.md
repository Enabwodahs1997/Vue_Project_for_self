# EmailJS Setup Instructions

To make the contact form work, you need to set up EmailJS (it's free for up to 200 emails/month).

## Step 1: Create an EmailJS Account

1. Go to https://www.emailjs.com/
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Your Email Service

1. In the EmailJS dashboard, click "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Yahoo, Outlook, etc.)
4. For Yahoo Mail:
   - Select "Yahoo"
   - Name it (e.g., "Yahoo Mail")
   - Click "Connect Account"
   - Follow Yahoo's authorization process
5. Copy the **Service ID** (you'll need this)

## Step 3: Create an Email Template

1. In the EmailJS dashboard, click "Email Templates"
2. Click "Create New Template"
3. Set up your template like this:

**Template Name:** Contact Form

**Subject:** New Contact Form Message from {{from_name}}

**Content:**
```
You have received a new message from your website contact form.

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}
```

4. Save the template
5. Copy the **Template ID** (you'll need this)

## Step 4: Get Your Public Key

1. In the EmailJS dashboard, click "Account"
2. Find your **Public Key** (also called API Key)
3. Copy it (you'll need this)

## Step 5: Update Your Code

Open `src/components/Contact.vue` and replace these lines (around line 15-17):

```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID' // Replace with your Service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID' // Replace with your Template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY' // Replace with your Public Key
```

## Step 6: Test It

1. Run `npm run dev` to start your local server
2. Go to the Contact page
3. Fill out the form and submit
4. Check your Yahoo email (SESolstice1997@yahoo.com) for the message!

## Troubleshooting

- If emails aren't sending, check the browser console for errors
- Make sure all three keys are correct
- Verify your Yahoo account is connected in EmailJS
- Check your spam folder
- EmailJS free tier allows 200 emails/month

## Important Notes

- The form works entirely in the browser (no backend needed)
- Visitor emails are NOT stored - they're just forwarded to you
- Your email address is safe - it's not exposed to visitors
- EmailJS is free for reasonable usage (200 emails/month)
