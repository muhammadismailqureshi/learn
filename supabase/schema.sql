-- Almayas Learning: accounts, synced progress, server-graded quizzes and verifiable certificates.
-- Run this whole file once in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- It is safe to run again later (it only creates what is missing and refreshes the functions).

-- ---------------------------------------------------------------------------
-- 1. Quiz answer keys. The browser can NEVER read this table.
--    Fill it with supabase/quiz_keys.sql (generated from src/data/courses.ts).
-- ---------------------------------------------------------------------------
create table if not exists public.quiz_keys (
  course  text not null,
  chapter text not null,
  answers smallint[] not null,
  primary key (course, chapter)
);
alter table public.quiz_keys enable row level security;
revoke all on public.quiz_keys from anon, authenticated;

-- ---------------------------------------------------------------------------
-- 2. Progress per learner and chapter. Learners can read their own rows only.
--    All writes go through the functions below, so scores cannot be forged.
-- ---------------------------------------------------------------------------
create table if not exists public.progress (
  user_id         uuid not null references auth.users (id) on delete cascade,
  course          text not null,
  chapter         text not null,
  read            boolean not null default false,
  passed          boolean not null default false,
  best            smallint,
  attempts        integer not null default 0,
  passed_at       timestamptz,
  last_attempt_at timestamptz,
  updated_at      timestamptz not null default now(),
  primary key (user_id, course, chapter)
);
alter table public.progress enable row level security;
drop policy if exists "read own progress" on public.progress;
create policy "read own progress" on public.progress
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.progress from anon, authenticated;
grant select on public.progress to authenticated;

-- ---------------------------------------------------------------------------
-- 3. Certificates. Learners can read their own; anyone can verify one by its ID.
-- ---------------------------------------------------------------------------
create table if not exists public.certificates (
  id          text primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  course      text not null,
  holder_name text not null,
  average     smallint not null,
  issued_at   timestamptz not null default now(),
  unique (user_id, course)
);
alter table public.certificates enable row level security;
drop policy if exists "read own certificates" on public.certificates;
create policy "read own certificates" on public.certificates
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.certificates from anon, authenticated;
grant select on public.certificates to authenticated;

-- ---------------------------------------------------------------------------
-- 4. Functions (the only way to change data)
-- ---------------------------------------------------------------------------

-- Mark a chapter as read or unread (a passed chapter always stays read).
create or replace function public.set_read(p_course text, p_chapter text, p_read boolean)
returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.quiz_keys k where k.course = p_course and k.chapter = p_chapter) then
    raise exception 'unknown_chapter';
  end if;
  insert into public.progress as pr (user_id, course, chapter, read)
  values (uid, p_course, p_chapter, coalesce(p_read, false))
  on conflict (user_id, course, chapter) do update
    set read = case when pr.passed then true else excluded.read end,
        updated_at = now();
end $$;

-- Grade a quiz on the server. The pass mark (70) must match PASS_MARK in src/data/courses.ts.
create or replace function public.submit_quiz(p_course text, p_chapter text, p_answers integer[])
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid        uuid := auth.uid();
  v_key      smallint[];
  v_total    int;
  v_correct  int := 0;
  v_pct      int;
  v_pass     boolean;
  v_results  boolean[] := '{}';
  v_ok       boolean;
  v_last     timestamptz;
  v_row      public.progress%rowtype;
  i          int;
  c_pass_mark constant int := 70;
