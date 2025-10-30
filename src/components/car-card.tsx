import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/types";

interface CarCardProps {
  car: Car;
  variant?: "default" | "compact";
}

export function CarCard({ car, variant = "default" }: CarCardProps) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 text-white transition hover:border-emerald-400/60 hover:shadow-emerald-500/20 ${
        variant === "compact" ? "" : "shadow-xl"
      }`}
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={car.image}
          alt={car.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 768px) 33vw, 100vw"
          priority={car.featured}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-widest">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {car.drivetrain}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-xl font-semibold">{car.name}</h3>
          <p className="text-xs uppercase tracking-widest text-slate-400">
            {car.year} • {car.bodyStyle} • {car.location}
          </p>
        </div>
        <p className="text-sm text-slate-300 line-clamp-3">{car.description}</p>
        <dl className="grid grid-cols-2 gap-4 text-sm text-slate-200">
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-400">
              Price
            </dt>
            <dd className="text-lg font-semibold text-emerald-400">
              ${car.price.toLocaleString()}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-400">
              Mileage
            </dt>
            <dd>{car.mileage.toLocaleString()} mi</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-400">
              Transmission
            </dt>
            <dd>{car.transmission}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-400">
              Fuel Type
            </dt>
            <dd>{car.fuelType}</dd>
          </div>
        </dl>
        <ul className="mt-auto space-y-2 text-sm text-slate-300">
          {car.highlights.slice(0, 3).map((highlight) => (
            <li key={highlight} className="flex items-center gap-2">
              <span className="text-emerald-400">▹</span>
              {highlight}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href={`mailto:info@drivesphere.com?subject=${encodeURIComponent(`I'm interested in the ${car.name}`)}`}
            className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Reserve now
          </Link>
          <Link
            href="#lead"
            className="text-sm font-medium text-emerald-300 underline-offset-4 hover:underline"
          >
            Request virtual tour
          </Link>
        </div>
      </div>
    </article>
  );
}
