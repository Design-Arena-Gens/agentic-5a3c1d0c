'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import { cars } from "@/data/cars";

const makes = Array.from(new Set(cars.map((car) => car.make))).sort();
const bodyStyles = Array.from(new Set(cars.map((car) => car.bodyStyle))).sort();

export function QuickSearch() {
  const [selectedMake, setSelectedMake] = useState<string>("");
  const [selectedBody, setSelectedBody] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  const filtered = useMemo(() => {
    return cars
      .filter((car) => (selectedMake ? car.make === selectedMake : true))
      .filter((car) => (selectedBody ? car.bodyStyle === selectedBody : true))
      .filter((car) => (maxPrice ? car.price <= maxPrice : true))
      .slice(0, 3);
  }, [selectedMake, selectedBody, maxPrice]);

  return (
    <section className="mx-auto mt-16 max-w-6xl rounded-3xl border border-white/10 bg-white/5 p-8 text-white backdrop-blur">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-sm space-y-3">
          <h2 className="text-2xl font-semibold">Match with vehicles in minutes</h2>
          <p className="text-sm text-slate-300">
            Filter by make, body style, or price to see curated inventory instantly.
          </p>
        </div>
        <form className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-4">
          <label className="flex flex-col gap-2 text-sm">
            <span className="text-xs uppercase tracking-widest text-slate-300">
              Make
            </span>
            <select
              value={selectedMake}
              onChange={(event) => setSelectedMake(event.target.value)}
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            >
              <option value="">Any</option>
              {makes.map((make) => (
                <option key={make} value={make}>
                  {make}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span className="text-xs uppercase tracking-widest text-slate-300">
              Body style
            </span>
            <select
              value={selectedBody}
              onChange={(event) => setSelectedBody(event.target.value)}
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            >
              <option value="">Any</option>
              {bodyStyles.map((body) => (
                <option key={body} value={body}>
                  {body}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span className="text-xs uppercase tracking-widest text-slate-300">
              Max price
            </span>
            <input
              type="number"
              inputMode="numeric"
              value={maxPrice === "" ? "" : maxPrice}
              onChange={(event) =>
                setMaxPrice(event.target.value ? Number(event.target.value) : "")
              }
              placeholder="$80,000"
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
          </label>
          <div className="flex flex-col justify-end">
            <Link
              href={{
                pathname: "/inventory",
                query: {
                  make: selectedMake || undefined,
                  bodyStyle: selectedBody || undefined,
                  maxPrice: maxPrice || undefined,
                },
              }}
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              View all results
            </Link>
          </div>
        </form>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {filtered.map((car) => (
          <article
            key={car.id}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">{car.name}</h3>
              <span className="text-sm font-semibold text-emerald-400">
                ${car.price.toLocaleString()}
              </span>
            </div>
            <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
              {car.year} • {car.bodyStyle}
            </p>
            <ul className="mt-3 space-y-2 text-slate-300">
              {[car.fuelType, car.transmission, `${car.mileage.toLocaleString()} mi`].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-emerald-400">▹</span>
                    {item}
                  </li>
                ),
              )}
            </ul>
          </article>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full rounded-2xl border border-dashed border-white/20 bg-slate-900/50 p-6 text-center text-sm text-slate-300">
            Adjust filters to view available vehicles that match your criteria.
          </p>
        )}
      </div>
    </section>
  );
}
