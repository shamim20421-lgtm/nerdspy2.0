const env = {
  nextPublicSupabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  nextPublicSupabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  dataforseoLogin: process.env.DATAFORSEO_LOGIN,
  dataforseoPassword: process.env.DATAFORSEO_PASSWORD,
  rainforestApiKey: process.env.RAINFOREST_API_KEY,
  productDataProvider: process.env.PRODUCT_DATA_PROVIDER ?? "mock",
} as const;

export function isSupabaseConfigured() {
  return Boolean(env.nextPublicSupabaseUrl && env.nextPublicSupabaseAnonKey);
}

export function getProviderMode() {
  const mode = env.productDataProvider;
  if (mode === "dataforseo" || mode === "rainforest" || mode === "mock") {
    return mode;
  }
  return "mock";
}

export { env };
