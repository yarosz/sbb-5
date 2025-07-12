"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Building2, Coffee, Users, Truck, Phone, Mail, MapPin, CheckCircle } from "lucide-react"
import { Navigation } from "@/components/navigation"

const pricingTiers = [
  {
    name: "Café Starter",
    minOrder: "25 lbs",
    discount: "15%",
    features: ["Monthly delivery", "Basic support", "Standard packaging"],
    price: "$15-20/lb",
  },
  {
    name: "Café Professional",
    minOrder: "50 lbs",
    discount: "20%",
    features: ["Bi-weekly delivery", "Priority support", "Custom packaging", "Staff training"],
    price: "$13-18/lb",
    popular: true,
  },
  {
    name: "Café Enterprise",
    minOrder: "100 lbs",
    discount: "25%",
    features: ["Weekly delivery", "Dedicated account manager", "Custom blends", "Marketing support"],
    price: "$11-16/lb",
  },
]

const benefits = [
  {
    icon: Coffee,
    title: "Premium Quality",
    description: "Ethically sourced, expertly roasted beans delivered fresh to your café",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Consistent delivery schedules to keep your café stocked",
  },
  {
    icon: Users,
    title: "Partnership Support",
    description: "Marketing materials, staff training, and ongoing business support",
  },
  {
    icon: Building2,
    title: "Custom Solutions",
    description: "Tailored blends and packaging to match your café's unique brand",
  },
]

export default function WholesalePage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
    address: "",
    businessType: "",
    currentVolume: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <Navigation />

      <div className="pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-amber-900 mb-4">Wholesale Partnership</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Join our community of café partners who share our commitment to quality coffee and mindful business
              practices
            </p>
          </motion.div>

          {/* Benefits Section */}
          <section className="mb-16">
            <motion.h2
              className="text-3xl font-bold text-center text-amber-900 mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Why Partner With Sabbatical Coffee?
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <benefit.icon className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-amber-900 mb-3">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Pricing Tiers */}
          <section className="mb-16">
            <motion.h2
              className="text-3xl font-bold text-center text-amber-900 mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Wholesale Pricing Tiers
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingTiers.map((tier, index) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className={`h-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 ${tier.popular ? "ring-2 ring-amber-400" : ""}`}
                  >
                    <CardHeader className="text-center">
                      {tier.popular && <Badge className="w-fit mx-auto mb-2 bg-amber-600">Most Popular</Badge>}
                      <CardTitle className="text-xl text-amber-900">{tier.name}</CardTitle>
                      <div className="text-2xl font-bold text-amber-600">{tier.price}</div>
                      <p className="text-sm text-gray-600">Minimum order: {tier.minOrder}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center mb-4">
                        <span className="text-lg font-semibold text-green-600">{tier.discount} off retail</span>
                      </div>
                      <ul className="space-y-2">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-amber-900">Get Started Today</CardTitle>
                  <p className="text-gray-600">Fill out the form below and we'll get back to you within 24 hours</p>
                </CardHeader>
                <CardContent>
                  {formSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-green-600 mb-2">Thank You!</h3>
                      <p className="text-gray-600">
                        We've received your inquiry and will contact you within 24 hours to discuss your wholesale
                        needs.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="businessName">Business Name *</Label>
                          <Input
                            id="businessName"
                            value={formData.businessName}
                            onChange={(e) => handleInputChange("businessName", e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="contactName">Contact Name *</Label>
                          <Input
                            id="contactName"
                            value={formData.contactName}
                            onChange={(e) => handleInputChange("contactName", e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="address">Business Address</Label>
                        <Input
                          id="address"
                          value={formData.address}
                          onChange={(e) => handleInputChange("address", e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="businessType">Business Type</Label>
                          <Select
                            value={formData.businessType}
                            onValueChange={(value) => handleInputChange("businessType", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="cafe">Café</SelectItem>
                              <SelectItem value="restaurant">Restaurant</SelectItem>
                              <SelectItem value="hotel">Hotel</SelectItem>
                              <SelectItem value="office">Office</SelectItem>
                              <SelectItem value="retail">Retail Store</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="currentVolume">Current Monthly Volume</Label>
                          <Select
                            value={formData.currentVolume}
                            onValueChange={(value) => handleInputChange("currentVolume", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select volume" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0-25">0-25 lbs</SelectItem>
                              <SelectItem value="25-50">25-50 lbs</SelectItem>
                              <SelectItem value="50-100">50-100 lbs</SelectItem>
                              <SelectItem value="100+">100+ lbs</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="message">Tell us about your business</Label>
                        <Textarea
                          id="message"
                          placeholder="What type of coffee experience are you looking to create? Any specific requirements or questions?"
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          rows={4}
                        />
                      </div>

                      <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700">
                        Submit Inquiry
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="bg-white shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-amber-900">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-600">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">wholesale@sabbaticalcoffee.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-gray-600">
                        123 Roastery Lane
                        <br />
                        Coffee City, CA 90210
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-amber-100 border-amber-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">Quick Facts</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Free delivery on orders over $200</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Net 30 payment terms available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Custom roast profiles available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>24-48 hour response time</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">Sample Program</h3>
                  <p className="text-gray-600 mb-4">
                    Not sure which roasts are right for your customers? We offer a sample program for potential
                    wholesale partners.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white bg-transparent"
                  >
                    Request Sample Pack
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
