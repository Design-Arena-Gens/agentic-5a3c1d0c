'use client';

import { useMemo, useState } from "react";
import type { Car } from "@/types";
import { InventoryFilters } from "@/components/inventory-filters";
import { CarCard } from "@/components/car-card";

interface InventoryExplorerProps {
  cars: Car[];
  initialFiltered: Car[];
}

export function InventoryExplorer({ cars, initialFiltered }: InventoryExplorerProps) {
  const [filteredCars, setFilteredCars] = useState(initialFiltered);

  const summary = useMemo(() => {
    if (filteredCars.length === 0) {
      return "No matches found";
    }
    const lowestPrice = Math.min(...filteredCars.map((car) => car.price));
    const newestYear = Math.max(...filteredCars.map((car) => car.year));
    return `${filteredCars.length} vehicles • from $${lowestPrice.toLocaleString()} • newest ${newestYear}`;
  }, [filteredCars]);

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <InventoryFilters cars={cars} onChange={setFilteredCars} />
      <div className="space-y-6">
        <div className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-white lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Available inventory</h2>
            <p className="text-sm text-slate-300">{summary}</p>
          </div>
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Nationwide delivery within 48 hours of purchase confirmation
          </p>
        </div>
        {filteredCars.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/20 bg-slate-900/40 p-12 text-center text-sm text-slate-300">
            <p>No vehicles match your filters. Try expanding your search criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
