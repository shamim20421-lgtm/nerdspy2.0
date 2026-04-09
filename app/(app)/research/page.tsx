import { ResearchSearchForm } from "@/components/research/research-search-form";
import { ResearchResults } from "@/components/research/research-results";
import { searchProducts } from "@/lib/research";

export default async function ResearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; type?: string; marketplace?: string }>;
}) {
  const params = await searchParams; // 🔥 FIX HERE

  const query = params.query?.trim() || "";
  const marketplace = params.marketplace || "US";

  let products: import("@/types/product").ProductResearchItem[] = [];

  if (query) {
    products = await searchProducts({
      query,
      marketplace,
    });
  }

  return (
    <div className="space-y-6">
      <ResearchSearchForm />
      <ResearchResults initialProducts={products} />
    </div>
  );
}