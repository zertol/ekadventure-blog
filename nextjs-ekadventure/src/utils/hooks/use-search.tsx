import { search } from "@/api/controllers/search";
import { useEffect, useRef, useState } from "react";
import { sanitizeSearchTerm } from "../data/helpers";
import { SearchResultType } from "@/types/search-result-type";

export const useSearch = (locale: string) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchLocale = locale || "en";

  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    let active = true;

    const id = setTimeout(async () => {
      controllerRef.current?.abort();
      controllerRef.current = new AbortController();
      try {
        const sanitizedQuery = sanitizeSearchTerm(query);
        const data = await search({ query: sanitizedQuery, locale: searchLocale });
        if (active) setResults(data.Result || []);
      } catch (e: any) {
        if (active && e.name !== "AbortError") setError(e.message || "Search error");
      } finally {
        if (active) setLoading(false);
      }
    }, 240);

    return () => {
      active = false;
      clearTimeout(id);
    };
  }, [query, searchLocale]);

  return { query, setQuery, results, loading, error };
};
