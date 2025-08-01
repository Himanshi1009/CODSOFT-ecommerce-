import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <CardTitle className="text-2xl">Order Confirmed!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600">
            Thank you for your purchase! Your order has been confirmed and will be processed shortly.
          </p>
          <p className="text-sm text-gray-500">
            You'll receive a confirmation email with tracking information once your order ships.
          </p>
          <div className="space-y-2 pt-4">
            <Button asChild className="w-full">
              <Link href="/">Continue Shopping</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/profile">View Order History</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
