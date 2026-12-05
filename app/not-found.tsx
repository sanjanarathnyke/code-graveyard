import { GraveyardStateCard } from "@/components/GraveyardStateCard";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
        <GraveyardStateCard
          icon="🌫️"
          title="Lost in the Mist"
          description="We couldn't find that plot in the graveyard. Check the handle (make sure it starts with @) or search for a GitHub developer below."
          showSearch
          actionHref="/"
          actionLabel="Back to Gates"
        />
      </main>
    </div>
  );
}
