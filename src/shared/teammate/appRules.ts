import { MAX_RULES, type AppRule } from './settings';

const same = (a: string, b: string): boolean => a.toLowerCase() === b.toLowerCase();

/** `rules` with the rule at `index` moved one place up (-1) or down (1); a move off either end changes nothing. */
export function moveRule(rules: readonly AppRule[], index: number, by: -1 | 1): AppRule[] {
  const to = index + by;
  if (index < 0 || index >= rules.length || to < 0 || to >= rules.length) return [...rules];
  const next = [...rules];
  [next[index], next[to]] = [next[to], next[index]];
  return next;
}

/** A rule for every ping from `app`, at the end of the list; the list is unchanged for an empty name or a full list. */
export function addRule(rules: readonly AppRule[], app: string, profile: string): AppRule[] {
  const name = app.trim();
  if (name === '' || rules.length >= MAX_RULES) return [...rules];
  return [...rules, { app: name, titleContains: '', intents: [], profile }];
}

/** `apps` with `app` first and no other spelling of it, cut to `limit`; the same list for an empty name. */
export function rememberApp(apps: readonly string[], app: string, limit: number): readonly string[] {
  const name = app.trim();
  if (name === '') return apps;
  return [name, ...apps.filter((a) => !same(a, name))].slice(0, limit);
}
