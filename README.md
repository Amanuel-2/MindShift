# MindShift (Reclaim AI)

An AI-powered habit transformation platform that helps users overcome harmful habits through trigger awareness, streak tracking, and proactive support.

## MVP Features

- User registration and authentication
- 4-step onboarding (habit, trigger times, trigger contexts, alternatives)
- Daily check-ins with streak tracking
- Dashboard with progress overview
- Basic analytics (7-day and 30-day trends)
- Profile settings

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** MongoDB with Mongoose
- **Auth:** Auth.js v5 (next-auth)
- **UI:** Tailwind CSS + shadcn/ui
- **Charts:** Recharts

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

### Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your MongoDB URI and generate AUTH_SECRET:
# openssl rand -base64 32

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `AUTH_SECRET` | Secret for Auth.js session encryption |
| `AUTH_URL` | App URL (http://localhost:3000 in dev) |

## Project Structure

```
src/
├── app/           # Pages and API routes
├── components/    # UI components
├── lib/           # Utilities, auth, analytics
├── models/        # Mongoose schemas
└── actions/       # Server actions
```

## Deferred Features

- Telegram bot for proactive reminders
- AI coach for personalized guidance
- Background job scheduler
- Mobile app
