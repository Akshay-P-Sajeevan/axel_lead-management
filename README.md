# Lead Management Module

A simple Lead Management CRUD module built with **Laravel 12**, **Inertia.js**, and **React**, as per the machine test requirements.

## Tech Stack

- **Laravel** 12
- **Inertia.js** (server-driven SPA)
- **React** 18 (functional components)
- **Laravel Breeze** (authentication with Inertia + React)
- **Tailwind CSS** (via Vite)

## Requirements

- **PHP** >= 8.2 (with extensions: Ctype, cURL, DOM, Fileinfo, JSON, Mbstring, OpenSSL, PCRE, PDO, Tokenizer, XML)
- **Composer** 2.x
- **Node.js** >= 18 (recommended 20.x) and npm
- **SQLite** (default) or MySQL/PostgreSQL

## Setup Steps

1. **Clone or extract the project** and enter the directory:
   ```bash
   cd lead-management
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   By default the app uses SQLite. Ensure `database/database.sqlite` exists (it is created automatically by Laravel on first install). For MySQL/PostgreSQL, set `DB_CONNECTION`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` in `.env`.

4. **Run migrations:**
   ```bash
   php artisan migrate
   ```

5. **Install Node dependencies and build assets:**
   ```bash
   npm install
   npm run build
   ```
   For development with hot reload:
   ```bash
   npm run dev
   ```

6. **Start the development server:**
   ```bash
   php artisan serve
   ```
   Visit `http://127.0.0.1:8000`. Register or log in to access the Leads section.

## PHP & Node Versions Used

- **PHP:** 8.2+ (see `composer.json` require)
- **Node:** 18+ (recommended 20.x for Vite)

## Time Taken to Complete

_To be filled by the candidate._

## Features Implemented

- **Authentication:** Laravel Breeze (login, register, password reset). Only authenticated users can access lead pages.
- **Lead CRUD:** Create, read, update, and delete leads with Laravel validation and Inertia `useForm`. Validation errors displayed on the UI.
- **Lead fields:** Name, Email (required, unique), Phone, Status (enum: New, Contacted, Converted), Created At.
- **Lead listing:** Paginated list; search by name and email; filter by status; sort by created date (asc/desc). Filters are stored in session (not in the URL, as required).
- **Delete:** Confirmation before delete. Soft delete is implemented (bonus).
- **Authorization:** LeadPolicy used for delete (and other actions). Only authenticated users can access lead pages.

## Database Migrations

Migrations are included in `database/migrations/`, including:

- `0001_01_01_000000_create_users_table`
- `0001_01_01_000001_create_cache_table`
- `0001_01_01_000002_create_jobs_table`
- `2026_02_23_170319_create_leads_table` (leads with name, email, phone, status, timestamps, soft deletes)

Run `php artisan migrate` to apply them.

## Notes

- No API routes are used for basic Inertia listing; all listing is server-rendered via Inertia.
- Business logic lives in controllers and models; React components are presentational and use Inertia for form submission and navigation.
- Status values use the `App\Enums\LeadStatus` enum (no hardcoded values).
# axel_lead-management
