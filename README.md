# StayDriftn

Marketing and booking-enquiry site for StayDriftn, a drift experience business at Motor Sports Multifield in Okinawa, Japan.

**Live:** https://staydriftn.com

![StayDriftn homepage](docs/screenshot.jpg)

## Features

- Single-page site with sections for car rentals, pricing, tuition, add-on options, schedule, FAQ and contact
- Content (prices, packages, FAQs) kept in one data file (`lib/data.ts`) so it can be updated without touching layout code
- Contact form that sends enquiries via [Resend](https://resend.com) (`app/api/contact`)
- Resend webhook endpoint (`app/api/resend-webhook`) that verifies the Svix HMAC signature and emails an alert when a message bounces or is marked as spam
- SEO: generated sitemap and robots, Open Graph tags and JSON-LD structured data
- Scroll-triggered fade-in animations

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Resend · Vercel

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Sending contact form emails |
| `CONTACT_EMAIL` | Where enquiries are delivered |
| `RESEND_WEBHOOK_SECRET` | Verifying webhook signatures |
