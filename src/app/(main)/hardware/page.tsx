import { createClient } from "@/lib/supabase/server";
import HardwareNavbar from "@/components/layout/HardwareNavbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import type { Product } from "@/types";

export const revalidate = 60;

async function getProducts() {
  const supabase = await createClient();

  const [featured, bestSellers] = await Promise.all([
    supabase
      .from("products")
      .select("*")
      .eq("is_featured", true)
      .order("created_at", { ascending: false }),
    supabase
      .from("products")
      .select("*")
      .eq("is_best_seller", true)
      .order("created_at", { ascending: false }),
  ]);

  return {
    featuredProducts: (featured.data ?? []) as Product[],
    bestSellers: (bestSellers.data ?? []) as Product[],
  };
}

export default async function HardwarePage() {
  const { featuredProducts, bestSellers } = await getProducts();

  return (
    <>
      <HardwareNavbar />

      {/* Background Components - Grid + Noise */}
      <div className="fixed inset-0 -z-20 opacity-40 pointer-events-none"
           style={{
             backgroundImage: 'linear-gradient(to right, #F0F2F5 1px, transparent 1px), linear-gradient(to bottom, #F0F2F5 1px, transparent 1px)',
             backgroundSize: '50px 50px'
           }} />
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-[0.03]"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E")`
           }} />

      <main className="max-w-7xl mx-auto px-5 py-20">
        {/* Featured Products */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl font-bold mb-3 inline-block pb-1"
                style={{
                  background: 'linear-gradient(135deg, #212529 0%, #FF3B30 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              Featured Products
            </h2>
            <p className="text-lg" style={{ color: '#495057' }}>
              Our most popular industrial automation components
            </p>
          </div>

          {featuredProducts.length === 0 ? (
            <p className="text-center py-20" style={{ color: '#868E96' }}>No featured products yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2.5 px-8 py-4 rounded-md font-semibold text-white text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                   style={{
                     background: 'linear-gradient(135deg, #FF3B30, #E0352B)',
                     boxShadow: '0 8px 24px rgba(255, 59, 48, 0.3)'
                   }}>
              <i className="fas fa-eye"></i> View All Products
            </button>
          </div>
        </section>

        {/* Best Sellers */}
        <section className="py-20 -mx-5 px-5" style={{ backgroundColor: '#F8F9FA' }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-4xl font-bold mb-3 inline-block pb-1"
                  style={{
                    background: 'linear-gradient(135deg, #212529 0%, #FF3B30 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                Best Sellers
              </h2>
              <p className="text-lg" style={{ color: '#495057' }}>
                Top-rated industrial components by our customers
              </p>
            </div>

            {bestSellers.length === 0 ? (
              <p className="text-center py-20" style={{ color: '#868E96' }}>No best sellers yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {bestSellers.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}