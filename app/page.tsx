import { Suspense } from "react"
import ProductGrid from "@/components/ProductGrid"
import Hero from "@/components/Hero"
import ProductFilters from "@/components/ProductFilters"
import { getProducts } from "@/lib/products"

export default async function Home({
  searchParams,
}: {
  searchParams: { category?: string; minPrice?: string; maxPrice?: string; search?: string }
}) {
  const products = await getProducts(searchParams)

  return (
    <div className="min-h-screen">
      <Hero />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64">
            <ProductFilters />
          </aside>
          <main className="flex-1">
            <Suspense fallback={<div>Loading products...</div>}>
              <ProductGrid products={products} />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  )
}
