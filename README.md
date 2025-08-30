# ALX Polly - Polling App

A Next.js polling application with Supabase authentication.

## Features

- User authentication (sign up, sign in, sign out)
- Create and view polls
- Vote on polls
- Protected routes
- Responsive design with Shadcn UI components

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase:
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key

3. Create environment variables:
   Create a `.env.local` file in the root directory with:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Authentication

The app uses Supabase for authentication with the following features:
- Email/password sign up and sign in
- Protected routes (middleware + client-side protection)
- Session management
- User context throughout the app

## Project Structure

```
app/
├── (auth)/          # Authentication routes
│   ├── sign-in/
│   └── sign-up/
├── polls/           # Poll routes
│   ├── [id]/        # Individual poll
│   └── new/         # Create new poll
├── layout.tsx       # Root layout with AuthProvider
└── page.tsx         # Redirects to /polls

components/
├── ui/              # Shadcn UI components
├── site/            # Site-wide components
│   └── navbar.tsx
└── auth/            # Authentication components
    └── protected-route.tsx

contexts/
└── auth-context.tsx # Authentication context

lib/
├── supabase.ts      # Supabase client configuration
└── utils.ts         # Utility functions
```

## Next Steps

- Set up database tables for polls and votes
- Implement poll creation and voting functionality
- Add real-time updates with Supabase subscriptions
- Enhance UI with more Shadcn components
