"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Lock, Zap, Eye, Shield, TrendingUp, Network } from "lucide-react"

const features = [
  {
    title: "Secure Asset Vault",
    description: "Military-grade encryption with quantum-resistant algorithms protecting your digital assets.",
    icon: Lock,
  },
  {
    title: "Multi-Currency Support",
    description: "Manage multiple cryptocurrencies and digital assets in one unified interface.",
    icon: Network,
  },
  {
    title: "High-Speed Transfers",
    description: "Lightning-fast transactions with minimal fees and real-time confirmation.",
    icon: Zap,
  },
  {
    title: "Decentralized Ledger",
    description: "Fully transparent blockchain verification with immutable transaction records.",
    icon: TrendingUp,
  },
  {
    title: "Real-Time Insights",
    description: "Advanced analytics and portfolio tracking with predictive market analysis.",
    icon: Eye,
  },
  {
    title: "Enterprise Security",
    description: "Institutional-grade security protocols with comprehensive audit trails.",
    icon: Shield,
  },
]

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const cardHoverVariants = {
    initial: { y: 0 },
    hover: { y: -8, transition: { duration: 0.3 } },
  }

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Enterprise-Grade Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to securely manage and grow your digital assets.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div key={index} variants={itemVariants}>
                <motion.div initial="initial" whileHover="hover" variants={cardHoverVariants}>
                  <Card className="p-8 bg-card border border-border hover:border-primary/50 transition-colors">
                    <div className="mb-4 p-3 w-fit bg-primary/10 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </Card>
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
