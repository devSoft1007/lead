# Database Setup Guide

## Supabase Database Setup

To set up the leads database table in your Supabase project:

### 1. Access Supabase SQL Editor

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** in the sidebar
3. Create a new query

### 2. Run the Database Migration

Copy and paste the contents of `database/create_leads_table.sql` into the SQL Editor and execute it. This will:

- ✅ Create the `leads` table with all necessary columns
- ✅ Set up proper indexes for performance
- ✅ Enable Row Level Security (RLS) for data protection
- ✅ Create policies so users can only access their own leads
- ✅ Add automatic `updated_at` timestamp updates

### 3. Table Structure

The `leads` table includes:

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `name` | VARCHAR(255) | Lead's full name (required) |
| `email` | VARCHAR(255) | Lead's email address (required) |
| `phone` | VARCHAR(50) | Lead's phone number (optional) |
| `company` | VARCHAR(255) | Lead's company (optional) |
| `status` | VARCHAR(50) | Lead status: new, contacted, qualified, proposal, won, lost |
| `notes` | TEXT | Additional notes about the lead (optional) |
| `user_id` | UUID | Reference to the authenticated user (required) |
| `created_at` | TIMESTAMP | When the lead was created (auto-generated) |
| `updated_at` | TIMESTAMP | When the lead was last updated (auto-updated) |

### 4. Security Features

- **Row Level Security (RLS)**: Enabled to ensure data isolation
- **User-based policies**: Users can only CRUD their own leads
- **Foreign key constraint**: Links leads to authenticated users
- **Cascade delete**: Leads are deleted when a user is deleted

### 5. Verify Setup

After running the migration, you can verify the setup by:

1. Go to **Table Editor** in Supabase
2. Look for the `leads` table
3. Check that the columns and policies are correctly created

## API Endpoints

Once the database is set up, these API endpoints will be available:

- `GET /api/leads` - Fetch all leads for the authenticated user
- `POST /api/leads` - Create a new lead
- `PUT /api/leads/[id]` - Update an existing lead
- `DELETE /api/leads/[id]` - Delete a lead

All endpoints are protected by authentication and RLS policies.