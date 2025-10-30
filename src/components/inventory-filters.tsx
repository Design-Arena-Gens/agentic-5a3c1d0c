'use client';

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import type { Car } from "@/types";

interface InventoryFiltersProps {
  cars: Car[];
  onChange: (cars: Car[]) => void;
}

const priceBrackets = [
  { label: "Under $30k", value: 30000 },
  { label: "Under $50k", value: 50000 },
  { label: "Under $80k", value: 80000 },
  { label: "All", value: null },
];

export function InventoryFilters({ cars, onChange }: InventoryFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [make, setMake] = useState(searchParams.get("make") || "");
  const [bodyStyle, setBodyStyle] = useState(
    searchParams.get("bodyStyle") || "",
  );
  const [maxPrice, setMaxPrice] = useState<number | null>(
    searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : null,
  );
  const [fuelType, setFuelType] = useState(searchParams.get("fuelType") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "priceAsc");

  const makes = useMemo(
    () => Array.from(new Set(cars.map((car) => car.make))).sort(),
    [cars],
  );
  const bodyStyles = useMemo(
    () => Array.from(new Set(cars.map((car) => car.bodyStyle))).sort(),
    [cars],
  );
  const fuelTypes = useMemo(
    () => Array.from(new Set(cars.map((car) => car.fuelType))).sort(),
    [cars],
  );

  const applyFilters = (
    nextMake = make,
    nextBody = bodyStyle,
    nextMax = maxPrice,
    nextFuel = fuelType,
    nextSort = sortBy,
  ) => {
    const filtered = cars
      .filter((car) => (nextMake ? car.make === nextMake : true))
      .filter((car) => (nextBody ? car.bodyStyle === nextBody : true))
      .filter((car) => (nextFuel ? car.fuelType === nextFuel : true))
      .filter((car) => (nextMax ? car.price <= nextMax : true))
      .sort((a, b) => {
        switch (nextSort) {
          case "priceDesc":
            return b.price - a.price;
          case "mileageAsc":
            return a.mileage - b.mileage;
          case "mileageDesc":
            return b.mileage - a.mileage;
          case "yearDesc":
            return b.year - a.year;
          case "priceAsc":
          default:
            return a.price - b.price;
        }
      });

    const params = new URLSearchParams();
    if (nextMake) params.set("make", nextMake);
    if (nextBody) params.set("bodyStyle", nextBody);
    if (nextFuel) params.set("fuelType", nextFuel);
    if (nextMax) params.set("maxPrice", String(nextMax));
    if (nextSort) params.set("sort", nextSort);
    router.replace(`/inventory?${params.toString()}`);
    onChange(filtered);
  };

  useEffect(() => {
    applyFilters(make, bodyStyle, maxPrice, fuelType, sortBy);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <aside className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-white">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        <button
          type="button"
          className="text-xs uppercase tracking-widest text-emerald-300"
          onClick={() => {
            setMake("");
            setBodyStyle("");
            setFuelType("");
            setMaxPrice(null);
            setSortBy("priceAsc");
            applyFilters("", "", null, "", "priceAsc");
          }}
        >
          Reset
        </button>
      </div>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-widest text-slate-400">
          Make
        </span>
        <select
          value={make}
          onChange={(event) => {
            const value = event.target.value;
            setMake(value);
            applyFilters(value);
          }}
          className="rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
        >
          <option value="">Any</option>
          {makes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-widest text-slate-400">
          Body style
        </span>
        <select
          value={bodyStyle}
          onChange={(event) => {
            const value = event.target.value;
            setBodyStyle(value);
            applyFilters(make, value);
          }}
          className="rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
        >
          <option value="">Any</option>
          {bodyStyles.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-widest text-slate-400">
          Fuel type
        </span>
        <select
          value={fuelType}
          onChange={(event) => {
            const value = event.target.value;
            setFuelType(value);
            applyFilters(make, bodyStyle, maxPrice, value);
          }}
          className="rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
        >
          <option value="">Any</option>
          {fuelTypes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <div className="space-y-2 text-sm">
        <span className="text-xs uppercase tracking-widest text-slate-400">
          Price ceiling
        </span>
        <div className="grid gap-2">
          {priceBrackets.map((bracket) => (
            <button
              key={bracket.label}
              type="button"
              onClick={() => {
                setMaxPrice(bracket.value);
                applyFilters(make, bodyStyle, bracket.value, fuelType);
              }}
              className={`rounded-xl border border-white/10 px-4 py-2 text-left transition hover:border-emerald-400/60 hover:text-emerald-300 ${
                bracket.value === maxPrice ? "border-emerald-400/60 text-emerald-300" : ""
              }`}
            >
              {bracket.label}
            </button>
          ))}
        </div>
      </div>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-widest text-slate-400">
          Sort by
        </span>
        <select
          value={sortBy}
          onChange={(event) => {
            const value = event.target.value;
            setSortBy(value);
            applyFilters(make, bodyStyle, maxPrice, fuelType, value);
          }}
          className="rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
        >
          <option value="priceAsc">Price: Low to high</option>
          <option value="priceDesc">Price: High to low</option>
          <option value="mileageAsc">Mileage: Low to high</option>
          <option value="mileageDesc">Mileage: High to low</option>
          <option value="yearDesc">Year: Newest first</option>
        </select>
      </label>
    </aside>
  );
}
