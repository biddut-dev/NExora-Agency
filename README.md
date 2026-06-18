# Nexora Agency Web Platform

A modern, premium, fully responsive web application for **Nexora Agency**, built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Mongoose (MongoDB). It incorporates a unified backend/frontend design with an OpenAI-powered chatbot assistant, contact lead generation pipelines, and client testimonials.

---

## 🛠️ Tech Stack & Features

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router & Server Actions)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Modern CSS-first configurations, dark crimson/gold theme, glassmorphic cards, custom scrollbars)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (Smooth hover reactions, section transitions, modal scaling)
- **Icons**: [Lucide React](https://lucide.dev/) (Vibrant, uniform outline icon systems)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/) (Singleton database connection caching, automated schemas)
- **AI Engine**: [OpenAI API](https://openai.com/) (Offline fallback response generator when API key is missing or quota is exceeded)

---

## 📁 Project Structure

```text
d:\Nexora Agency
├── public/
│   └── images/
│       ├── logo/              # Brand logo png assets
│       └── team/              # Team member expert images (TM001 - TM006)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── agency/        # Dynamic agency social details
│   │   │   ├── chat/          # OpenAI chatbot assistant completions
│   │   │   ├── contacts/      # Submit and validate intake forms
│   │   │   ├── faqs/          # Fetch database FAQs
│   │   │   ├── reviews/       # Submit and query star reviews
│   │   │   └── team/          # Retrieve active team expert profiles
│   │   ├── contact/           # Contact form and office address page
│   │   ├── faq/               # Accordion question drawers page
│   │   ├── portfolio/         # Projects gallery and Team Experts directory
│   │   ├── previous/          # Timelined case studies detail page
│   │   ├── privacy/           # Privacy policy regulations
│   │   ├── reviews/           # Star ratings and submission feedback page
│   │   ├── services/          # Price, features, and timeline grid
│   │   ├── terms/             # Legal terms of service agreement
│   │   ├── globals.css        # Tailwind directives, custom glassmorphism
│   │   └── layout.tsx         # Google Fonts, meta tags, Navbar, Footer, Chatbot
│   ├── components/
│   │   ├── ChatbotWidget.tsx  # Floating chatbot popup, history logs, chips
│   │   ├── Footer.tsx         # Social links, dynamically loaded contacts
│   │   ├── Navbar.tsx         # Mobile drawer menu, active highlighting
│   │   ├── StatsCounter.tsx   # Increment statistics animation
│   │   └── TestimonialSlider.tsx # Auto-rotating review cards carousel
│   ├── lib/
│   │   └── mongodb.ts         # Mongoose singleton connector
│   └── models/
│       ├── AgencyInfo.ts      # Social and phone info schema
│       ├── Contact.ts         # User contact message schema
│       ├── FAQ.ts             # Accordion help question schema
│       ├── Review.ts          # Feedback ratings schema
│       ├── Service.ts         # Digital services catalog schema
│       └── Team.ts            # Detailed team expert profiles schema
├── .env.local                 # Secret API keys and database URIs (Git ignored)
├── next.config.ts             # Custom Next.js configuration
├── package.json               # Package dependencies and scripts
└── tsconfig.json              # TypeScript compilation rules
```

---

## ⚙️ Environment Configuration

Create a `.env.local` file at the root workspace directory:

```env
# MongoDB Connection String (Atlas SRV URL)
MONGODB_URI=mongodb+srv://nexoraadmin:nexoraweb@nxweb.bbmuyqc.mongodb.net/nexora_agencyDB?retryWrites=true&w=majority

# OpenAI API Key for Chatbot (leave blank or placeholder to use intelligent offline fallback responses)
OPENAI_API_KEY=your_openai_api_key_here
```

---

## 🚀 Development & Validation Commands

### Run local development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to preview the live application.

### Verify typecheck, compile, and production bundle

```bash
npm run build
```

The app will compile statically using Turbopack, validating TypeScript schemas, asset pipelines, and route parameters. If compilation succeeds, you will see the compiled page listings.

---

## 📦 Vercel Deployment Instructions

Follow these simple steps to deploy the production-ready code directly to **Vercel**:

### Option 1: Deploy via GitHub (Recommended)

1. Push your `d:\Nexora Agency` repository to a private GitHub repository.
2. Log in to your account at [Vercel](https://vercel.com).
3. Click **Add New** > **Project**.
4. Import your GitHub repository.
5. In the **Configure Project** step:
   - Keep the **Framework Preset** as **Next.js**.
   - Expand the **Environment Variables** accordion.
   - Add the following keys:
     - `MONGODB_URI` = `mongodb+srv://nexoraadmin:nexoraweb@nxweb.bbmuyqc.mongodb.net/nexora_agencyDB?retryWrites=true&w=majority`
     - `OPENAI_API_KEY` = `your_openai_api_key`
6. Click **Deploy**. Vercel will trigger a build and assign you a global preview URL (e.g. `https://nexora-agency.vercel.app`).

### Option 2: Deploy via Vercel CLI

1. Install the Vercel CLI globally if you haven't already:
   ```bash
   npm install -g vercel
   ```
2. Log in to Vercel via CLI:
   ```bash
   vercel login
   ```
3. Run the initialization command from the root workspace directory `d:\Nexora Agency`:
   ```bash
   vercel
   ```
   Follow the prompt questions to link your account.
4. Add your secrets to Vercel:
   ```bash
   vercel env add MONGODB_URI "mongodb+srv://nexoraadmin:nexoraweb@nxweb.bbmuyqc.mongodb.net/nexora_agencyDB?retryWrites=true&w=majority" production
   vercel env add OPENAI_API_KEY "your_openai_api_key" production
   ```
5. Deploy to production:
   ```bash
   vercel --prod
   ```
