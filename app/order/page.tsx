"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Minus, Plus, ShoppingCart, CreditCard, Truck } from "lucide-react"
import { Navigation } from "@/components/navigation"

const coffees = [
  {
    id: 1,
    name: "Morning Ritual",
    description: "Light roast with bright citrus notes",
    tastingNotes: ["Citrus", "Floral", "Bright"],
    price: 18,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 2,
    name: "Afternoon Pause",
    description: "Medium roast with chocolate undertones",
    tastingNotes: ["Chocolate", "Nutty", "Smooth"],
    price: 20,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 3,
    name: "Evening Reflection",
    description: "Dark roast with smoky, bold flavors",
    tastingNotes: ["Smoky", "Bold", "Rich"],
    price: 22,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 4,
    name: "Weekend Escape",
    description: "Single origin with floral aromatics",
    tastingNotes: ["Floral", "Wine-like", "Complex"],
    price: 24,
    image: "/placeholder.svg?height=400&width=400",
  },
]

const grindTypes = ["Whole Bean", "French Press", "Pour Over", "Drip Coffee", "Espresso"]

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  grindType: string
  isSubscription: boolean
}

export default function OrderPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [checkoutStep, setCheckoutStep] = useState(0)

  const addToCart = (coffee: (typeof coffees)[0], grindType: string, isSubscription: boolean) => {
    const existingItem = cart.find(
      (item) => item.id === coffee.id && item.grindType === grindType && item.isSubscription === isSubscription,
    )

    if (existingItem) {
      setCart(cart.map((item) => (item === existingItem ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([
        ...cart,
        {
          id: coffee.id,
          name: coffee.name,
          price: coffee.price,
          quantity: 1,
          grindType,
          isSubscription,
        },
      ])
    }
  }

  const updateQuantity = (item: CartItem, newQuantity: number) => {
    if (newQuantity === 0) {
      setCart(cart.filter((cartItem) => cartItem !== item))
    } else {
      setCart(cart.map((cartItem) => (cartItem === item ? { ...cartItem, quantity: newQuantity } : cartItem)))
    }
  }

  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.isSubscription ? item.price * 0.9 : item.price
      return total + price * item.quantity
    }, 0)
  }

  const checkoutSteps = [
    { title: "Cart Review", icon: ShoppingCart },
    { title: "Shipping Info", icon: Truck },
    { title: "Payment", icon: CreditCard },
  ]

  return (
    <div className="min-h-screen bg-amber-50">
      <Navigation />

      <div className="pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-amber-900 mb-4">Order Premium Beans</h1>
            <p className="text-xl text-gray-700">Carefully roasted, thoughtfully sourced</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Coffee Grid */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {coffees.map((coffee, index) => (
                  <CoffeeCard key={coffee.id} coffee={coffee} index={index} onAddToCart={addToCart} />
                ))}
              </div>
            </div>

            {/* Sticky Cart Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="bg-white shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-amber-900">
                      <ShoppingCart className="h-5 w-5" />
                      Your Order
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {cart.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">Your cart is empty</p>
                    ) : (
                      <>
                        <div className="space-y-4 mb-6">
                          {cart.map((item, index) => (
                            <div key={index} className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-medium text-sm">{item.name}</h4>
                                <p className="text-xs text-gray-500">{item.grindType}</p>
                                {item.isSubscription && (
                                  <Badge variant="secondary" className="text-xs mt-1">
                                    Subscription (-10%)
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-6 w-6 p-0 bg-transparent"
                                  onClick={() => updateQuantity(item, item.quantity - 1)}
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="text-sm w-6 text-center">{item.quantity}</span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-6 w-6 p-0 bg-transparent"
                                  onClick={() => updateQuantity(item, item.quantity + 1)}
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <Separator className="my-4" />

                        <div className="flex justify-between items-center mb-6">
                          <span className="font-semibold">Total:</span>
                          <span className="font-bold text-lg">${getTotal().toFixed(2)}</span>
                        </div>

                        {checkoutStep === 0 && (
                          <Button className="w-full bg-amber-600 hover:bg-amber-700" onClick={() => setCheckoutStep(1)}>
                            Proceed to Checkout
                          </Button>
                        )}

                        {checkoutStep > 0 && (
                          <CheckoutFlow step={checkoutStep} onStepChange={setCheckoutStep} total={getTotal()} />
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CoffeeCard({
  coffee,
  index,
  onAddToCart,
}: {
  coffee: (typeof coffees)[0]
  index: number
  onAddToCart: (coffee: (typeof coffees)[0], grindType: string, isSubscription: boolean) => void
}) {
  const [grindType, setGrindType] = useState("Whole Bean")
  const [isSubscription, setIsSubscription] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="aspect-square overflow-hidden">
          <img
            src={coffee.image || "/placeholder.svg"}
            alt={coffee.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-semibold text-amber-900">{coffee.name}</h3>
            <span className="text-lg font-bold text-amber-600">${coffee.price}</span>
          </div>

          <p className="text-gray-600 mb-4">{coffee.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {coffee.tastingNotes.map((note) => (
              <Badge key={note} variant="outline" className="text-xs">
                {note}
              </Badge>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Grind Type</Label>
              <Select value={grindType} onValueChange={setGrindType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {grindTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id={`subscription-${coffee.id}`} checked={isSubscription} onCheckedChange={setIsSubscription} />
              <Label htmlFor={`subscription-${coffee.id}`} className="text-sm">
                Subscription (Save 10%)
              </Label>
            </div>

            <Button
              className="w-full bg-amber-600 hover:bg-amber-700"
              onClick={() => onAddToCart(coffee, grindType, isSubscription)}
            >
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function CheckoutFlow({
  step,
  onStepChange,
  total,
}: {
  step: number
  onStepChange: (step: number) => void
  total: number
}) {
  const [orderComplete, setOrderComplete] = useState(false)

  if (orderComplete) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-green-600 mb-2">Order Confirmed!</h3>
        <p className="text-sm text-gray-600">Your coffee will be roasted fresh and shipped within 2-3 business days.</p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-4">
      {step === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
          <h3 className="font-semibold">Shipping Information</h3>
          <Input placeholder="Full Name" />
          <Input placeholder="Address" />
          <div className="grid grid-cols-2 gap-2">
            <Input placeholder="City" />
            <Input placeholder="ZIP" />
          </div>
          <Button className="w-full bg-amber-600 hover:bg-amber-700" onClick={() => onStepChange(2)}>
            Continue to Payment
          </Button>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
          <h3 className="font-semibold">Payment Details</h3>
          <Input placeholder="Card Number" />
          <div className="grid grid-cols-2 gap-2">
            <Input placeholder="MM/YY" />
            <Input placeholder="CVC" />
          </div>
          <div className="bg-amber-50 p-3 rounded-lg">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-semibold">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <Button className="w-full bg-amber-600 hover:bg-amber-700" onClick={() => setOrderComplete(true)}>
            Complete Order
          </Button>
        </motion.div>
      )}
    </div>
  )
}
