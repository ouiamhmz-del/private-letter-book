# Private Letter Book

This project keeps the original envelope + book design and separates it into:
- `index.html`: read-only visitor experience; the book content is returned only after the server checks the reader password.
- `admin.html`: editor dashboard; requires a Supabase Auth account.
- `supabase/functions/read-book/index.ts`: server-side reader-password check.
- `supabase/setup.sql`: private database table and admin-only RLS policies.

## Important security notes
- Do not put your reader password, Supabase service-role key, or any private key in HTML/JavaScript or GitHub.
- The only browser key used here is the Supabase anon/public key. It is safe only when Row Level Security is enabled and policies are correct.
- The reader password is stored as a Supabase Edge Function secret named `READER_PASSWORD`.
- The Edge Function uses `SUPABASE_SERVICE_ROLE_KEY` server-side. Never expose that key.
- The current admin policy allows signed-in users. Before production, keep only your own admin Auth account enabled; disable public sign-ups in Supabase Auth.
- This is a starter project. Configure Supabase and test in a private/incognito window before sharing the link.

## Setup order
1. Upload the files in this folder to a new GitHub repository.
2. In Supabase, create a project and run `supabase/setup.sql` in SQL Editor.
3. In Supabase Authentication, create your admin user and turn off public sign-ups.
4. Set Edge Function secrets: `READER_PASSWORD` and (automatically available in Supabase) `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
5. Deploy the `read-book` Edge Function.
6. Replace `PASTE_YOUR_SUPABASE_PROJECT_URL` and `PASTE_YOUR_SUPABASE_ANON_KEY` in both HTML files with the Project URL and anon/public key from Supabase Project Settings > API.
7. Enable GitHub Pages for the repository, deploying from the `main` branch / root.
8. Open `/admin.html`, sign in with your admin account, and edit. Visitors use the root link.

## Notes
- Photo uploads in this first starter are stored as data URLs in the page JSON. This is okay for small test images, but a later improvement should move images to Supabase Storage.
- Do not share `/admin.html` as the reader link. Even if someone visits it, they need your Supabase Auth login; database access is protected by RLS.