begin
  if uid is null then raise exception 'not_signed_in'; end if;

  select k.answers into v_key from public.quiz_keys k where k.course = p_course and k.chapter = p_chapter;
  if v_key is null then raise exception 'unknown_chapter'; end if;

  v_total := array_length(v_key, 1);
  if p_answers is null or coalesce(array_length(p_answers, 1), 0) <> v_total then
    raise exception 'bad_answers';
  end if;

  -- slow down trial-and-error guessing: one attempt per chapter every 5 seconds
  select pr.last_attempt_at into v_last
    from public.progress pr where pr.user_id = uid and pr.course = p_course and pr.chapter = p_chapter;
  if v_last is not null and now() - v_last < interval '5 seconds' then
    raise exception 'too_fast';
  end if;

  for i in 1 .. v_total loop
    v_ok := coalesce(p_answers[i] = v_key[i], false);
    v_results := v_results || v_ok;
    if v_ok then v_correct := v_correct + 1; end if;
  end loop;

  v_pct  := round(v_correct * 100.0 / v_total);
  v_pass := v_pct >= c_pass_mark;

  insert into public.progress as pr (user_id, course, chapter, read, passed, best, attempts, passed_at, last_attempt_at)
  values (uid, p_course, p_chapter, v_pass, v_pass, v_pct, 1, case when v_pass then now() end, now())
  on conflict (user_id, course, chapter) do update
    set read            = pr.read or excluded.passed,
        passed          = pr.passed or excluded.passed,
        best            = greatest(coalesce(pr.best, 0), excluded.best),
        attempts        = pr.attempts + 1,
        passed_at       = coalesce(pr.passed_at, excluded.passed_at),
        last_attempt_at = now(),
        updated_at      = now();

  select * into v_row from public.progress pr where pr.user_id = uid and pr.course = p_course and pr.chapter = p_chapter;

  return jsonb_build_object(
    'percent', v_pct,
    'correct', v_correct,
    'total', v_total,
    'passed', v_pass,
    'results', to_jsonb(v_results),
    'best', v_row.best,
    'chapter_passed', v_row.passed
  );
end $$;

-- Issue (or update the name on) a certificate once every chapter of the course is passed.
create or replace function public.issue_certificate(p_course text, p_name text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid        uuid := auth.uid();
  v_name     text;
  v_chapters int;
  v_passed   int;
  v_avg      int;
  v_cert     public.certificates%rowtype;
begin
  if uid is null then raise exception 'not_signed_in'; end if;

  v_name := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  if char_length(v_name) < 2 or char_length(v_name) > 60 then raise exception 'bad_name'; end if;

  select count(*) into v_chapters from public.quiz_keys k where k.course = p_course;
  if v_chapters = 0 then raise exception 'unknown_course'; end if;

  select count(*), coalesce(round(avg(pr.best)), 0)
    into v_passed, v_avg
    from public.progress pr
    join public.quiz_keys k on k.course = pr.course and k.chapter = pr.chapter
   where pr.user_id = uid and pr.course = p_course and pr.passed;

  if v_passed < v_chapters then raise exception 'course_incomplete'; end if;

  select * into v_cert from public.certificates c where c.user_id = uid and c.course = p_course;
  if found then
    update public.certificates c set holder_name = v_name
     where c.user_id = uid and c.course = p_course returning * into v_cert;
  else
    insert into public.certificates (id, user_id, course, holder_name, average)
    values ('ALM-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)), uid, p_course, v_name, v_avg)
    returning * into v_cert;
  end if;

  return jsonb_build_object('id', v_cert.id, 'name', v_cert.holder_name, 'course', v_cert.course,
                            'average', v_cert.average, 'issued_at', v_cert.issued_at);
end $$;

-- Public verification: returns only the name, course, score and date for a given certificate ID.
create or replace function public.verify_certificate(p_id text)
returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select jsonb_build_object('valid', true, 'name', c.holder_name, 'course', c.course,
                               'average', c.average, 'issued_at', c.issued_at)
       from public.certificates c where c.id = upper(btrim(p_id))),
    jsonb_build_object('valid', false));
$$;

-- Let a signed-in learner delete their account and everything linked to it.
create or replace function public.delete_my_account()
returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- ---------------------------------------------------------------------------
-- 5. Who may call what
-- ---------------------------------------------------------------------------
revoke all on function public.set_read(text, text, boolean)       from public, anon, authenticated;
revoke all on function public.submit_quiz(text, text, integer[])  from public, anon, authenticated;
revoke all on function public.issue_certificate(text, text)       from public, anon, authenticated;
revoke all on function public.verify_certificate(text)            from public, anon, authenticated;
revoke all on function public.delete_my_account()                 from public, anon, authenticated;

grant execute on function public.set_read(text, text, boolean)       to authenticated;
grant execute on function public.submit_quiz(text, text, integer[])  to authenticated;
grant execute on function public.issue_certificate(text, text)       to authenticated;
grant execute on function public.delete_my_account()                 to authenticated;
grant execute on function public.verify_certificate(text)            to anon, authenticated;
