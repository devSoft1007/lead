# Authentication Implementation

This project implements a complete authentication system using Supabase with Next.js 15 and TypeScript.

## Features

- ✅ User signup with email/password
- ✅ User login with email/password  
- ✅ User logout
- ✅ Protected dashboard routes using middleware
- ✅ JWT/Session-based authentication
- ✅ Automatic redirects for authenticated/unauthenticated users

## Setup Instructions

1. **Install dependencies** (already done):
   ```bash
   npm install @supabase/supabase-js @supabase/ssr
   ```

2. **Configure Supabase**:
   - Create a Supabase project at https://supabase.com
   - Get your project URL and anon key from Project Settings > API
   - Update `.env.local` with your actual credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Enable Email Auth in Supabase**:
   - Go to Authentication > Settings in your Supabase dashboard
   - Make sure "Enable email confirmations" is configured as needed
   - Configure any email templates if desired

## Routes

- `/` - Home page (public)
- `/login` - Login page (redirects to /dashboard if authenticated)
- `/signup` - Signup/registration page (redirects to /dashboard if authenticated) 
- `/dashboard` - Protected dashboard (requires authentication)
- `/logout` - Logout page (clears session and redirects to /login)

## Middleware Protection

The middleware (`middleware.ts`) automatically:
- Redirects unauthenticated users to `/login` when accessing protected routes
- Redirects authenticated users away from `/login` and `/signup` to `/dashboard`
- Allows public access to `/`, `/login`, `/signup`, and `/logout`

## File Structure

```
src/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Protected dashboard page
│   ├── login/
│   │   └── page.tsx          # Login form
│   ├── logout/
│   │   └── page.tsx          # Logout handler
│   ├── signup/
│   │   └── page.tsx          # Signup form
│   ├── layout.tsx            # Root layout with navigation
│   └── page.tsx              # Home page
├── lib/
│   ├── auth.ts               # Authentication functions
│   ├── supabaseClient.ts     # Supabase client configuration
│   └── useAuthGuard.ts       # React hook for route protection
└── middleware.ts             # Next.js middleware for route protection
```

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Visit `http://localhost:3000`

3. Navigate to `/signup` to create an account or `/login` to sign in

4. After authentication, you'll be redirected to `/dashboard`

5. Use `/logout` to sign out

## Security Features

- Passwords are handled securely by Supabase
- JWT tokens are managed automatically
- Middleware prevents unauthorized access to protected routes
- Automatic session refresh
- Proper cleanup on logout

## Customization

- Update the UI styling in the page components
- Modify protected routes in `middleware.ts`
- Add additional user fields in the signup form
- Customize the dashboard content
- Add password reset functionality
- Implement social login providers