"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "iitduproyash:starred";

export function useStarred() {
  const [starred, setStarred] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setStarred(new Set(parsed.filter((v): v is string => typeof v === "string")));
        }
      }
    } catch {
      // Ignore corrupt localStorage data
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
        const parsed = e.newValue ? JSON.parse(e.newValue) : [];
        if (Array.isArray(parsed)) {
          setStarred(new Set(parsed.filter((v): v is string => typeof v === "string")));
        }
      } catch {
        // Ignore
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleStarred = useCallback((id: string) => {
    setStarred((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  return { starred, toggleStarred };
}
