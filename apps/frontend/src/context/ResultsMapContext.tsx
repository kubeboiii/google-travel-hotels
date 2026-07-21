"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type ResultsMapContextValue = {
  hoveredHotelId: string | null;
  setHoveredHotelId: (id: string | null) => void;
  selectedHotelId: string | null;
  setSelectedHotelId: (id: string | null) => void;
};

const ResultsMapContext = createContext<ResultsMapContextValue | null>(null);

export function ResultsMapProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [hoveredHotelId, setHoveredHotelId] = useState<string | null>(null);

  const selectedHotelId = searchParams.get("hotel");

  const setSelectedHotelId = useCallback(
    (id: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (id) {
        params.set("hotel", id);
      } else {
        params.delete("hotel");
      }
      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const value = useMemo(
    () => ({
      hoveredHotelId,
      setHoveredHotelId,
      selectedHotelId,
      setSelectedHotelId,
    }),
    [hoveredHotelId, selectedHotelId, setSelectedHotelId],
  );

  return (
    <ResultsMapContext.Provider value={value}>{children}</ResultsMapContext.Provider>
  );
}

export function useResultsMap() {
  const context = useContext(ResultsMapContext);
  if (!context) {
    throw new Error("useResultsMap must be used within ResultsMapProvider");
  }
  return context;
}
