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

3. Set up the database:
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Copy and paste the contents of `supabase-schema.sql`
   - Run the SQL to create all tables, policies, and functions

4. Create environment variables:
   Create a `.env.local` file in the root directory with:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following database structure:

### Tables

- **polls**: Stores poll information (title, description, creator, settings)
- **poll_options**: Stores the options for each poll
- **votes**: Stores individual votes with voter information

### Key Features

- **Row Level Security (RLS)**: All tables have RLS enabled with appropriate policies
- **Automatic timestamps**: `created_at` and `updated_at` are automatically managed
- **Poll expiration**: Polls can have expiration dates
- **Multiple vote support**: Polls can allow multiple votes per user
- **Public/Private polls**: Polls can be public or private
- **Vote tracking**: Tracks IP address and user agent for analytics

### Functions

- **get_poll_results()**: Returns poll results with vote counts and percentages
- **update_updated_at_column()**: Automatically updates the `updated_at` timestamp

## Architecture

The application follows Next.js App Router best practices:

- **Server Components**: Used for data fetching and displaying content
- **Server Actions**: Used for form submissions and data mutations
- **Client Components**: Used only when interactivity is required
- **Supabase Integration**: Server-side client for data operations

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
├── supabase-server.ts # Server-side Supabase client
├── actions.ts       # Server Actions for data mutations
├── database.ts      # Server-side data fetching functions
├── types.ts         # TypeScript type definitions
└── utils.ts         # Utility functions

supabase-schema.sql  # Database schema and setup
```

## Next Steps

- Implement voting functionality using Server Actions
- Add real-time updates with Supabase subscriptions
- Enhance UI with more Shadcn components
- Add QR code generation for poll sharing
- Implement analytics and reporting features
