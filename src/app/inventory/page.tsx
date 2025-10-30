import type { Metadata } from "next";
import { cars } from "@/data/cars";
import { InventoryExplorer } from "@/components/inventory-explorer";

export const metadata: Metadata = {
  title: "Inventory",
  description:
    "Explore DriveSphere's concierge-curated inventory including EVs, SUVs, trucks, and luxury vehicles ready for nationwide delivery.",
};

export default function InventoryPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 text-white">
      <header className="space-y-4">
        <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
          Inventory
        </p>
        <h1 className="text-4xl font-semibold">Certified vehicles ready for delivery</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Every vehicle is thoroughly inspected, digitally documented, and paired with tailored ownership plans. Filter by make, powertrain, or budget to find your next ride.
        </p>
      </header>

      <InventoryExplorer cars={cars} initialFiltered={[...cars].sort((a, b) => a.price - b.price)} />
    </div>
  );
}
