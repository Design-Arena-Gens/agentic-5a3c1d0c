import { cars } from "@/data/cars";
import { CarCard } from "@/components/car-card";

export function FeaturedVehicles() {
  const featured = cars.filter((car) => car.featured).slice(0, 3);

  return (
    <section className="mx-auto mt-24 max-w-6xl text-white">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
            Featured this week
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Concierge-curated vehicles ready for driveway delivery
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-300">
          Each listing passes a 240-point inspection, includes a 7-day exchange window, and arrives with digital service history and warranty coverage.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {featured.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}
