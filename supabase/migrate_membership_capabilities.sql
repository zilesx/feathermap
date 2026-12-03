begin;

insert into public.membership_levels(key, display_name, description, badge_color, sort_order, active, capabilities, limits)
values (
  'founding_member',
  'Founding Member',
  'Lifetime community access with full species details and field notes (excludes future AI features).',
  '#d4af37',
  25,
  true,
  '{"map_aggregate":true,"category_drilldown":true,"community_actions":true,"species_details":true,"harvest_journal":true,"ai_features":false}'::jsonb,
  '{}'::jsonb
)
on conflict (key) do update
  set display_name = excluded.display_name,
      description = excluded.description,
      badge_color = excluded.badge_color,
      sort_order = excluded.sort_order,
      active = true,
      capabilities = excluded.capabilities,
      updated_at = now();

update public.membership_levels
set capabilities = '{"map_aggregate":true,"category_drilldown":false,"community_actions":false,"species_details":false,"harvest_journal":false,"ai_features":false}'::jsonb,
    description = 'High-level read-only regional bird category activity.',
    updated_at = now()
where key = 'free';

update public.membership_levels
set capabilities = '{"map_aggregate":true,"category_drilldown":true,"community_actions":true,"species_details":false,"harvest_journal":false,"ai_features":false}'::jsonb,
    description = 'Category drill-down plus community reporting, comments, and confirmations.',
    updated_at = now()
where key = 'supporter';

update public.membership_levels
set capabilities = '{"map_aggregate":true,"category_drilldown":true,"community_actions":true,"species_details":true,"harvest_journal":true,"ai_features":true}'::jsonb,
    description = 'Full species details, field notes, harvest journal, and AI-enabled tools.',
    updated_at = now()
where key = 'pro';

update public.membership_levels
set capabilities = '{"map_aggregate":true,"category_drilldown":true,"community_actions":true,"species_details":true,"harvest_journal":true,"ai_features":true}'::jsonb,
    updated_at = now()
where key = 'organization';

notify pgrst, 'reload schema';
commit;
