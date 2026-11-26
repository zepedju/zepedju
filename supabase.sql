create table if not exists docs (
  col text not null,
  id text not null,
  data jsonb not null,
  primary key (col, id)
);
alter table docs enable row level security;
create policy "docs_select" on docs for select using (true);
create policy "docs_insert" on docs for insert with check (true);
create policy "docs_update" on docs for update using (true) with check (true);
create policy "docs_delete" on docs for delete using (true);
