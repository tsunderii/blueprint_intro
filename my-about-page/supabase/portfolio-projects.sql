begin;

create table if not exists public.portfolio_projects (
  url text primary key,
  title text not null,
  description text not null,
  tags text[] not null default '{}',
  sort_order integer not null default 0
);

alter table public.portfolio_projects
  drop constraint if exists portfolio_projects_url_check,
  add constraint portfolio_projects_url_check
    check (url like 'https://github.com/%' or url = 'https://zenfocusv4.netlify.app/');

alter table public.portfolio_projects enable row level security;

revoke all on public.portfolio_projects from public, anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;

drop policy if exists "Anyone can read portfolio projects" on public.portfolio_projects;
create policy "Anyone can read portfolio projects"
  on public.portfolio_projects
  for select
  to anon, authenticated
  using (true);

insert into public.portfolio_projects (title, url, description, tags, sort_order)
values
  (
    'matcha rag guide',
    'https://github.com/tsunderii/matcha-ordering-rag-guide',
    'matcha menus are intimidating. i turned menus + other matcha resources into a small rag system where beginners can ask what they should actually order.',
    array['rag', 'python', 'llms'],
    1
  ),
  (
    'zenfocus',
    'https://zenfocusv4.netlify.app/',
    'a pomodoro timer for people who don''t really like pomodoro timers. built through tech4good as an experiment in making productivity tools respond more flexibly to how people actually study.',
    array['hci', 'tech4good', 'product design'],
    2
  ),
  (
    'mediator',
    'https://github.com/tsunderii/mediator-jc',
    'an ai slack teammate that uncovers conflicting expectations and helps people work through them without making decisions on their behalf.',
    array['multi-agent ai', 'fastapi', 'slack'],
    3
  ),
  (
    'contract review',
    'https://github.com/Break-Through-Tech/Accenture-1F-contract-review-challenge',
    'an applied ai project with accenture exploring how clause detection and risk scoring can help people identify what actually needs their attention.',
    array['applied ai', 'data science', 'accenture'],
    4
  ),
  (
    'census income classification',
    'https://github.com/tsunderii/census-income-classification',
    'an exploration of what demographic and employment data can (and can''t) tell us about income. i compared traditional machine learning models with a neural network while examining the limitations of predicting smt so inherently human.',
    array['python', 'scikit-learn', 'keras'],
    5
  )
on conflict (url) do update set
  title = excluded.title,
  description = excluded.description,
  tags = excluded.tags,
  sort_order = excluded.sort_order;

delete from public.portfolio_projects
where url = 'https://github.com/tsunderii/takemeter';

commit;
