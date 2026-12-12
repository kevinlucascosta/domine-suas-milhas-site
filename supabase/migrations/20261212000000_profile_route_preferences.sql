alter table public.student_profiles
  add column if not exists origin text,
  add column if not exists destination text;

alter table public.student_profiles
  add constraint student_profiles_origin_length
    check (origin is null or char_length(trim(origin)) <= 80),
  add constraint student_profiles_destination_length
    check (destination is null or char_length(trim(destination)) <= 80);
