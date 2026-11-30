# About Me

A personal portfolio built with React and Vite, with project cards managed in Supabase.

```sh
cd my-about-page
npm install
npm run dev
```

Run [the setup SQL](my-about-page/supabase/portfolio-projects.sql) in the Supabase SQL Editor to create or update the portfolio projects table. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to `my-about-page/.env.local`. Set the same variables on your host before building for deployment. Without Supabase settings, the site uses its built-in project cards.
