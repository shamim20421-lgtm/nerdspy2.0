import { ProductCard } from "@/components/research/product-card";
import { Badge } from "@/components/ui/badge";
import { getSavedProducts } from "@/lib/data/dashboard";

export default async function SavedProductsPage() {
  const products = await getSavedProducts();

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="outline">Saved products</Badge>
        <h1 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-ink">Your bookmark vault</h1>
      </div>
      <div className="grid gap-5">
        {products.map((product) => (
          <ProductCard key={product.asin} product={product} />
        ))}
      </div>
    </div>
  );
}
