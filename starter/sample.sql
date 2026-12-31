-- Optional. Run once in an isolated development Supabase project.
begin;
create table public.starter_notes (
  id integer generated always as identity primary key,
  title text not null check (length(trim(title)) > 0),
  body text not null,
  published boolean not null default false
);
alter table public.starter_notes enable row level security;
revoke all on public.starter_notes from public, anon, authenticated;
grant select on public.starter_notes to anon;
create policy published_only on public.starter_notes for select to anon using (published);
insert into public.starter_notes(title,body,published) values
 ('First entry','Read from Supabase.',true),
 ('Unpublished','This draft must stay private.',false);
set local role anon;
do $$ begin
  if (select count(*) from public.starter_notes) <> 1 or exists
    (select from public.starter_notes where not published)
  then raise exception 'Unexpected anonymous access'; end if;
end $$;
commit;
