# Lead Management System - Complete Setup Guide

A complete lead management system built with Next.js 15, Supabase, and TypeScript featuring authentication and CRUD operations.

## 🚀 Features

- ✅ **Authentication System**: Signup, login, logout with JWT/session-based auth
- ✅ **Protected Routes**: Middleware-based route protection
- ✅ **Lead Management**: Full CRUD operations for leads
- ✅ **API Endpoints**: RESTful API with authentication
- ✅ **Responsive UI**: Modern dashboard with Tailwind CSS
- ✅ **Database Security**: Row Level Security (RLS) with Supabase

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/leads` | Fetch all leads for authenticated user |
| `POST` | `/api/leads` | Create a new lead |
| `PUT` | `/api/leads/[id]` | Update an existing lead |
| `DELETE` | `/api/leads/[id]` | Delete a lead |

## 🛠️ Setup Instructions

### 1. Install Dependencies
Dependencies are already installed:
```bash
npm install @supabase/supabase-js @supabase/ssr
```

### 2. Configure Supabase

#### Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be ready

#### Get Your Credentials
1. Go to **Project Settings** > **API**
2. Copy your **Project URL** and **anon/public key**

#### Update Environment Variables
Edit `.env.local` and replace the placeholder values:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Set Up Database

#### Option A: Using Supabase Dashboard
1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `database/create_leads_table.sql`
3. Paste and execute the SQL

#### Option B: Using Supabase CLI (if you have it)
```bash
supabase db push
```

### 4. Enable Authentication
1. In Supabase dashboard, go to **Authentication** > **Settings**
2. Make sure **Enable email confirmations** is configured as needed
3. Optionally configure email templates

### 5. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see your application!

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── leads/
│   │       ├── route.ts           # GET /api/leads, POST /api/leads
│   │       └── [id]/
│   │           └── route.ts       # PUT, DELETE /api/leads/[id]
│   ├── dashboard/
│   │   └── page.tsx              # Lead management dashboard
│   ├── login/
│   │   └── page.tsx              # Login form
│   ├── signup/
│   │   └── page.tsx              # Registration form
│   ├── logout/
│   │   └── page.tsx              # Logout handler
│   ├── layout.tsx                # Root layout with navigation
│   └── page.tsx                  # Home page
├── lib/
│   ├── auth.ts                   # Authentication functions
│   ├── supabaseClient.ts         # Supabase client configuration
│   ├── useAuthGuard.ts           # React hook for route protection
│   └── leadsApi.ts               # API functions for leads
├── types/
│   └── leads.ts                  # TypeScript types for leads
└── middleware.ts                 # Next.js middleware for route protection

database/
└── create_leads_table.sql        # Database migration script
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Row Level Security**: Users can only access their own leads
- **Middleware Protection**: Automatic route protection
- **Input Validation**: Server-side validation for all endpoints
- **CORS Protection**: Proper API security headers

## 🎯 Usage

### Authentication Flow
1. **Sign Up**: Create account at `/signup`
2. **Login**: Sign in at `/login`  
3. **Dashboard**: Access protected dashboard at `/dashboard`
4. **Logout**: Sign out at `/logout`

### Lead Management
1. **View Leads**: Dashboard shows all your leads in a table
2. **Add Lead**: Click "Add New Lead" button, fill the form
3. **Edit Lead**: Click "Edit" on any lead in the table
4. **Delete Lead**: Click "Delete" on any lead (with confirmation)
5. **Status Tracking**: Update lead status (New → Contacted → Qualified → Proposal → Won/Lost)

### Lead Data Structure
```typescript
interface Lead {
  id: string;
  name: string;          // Required
  email: string;         // Required
  phone?: string;        // Optional
  company?: string;      // Optional
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost';
  notes?: string;        // Optional
  user_id: string;       // Automatically set
  created_at: string;    // Automatically set
  updated_at: string;    // Automatically updated
}
```

## 🚦 Route Protection

### Public Routes (No Authentication Required)
- `/` - Home page
- `/login` - Login page
- `/signup` - Registration page  
- `/logout` - Logout page

### Protected Routes (Authentication Required)
- `/dashboard` - Lead management dashboard
- Any other routes not in the public list

### Automatic Redirects
- **Unauthenticated users** → Redirected to `/login`
- **Authenticated users** accessing `/login` or `/signup` → Redirected to `/dashboard`

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages
- **Form Validation**: Client-side and server-side validation
- **Status Colors**: Color-coded lead statuses
- **Confirmation Dialogs**: Confirm destructive actions

## 🔧 Customization

### Adding New Fields to Leads
1. Update `src/types/leads.ts`
2. Update the database table
3. Update the API routes in `src/app/api/leads/`
4. Update the form in `src/app/dashboard/page.tsx`

### Styling
- Update Tailwind CSS classes in components
- Modify `src/app/globals.css` for global styles
- Customize the layout in `src/app/layout.tsx`

### Additional Features to Implement
- Search and filter leads
- Export leads to CSV
- Email integration
- Lead scoring
- Activity tracking
- Bulk operations

## 🐛 Troubleshooting

### Common Issues

1. **"Invalid supabaseUrl" Error**
   - Make sure `.env.local` has valid Supabase URL and key
   - Restart the dev server after updating environment variables

2. **Authentication Not Working**
   - Check Supabase project settings
   - Verify environment variables are correct
   - Ensure database is set up correctly

3. **API Errors**
   - Check browser console for detailed error messages
   - Verify database table exists and has correct structure
   - Check Supabase RLS policies are set up correctly

4. **Routes Not Protected**
   - Make sure `middleware.ts` is in the root directory
   - Check middleware configuration matches your routes

## 📈 Next Steps

Once everything is working, consider adding:
- Lead import/export functionality
- Advanced filtering and search
- Email templates and automation
- Reports and analytics
- Team collaboration features
- Mobile app with React Native

## 🤝 Support

If you encounter issues:
1. Check the setup steps above
2. Verify your Supabase configuration
3. Check the browser console for errors
4. Ensure all environment variables are set correctly