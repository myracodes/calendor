-- Lignes du budget (page Budget) : les revenus, dépenses, épargne et
-- investissements prévus, chaque mois ou certains mois seulement, une ligne
-- par poste, propres à chaque compte. La feuille imprimable se génère aussi
-- sans cette table (lignes gardées en mémoire).
-- À exécuter une fois dans le SQL editor du dashboard Supabase. Dépend de la
-- fonction session_is_fresh() : session_max_age.sql doit avoir déjà été
-- exécuté (une fois pour toutes, ne pas le relancer).

create table public.budget_lines (
  id uuid primary key default gen_random_uuid(),
  -- Propriétaire : rempli automatiquement avec le compte connecté à l'insertion
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  -- Rubrique de la feuille (BudgetCategory de src/budget/types.ts) : revenus,
  -- dépenses fixes, dépenses variables, ou épargne et investissements (savings)
  category text not null check (category in ('income', 'fixed', 'variable', 'savings')),
  -- Libellé du poste (« Salaire », « Loyer », « Courses »…)
  label text not null check (btrim(label) <> ''),
  -- Montant prévu chaque mois où le poste tombe, en euros au centime près ;
  -- vide (null) = pas encore connu, à remplir plus tard ou à la main sur la
  -- feuille (jamais 0, qui serait un vrai montant)
  amount numeric(9, 2) check (amount > 0),
  -- Mois où le poste tombe (1 = janvier … 12 = décembre), du premier au
  -- dernier : un seul pour un rattrapage annuel, plusieurs pour un paiement
  -- étalé ; vide (null) = chaque mois
  months smallint[] check (
    months is null
    or (cardinality(months) between 1 and 12
        and months <@ array[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]::smallint[])
  ),
  -- Date d'ajout : ordonne les lignes d'une rubrique, la première ajoutée en premier
  created_at timestamptz not null default now()
);

-- Pas deux fois le même poste dans une rubrique, casse ignorée (« Loyer » et
-- « loyer »), comme le vérifie l'app quand les lignes ne sont qu'en mémoire.
create unique index budget_lines_unique_label
  on public.budget_lines (user_id, category, lower(label));

alter table public.budget_lines enable row level security;

-- Chaque compte ne voit et ne modifie que ses propres lignes.
create policy "lignes de budget du compte connecté" on public.budget_lines
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Une session de plus de 14 jours ne lit plus rien (voir session_max_age.sql).
create policy "session de moins de 14 jours" on public.budget_lines
  as restrictive for all to authenticated
  using ((select public.session_is_fresh()))
  with check ((select public.session_is_fresh()));

-- Privilèges SQL de base, indépendants de la RLS (voir cv_contact.sql).
-- Rien pour "anon" : les visiteurs non connectés n'ont aucun accès.
grant select, insert, update, delete on public.budget_lines to authenticated;

-- Migration d'une table créée avant les postes ponctuels (sans la colonne
-- months) : à exécuter une fois, seule, dans le SQL editor.
--
-- alter table public.budget_lines
--   add column months smallint[] check (
--     months is null
--     or (cardinality(months) between 1 and 12
--         and months <@ array[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]::smallint[])
--   );

-- Migration d'une table créée avant les montants facultatifs (colonne amount
-- en not null) : à exécuter une fois, seule, dans le SQL editor.
--
-- alter table public.budget_lines alter column amount drop not null;
