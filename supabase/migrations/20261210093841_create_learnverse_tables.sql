/*
# Create LearnVerse marketplace tables

1. New Tables
- `bookings`: demo class bookings made by students/parents
  - `id` (uuid, primary key)
  - `tutor_name` (text) - tutor the booking is for (demo data references)
  - `subject` (text)
  - `mode` (text) - "online" or "offline"
  - `booking_date` (date)
  - `booking_time` (text)
  - `student_name` (text)
  - `student_class` (text)
  - `parent_name` (text)
  - `email` (text)
  - `phone` (text)
  - `status` (text, default "pending")
  - `created_at` (timestamp)
- `tutor_applications`: tutor registration form submissions
  - `id` (uuid, primary key)
  - `full_name`, `email`, `phone`, `location` (text)
  - `qualification`, `experience` (text)
  - `subjects` (text) - comma separated
  - `languages` (text)
  - `teaching_mode` (text)
  - `introduction` (text)
  - `status` (text, default "pending") - pending until verification completes
  - `created_at` (timestamp)
- `enquiries`: student enquiries sent to tutors
  - `id` (uuid, primary key)
  - `tutor_name` (text)
  - `subject` (text)
  - `name`, `email`, `phone` (text)
  - `message` (text)
  - `status` (text, default "open")
  - `created_at` (timestamp)

2. Security
- RLS enabled on all three tables.
- The site has no signed-in user flow for these actions (visitors book demos and
  apply as tutors), so policies target `anon, authenticated`.
- INSERT allowed for anyone (public form submissions); SELECT/UPDATE/DELETE
  intentionally NOT granted to public - only service-role can read submissions,
  so student/parent contact details are never publicly exposed.

3. Grants
- INSERT granted to `anon` + `authenticated` only, matching the INSERT policies.
- No public SELECT grant: contact data stays private.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tutor_name text NOT NULL,
  subject text NOT NULL,
  mode text NOT NULL DEFAULT 'online',
  booking_date date NOT NULL,
  booking_time text NOT NULL,
  student_name text NOT NULL,
  student_class text,
  parent_name text,
  email text NOT NULL,
  phone text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tutor_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  location text NOT NULL,
  qualification text NOT NULL,
  experience text NOT NULL,
  subjects text NOT NULL,
  languages text,
  teaching_mode text NOT NULL DEFAULT 'both',
  introduction text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tutor_name text NOT NULL,
  subject text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'open',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutor_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (tutor_name, subject, mode, booking_date, booking_time, student_name, student_class, parent_name, email, phone) ON bookings TO anon, authenticated;
GRANT INSERT (full_name, email, phone, location, qualification, experience, subjects, languages, teaching_mode, introduction) ON tutor_applications TO anon, authenticated;
GRANT INSERT (tutor_name, subject, name, email, phone, message) ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "public_insert_bookings" ON bookings;
CREATE POLICY "public_insert_bookings" ON bookings FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_insert_tutor_applications" ON tutor_applications;
CREATE POLICY "public_insert_tutor_applications" ON tutor_applications FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_insert_enquiries" ON enquiries;
CREATE POLICY "public_insert_enquiries" ON enquiries FOR INSERT
TO anon, authenticated WITH CHECK (true);
