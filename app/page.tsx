"use client"

import { useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Users, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"

const roasts = [
  {
    name: "Morning Ritual",
    description: "Light roast with bright citrus notes",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    name: "Afternoon Pause",
    description: "Medium roast with chocolate undertones",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    name: "Evening Reflection",
    description: "Dark roast with smoky, bold flavors",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    name: "Weekend Escape",
    description: "Single origin with floral aromatics",
    image: "/placeholder.svg?height=300&width=300",
  },
]

const partners = [
  "Brew & Beans Café",
  "The Daily Grind",
  "Artisan Coffee Co.",
  "Corner Café",
  "Urban Roasters",
  "The Coffee House",
]

export default function LandingPage() {
  const [missionHovered, setMissionHovered] = useState(false)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  return (
    <div className="min-h-screen bg-amber-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/80 to-orange-900/80 z-10" />
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/placeholder.svg?height=1080&width=1920')",
            y,
          }}
        />

        {/* Hero Content */}
        <div className="relative z-20 text-center text-white px-4">
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Sabbatical
          </motion.h1>
          <motion.h2
            className="text-2xl md:text-4xl font-light mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Coffee
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            Slow Down. Drink Up. Coffee for the Break You Deserve.
          </motion.p>
        </div>

        {/* Floating CTA */}
        <motion.div
          className="fixed bottom-8 right-8 z-30"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <Link href="/order">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white rounded-full px-8 py-6 text-lg shadow-2xl"
            >
              Order Beans
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card
              className="p-12 bg-white/80 backdrop-blur-sm border-0 shadow-xl cursor-pointer transition-all duration-500 hover:shadow-2xl"
              onMouseEnter={() => setMissionHovered(true)}
              onMouseLeave={() => setMissionHovered(false)}
            >
              <CardContent className="text-center">
                <Leaf className="h-16 w-16 text-green-600 mx-auto mb-6" />
                <h3 className="text-4xl font-bold text-amber-900 mb-6">Our Mission</h3>
                <motion.div
                  initial={{ height: "auto" }}
                  animate={{ height: missionHovered ? "auto" : "120px" }}
                  className="overflow-hidden"
                >
                  <p className="text-xl text-gray-700 leading-relaxed mb-4">
                    We believe in the power of pause. In a world that never stops, we source the finest beans from
                    sustainable farms around the world.
                  </p>
                  {missionHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-lg text-gray-600"
                    >
                      <p className="mb-4">
                        Our direct relationships with farmers ensure fair wages and sustainable practices. Each batch is
                        roasted in small quantities to preserve the unique characteristics of every origin.
                      </p>
                      <p>
                        From the highlands of Ethiopia to the mountains of Colombia, we bring you coffee that tells a
                        story of craftsmanship, community, and care.
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Our Roasts Section */}
      <section className="py-20 px-4 bg-amber-100/50">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            className="text-4xl font-bold text-center text-amber-900 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Our Roasts
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roasts.map((roast, index) => (
              <motion.div
                key={roast.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Card className="overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={roast.image || "/placeholder.svg"}
                      alt={roast.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-amber-900 mb-2">{roast.name}</h4>
                    <p className="text-gray-600">{roast.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Café Partners Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-12 bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="text-center">
                <Users className="h-16 w-16 text-amber-600 mx-auto mb-6" />
                <h3 className="text-4xl font-bold text-amber-900 mb-8">Café Partners</h3>
                <p className="text-xl text-gray-700 mb-8">
                  Trusted by cafés who share our commitment to quality and community
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {partners.map((partner, index) => (
                    <motion.div
                      key={partner}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="p-4 bg-amber-50 rounded-lg border border-amber-200 hover:bg-amber-100 transition-colors"
                    >
                      <p className="font-medium text-amber-900">{partner}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/wholesale">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white bg-transparent"
                    >
                      Become a Partner
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
