import type { Product } from "./types"

// Mock product data - in a real app, this would come from your MongoDB database
const mockProducts: Product[] = [
  {
    _id: "1",
    name: "Wireless Bluetooth Headphones",
    description: "Premium quality wireless headphones with noise cancellation",
    price: 16599,
    originalPrice: 20749,
    discount: 20,
    image: "",
    category: "Electronics",
    inStock: true,
    rating: 4.5,
    reviews: 128,
  },
  {
    _id: "2",
    name: "Smart Fitness Watch",
    description: "Track your fitness goals with this advanced smartwatch",
    price: 24899,
    image: "",
    category: "Electronics",
    inStock: true,
    rating: 4.3,
    reviews: 89,
  },
  {
    _id: "3",
    name: "Organic Cotton T-Shirt",
    description: "Comfortable and sustainable organic cotton t-shirt",
    price: 2499,
    originalPrice: 3319,
    discount: 25,
    image: "",
    category: "Clothing",
    inStock: true,
    rating: 4.7,
    reviews: 203,
  },
  {
    _id: "4",
    name: "Portable Laptop Stand",
    description: "Ergonomic laptop stand for better posture and productivity",
    price: 4149,
    image: "",
    category: "Electronics",
    inStock: true,
    rating: 4.4,
    reviews: 67,
  },
  {
    _id: "5",
    name: "Ceramic Coffee Mug Set",
    description: "Beautiful handcrafted ceramic mugs, set of 4",
    price: 3319,
    image: "",
    category: "Home & Garden",
    inStock: true,
    rating: 4.6,
    reviews: 145,
  },
  {
    _id: "6",
    name: "Yoga Mat Premium",
    description: "Non-slip premium yoga mat for all your workout needs",
    price: 6639,
    originalPrice: 8299,
    discount: 20,
    image: "",
    category: "Sports",
    inStock: true,
    rating: 4.8,
    reviews: 312,
  },
  {
    _id: "7",
    name: "LED Desk Lamp",
    description: "Adjustable LED desk lamp with multiple brightness levels",
    price: 7469,
    image: "",
    category: "Home & Garden",
    inStock: true,
    rating: 4.2,
    reviews: 78,
  },
  {
    _id: "8",
    name: "Wireless Phone Charger",
    description: "Fast wireless charging pad compatible with all Qi devices",
    price: 2904,
    image: "",
    category: "Electronics",
    inStock: true,
    rating: 4.1,
    reviews: 156,
  },
]

export async function getProducts(filters?: {
  category?: string
  minPrice?: string
  maxPrice?: string
  search?: string
}): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  let filteredProducts = [...mockProducts]

  if (filters?.search) {
    const searchTerm = filters.search.toLowerCase()
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm),
    )
  }

  if (filters?.category) {
    const categories = filters.category.split(",")
    filteredProducts = filteredProducts.filter((product) => categories.includes(product.category))
  }

  if (filters?.minPrice) {
    const minPrice = Number.parseFloat(filters.minPrice)
    filteredProducts = filteredProducts.filter((product) => product.price >= minPrice)
  }

  if (filters?.maxPrice) {
    const maxPrice = Number.parseFloat(filters.maxPrice)
    filteredProducts = filteredProducts.filter((product) => product.price <= maxPrice)
  }

  return filteredProducts
}

export async function getProductById(id: string): Promise<Product | null> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockProducts.find((product) => product._id === id) || null
}
