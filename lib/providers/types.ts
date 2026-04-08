import type { ProductResearchItem, ProviderSearchParams } from "@/types/product";

export type ProductProvider = {
  source: "dataforseo" | "rainforest" | "mock";
  isConfigured: boolean;
  searchProducts(params: ProviderSearchParams): Promise<ProductResearchItem[]>;
  getProductByAsin(asin: string, marketplace: string): Promise<ProductResearchItem | null>;
};
