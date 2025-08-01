export interface Product {
  _id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  category: string
  inStock: boolean
  rating?: number
  reviews?: number
}

export interface User {
  _id: string
  firstName: string
  lastName: string
  email: string
  createdAt: Date
}

export interface Order {
  _id: string
  userId: string
  items: Array<{
    productId: string
    quantity: number
    price: number
  }>
  total: number
  status: "pending" | "processing" | "shipped" | "delivered"
  shippingAddress: {
    firstName: string
    lastName: string
    address: string
    city: string
    zipCode: string
  }
  createdAt: Date
}
