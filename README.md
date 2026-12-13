# EverInvite — Digital Invitation Platform

A Next.js 15 + TypeScript + Tailwind + Framer Motion starter for a multi-customer digital invitation service.

## Current build
- Responsive marketing landing page
- Animated envelope-opening preview
- Demo event dashboard with overview, guest responses and invitation tabs
- Sample RSVP list and search
- Supabase schema is provisioned separately in the connected project

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

Add the Supabase URL and publishable key to `.env.local`.

## Important
The dashboard currently displays sample data. Live authentication, tenant-isolated event editing, public invitation routes, guest RSVP writes, Shopify verified webhooks, and email provisioning are the next implementation steps. Never expose Supabase service-role or Shopify secrets in browser code.
