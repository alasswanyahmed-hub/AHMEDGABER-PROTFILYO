# Email Setup Instructions

This portfolio website uses [Resend](https://resend.com) to send emails from the contact form to Ahmed's email address.

## Setup Steps

1. **Create a Resend Account**
   - Go to [resend.com](https://resend.com) and sign up for a free account
   - The free tier includes 3,000 emails per month, which is perfect for a portfolio contact form

2. **Get Your API Key**
   - After signing up, go to [API Keys](https://resend.com/api-keys)
   - Click "Create API Key"
   - Give it a name like "Portfolio Contact Form"
   - Copy the generated API key

3. **Add Environment Variable**
   - In your Vercel project settings, go to Environment Variables
   - Add a new variable:
     - **Name:** `RESEND_API_KEY`
     - **Value:** Your copied API key from step 2
   - Make sure to add it to all environments (Production, Preview, Development)

4. **Domain Setup (Optional but Recommended)**
   - For better deliverability, verify your own domain in Resend
   - Go to [Domains](https://resend.com/domains) in your Resend dashboard
   - Add your domain and follow the DNS verification steps
   - Update the `from` field in `/app/api/contact/route.ts` to use your domain

## How It Works

- When someone fills out the contact form, it sends a POST request to `/api/contact`
- The API route uses Resend to send a formatted email to `ahmedaltonaby39@gmail.com`
- The email includes the sender's name, email, and message
- The reply-to is set to the sender's email, so Ahmed can reply directly

## Testing

After setup, test the contact form to ensure emails are being delivered. Check your spam folder if you don't see the email immediately.

## Troubleshooting

- **"Failed to send email"**: Check that your RESEND_API_KEY is correctly set in environment variables
- **Emails not arriving**: Check spam folder and verify your API key is valid
- **Domain issues**: Make sure your domain is verified in Resend if using a custom domain
