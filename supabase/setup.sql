-- Run this in Supabase Dashboard > SQL Editor.
create table if not exists public.book_content (
  id integer primary key check (id = 1),
  pages jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.book_content enable row level security;

-- No anon/public policies: readers cannot query the table directly.
-- Authenticated admin users can read and edit the book.
drop policy if exists "Admins can read book" on public.book_content;
create policy "Admins can read book"
on public.book_content for select
to authenticated
using (true);

drop policy if exists "Admins can insert book" on public.book_content;
create policy "Admins can insert book"
on public.book_content for insert
to authenticated
with check (true);

drop policy if exists "Admins can update book" on public.book_content;
create policy "Admins can update book"
on public.book_content for update
to authenticated
using (true)
with check (true);

-- Seed initial two pages. The editor will use this until you save your own content.
insert into public.book_content (id, pages)
values (1, '[{"title":"A note before you begin","text":"Some things are better kept in pages…","images":[],"style":{}},{"title":"For you","text":"This space is yours. Click here and write whatever you want to say. You can change the words, add memories, and make this little book your own.","images":[],"style":{}}]'::jsonb)
on conflict (id) do nothing;
