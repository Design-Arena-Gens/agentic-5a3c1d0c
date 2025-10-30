import { FeaturedVehicles } from "@/components/featured-vehicles";
import { Hero } from "@/components/hero";
import { LeadForm } from "@/components/lead-form";
import { QuickSearch } from "@/components/quick-search";
import { Testimonials } from "@/components/testimonials";
import { ValueProps } from "@/components/value-props";

export default function Home() {
  return (
    <main className="space-y-24">
      <Hero />
      <QuickSearch />
      <FeaturedVehicles />
      <ValueProps />
      <Testimonials />
      <LeadForm />
    </main>
  );
}
