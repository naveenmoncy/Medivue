"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SearchX, X } from "lucide-react";

// Category filters and an optional search box for a server-rendered list of cards (events, articles).
// The cards themselves are rendered on the server and passed in as `content`; this component only
// decides which ones to show, so filtering never re-fetches anything.

export interface CollectionItem {
  id: string;
  category: string;
  /** Text matched by the search box, e.g. title, summary, category and tags. */
  keywords?: string;
  content: ReactNode;
  /** Left out of the unfiltered list (e.g. the featured article already shown above it), but found by filters and search. */
  hideWhenUnfiltered?: boolean;
}

export interface CollectionGroup {
  id: string;
  /** Group heading, e.g. "Upcoming events"; omit for a single unnamed list. */
  title?: string;
  /** Shown when the group has no items at all. */
  emptyText: string;
  items: CollectionItem[];
}

interface CollectionBrowserProps {
  /** Accessible name for the filter controls, e.g. "Filter events". */
  label: string;
  categories: { slug: string; name: string }[];
  groups: CollectionGroup[];
  noun: { one: string; many: string };
  search?: { label: string; placeholder: string };
  gridClassName?: string;
  /** Added to the count while items marked hideWhenUnfiltered are left out, e.g. "The featured article is shown above." */
  hiddenItemsNote?: string;
}

const ALL = "all";

function normalise(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’‘]/g, "'")
    .toLowerCase();
}

function matches(item: CollectionItem, category: string, words: string[]) {
  if (category !== ALL && item.category !== category) return false;
  if (!words.length) return true;
  const haystack = normalise(item.keywords ?? "");
  return words.every((word) => haystack.includes(word));
}

interface ViewProps extends CollectionBrowserProps {
  category: string;
  query: string;
  onCategoryChange?: (category: string) => void;
  onQueryChange?: (query: string) => void;
}

