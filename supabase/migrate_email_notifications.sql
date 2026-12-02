begin;

create table if not exists public.email_delivery_log (
  id bigint generated always as identity primary key,
  user_id uuid references public.profiles(id) on delete set null,
  recipient_email text,
  notification_type text not null,
  subject text not null,
  provider text not null default 'postmark',
  provider_message_id text,
  status text not null check (status in ('sent','skipped','failed')),
  reason text,
  created_at timestamptz not null default now()
);

create index if not exists email_delivery_log_created_idx
  on public.email_delivery_log(created_at desc);

alter table public.email_delivery_log enable row level security;
revoke all on public.email_delivery_log from anon, authenticated;

insert into public.app_config(key, value, description)
values (
  'notifications',
  '{"enabled":true,"security_email":true,"moderation_email":true,"comment_email":true,"confirmation_email":true,"feedback_email":true,"billing_email":true}'::jsonb,
  'Transactional email notification toggles delivered via Postmark.'
)
on conflict (key) do update
  set value = '{"enabled":true,"security_email":true,"moderation_email":true,"comment_email":true,"confirmation_email":true,"feedback_email":true,"billing_email":true}'::jsonb || coalesce(public.app_config.value, '{}'::jsonb);

notify pgrst, 'reload schema';
commit;
