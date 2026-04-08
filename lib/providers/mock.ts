import { mockProducts } from "@/lib/data/mock-products";
import type { ProductProvider } from "@/lib/providers/types";

export const mockProvider: ProductProvider = {
  source: "mock",
  isConfigured: true,
  async searchProducts({ query, type, marketplace }) {
    const needle = query.trim().toLowerCase();
    const filtered = mockProducts.filter((item) => {
      if (item.marketplace !== marketplace) return false;
      if (type === "asin") return item.asin.toLowerCase().includes(needle);
      return [item.title, item.brand, item.category].some((value) =>
        value?.toLowerCase().includes(needle),
      );
    });

    return filtered.length > 0 ? filtered : mockProducts.filter((item) => item.marketplace === marketplace);
  },
  async getProductByAsin(asin, marketplace) {
    return (
      mockProducts.find(
        (item) => item.asin.toLowerCase() === asin.toLowerCase() && item.marketplace === marketplace,
      ) ?? null
    );
  },
};
