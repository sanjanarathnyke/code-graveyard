import { RepoLoadingSkeleton } from "@/components/GraveyardLoading";
import { SiteHeader } from "@/components/SiteHeader";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <RepoLoadingSkeleton />
    </div>
  );
}