function CollectionView({ label, categories, groups, noun, search, gridClassName = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", hiddenItemsNote, category, query, onCategoryChange, onQueryChange }: ViewProps) {
  const searchId = useId();
  const statusId = useId();
  const interactive = Boolean(onCategoryChange);
  const words = normalise(query).split(/\s+/).filter(Boolean);
  const filtering = category !== ALL || words.length > 0;
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const visibleGroups = groups.map((group) => ({
    ...group,
    visible: group.items.filter((item) => (filtering ? matches(item, category, words) : !item.hideWhenUnfiltered)),
  }));
  const shown = visibleGroups.reduce((sum, group) => sum + group.visible.length, 0);
  const counts = new Map(categories.map((item) => [item.slug, groups.reduce((sum, group) => sum + group.items.filter((entry) => entry.category === item.slug).length, 0)]));
  const categoryName = categories.find((item) => item.slug === category)?.name;
  const clear = () => {
    onCategoryChange?.(ALL);
    onQueryChange?.("");
  };

  const chipClassName = (selected: boolean) =>
    `inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-default max-sm:min-h-10 max-sm:px-3.5 max-sm:text-[0.82rem] ${
      selected ? "border-brand-primary bg-brand-primary text-brand-white" : "border-brand-border bg-brand-white text-brand-text hover:border-brand-primary hover:text-brand-primary"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-5">
        {search ? (
          <div className="max-w-xl">
            <label htmlFor={searchId} className="mv-eyebrow text-[0.62rem] text-brand-primary">
              {search.label}
            </label>
            <div className="relative mt-2">
              <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                id={searchId}
                type="search"
                value={query}
                disabled={!interactive}
                onChange={(event) => onQueryChange?.(event.target.value)}
                placeholder={search.placeholder}
                autoComplete="off"
                aria-describedby={statusId}
                className="min-h-12 w-full rounded-full border border-brand-border bg-brand-white py-3 pl-11 pr-12 text-base text-brand-text placeholder:text-brand-muted focus-visible:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => onQueryChange?.("")}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-brand-muted transition-colors hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary"
                >
                  <X aria-hidden="true" size={18} />
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {categories.length > 1 ? (
          <div role="group" aria-label={label} className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={category === ALL} disabled={!interactive} onClick={() => onCategoryChange?.(ALL)} className={chipClassName(category === ALL)}>
              All
              <span className="text-xs opacity-75">{total}</span>
            </button>
            {categories.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={category === item.slug}
                disabled={!interactive}
                onClick={() => onCategoryChange?.(item.slug)}
                className={chipClassName(category === item.slug)}
              >
                {item.name}
                <span className="text-xs opacity-75">{counts.get(item.slug) ?? 0}</span>
              </button>
            ))}
          </div>
        ) : null}

        <p id={statusId} role="status" aria-live="polite" className="text-sm text-brand-muted">
          {filtering
            ? `Showing ${shown} of ${total} ${total === 1 ? noun.one : noun.many}${categoryName ? ` in ${categoryName}` : ""}${words.length ? ` matching “${query.trim()}”` : ""}.`
            : `${total} ${total === 1 ? noun.one : noun.many}.${shown < total && hiddenItemsNote ? ` ${hiddenItemsNote}` : ""}`}
        </p>
      </div>

      {filtering && shown === 0 ? (
        <div className="mv-card mv-card-soft mt-8 flex flex-col items-center gap-3 px-6 py-12 text-center">
          <SearchX aria-hidden="true" size={28} className="text-brand-primary" />
          <p className="font-heading text-lg font-bold text-brand-primary">No {noun.many} match your filters</p>
          <p className="max-w-md text-sm leading-6 text-brand-muted">Try another search term or category.</p>
          <button
            type="button"
            onClick={clear}
            className="mt-2 inline-flex min-h-11 items-center rounded-full border-2 border-brand-primary px-5 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand-primary transition-colors hover:bg-brand-primary hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            Clear filters
          </button>
        </div>
      ) : (
        visibleGroups.map((group) =>
          // While filtering, a group with no matches steps aside rather than repeating "nothing found".
          filtering && group.visible.length === 0 && group.items.length > 0 ? null : (
            <section key={group.id} aria-labelledby={group.title ? `${statusId}-${group.id}` : undefined} className="mt-10 first-of-type:mt-8">
              {group.title ? (
                <h2 id={`${statusId}-${group.id}`} className="mb-6 flex items-center gap-3 font-heading text-2xl font-bold text-brand-primary sm:text-[1.75rem]">
                  <span aria-hidden="true" className="h-6 w-1 -skew-x-12 bg-brand-secondary" />
                  {group.title}
                </h2>
              ) : null}
              {group.visible.length ? (
                <ul className={gridClassName}>
                  {group.visible.map((item) => (
                    <li key={item.id} className="flex">
                      {item.content}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mv-card mv-card-soft px-6 py-8 text-sm leading-6 text-brand-muted">{group.emptyText}</p>
              )}
            </section>
          ),
        )
      )}
    </div>
  );
}

function useCollectionState(initialCategory: string, initialQuery: string, categories: { slug: string }[]) {
  const valid = (value: string) => (value === ALL || categories.some((item) => item.slug === value) ? value : ALL);
  const [category, setCategory] = useState(() => valid(initialCategory));
  const [query, setQuery] = useState(initialQuery);
  return { category, query, setCategory: (value: string) => setCategory(valid(value)), setQuery };
}

/** Filters kept in component state. */
export function CollectionBrowser(props: CollectionBrowserProps) {
  const state = useCollectionState(ALL, "", props.categories);
  return <CollectionView {...props} category={state.category} query={state.query} onCategoryChange={state.setCategory} onQueryChange={state.setQuery} />;
}

/**
 * Filters mirrored in the address (?category=…&q=…), so a filtered list can be linked to. Reads the
 * address, so render it inside <Suspense> with <CollectionBrowserFallback> as the fallback.
 */
export function UrlCollectionBrowser(props: CollectionBrowserProps) {
  const params = useSearchParams();
  const state = useCollectionState(params.get("category") ?? ALL, params.get("q") ?? "", props.categories);

  const { category, query } = state;

  // Mirror the filters into the address after each change. Writing from state (not from inside each
  // handler) keeps both values current when one action changes both, such as "Clear filters".
  useEffect(() => {
    const next = new URLSearchParams(window.location.search);
    if (category === ALL) next.delete("category");
    else next.set("category", category);
    if (query.trim()) next.set("q", query);
    else next.delete("q");
    const search = next.toString();
    const url = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`;
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [category, query]);

  return <CollectionView {...props} category={category} query={query} onCategoryChange={state.setCategory} onQueryChange={state.setQuery} />;
}

/** The unfiltered list with inactive controls, rendered until the address can be read. */
export function CollectionBrowserFallback(props: CollectionBrowserProps) {
  return <CollectionView {...props} category={ALL} query="" />;
}
