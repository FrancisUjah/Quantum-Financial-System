"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Shield, Lock, Eye, Zap } from "lucide-react"

const securityFeatures = [
  {
    title: "Quantum Encryption",
    description: "Post-quantum cryptography resistant to future computing threats.",
    icon: Lock,
  },
  {
    title: "Two-Factor Authentication",
    description: "Multi-layer authentication with biometric and time-based verification.",
    icon: Shield,
  },
  {
    title: "Immutable Ledger",
    description: "Cryptographically secured transaction history with audit trails.",
    icon: Eye,
  },
  {
    title: "Real-Time Monitoring",
    description: "24/7 security monitoring with instant threat detection and response.",
    icon: Zap,
  },
]

export default function Security() {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  const pulseVariants = {
    pulse: {
      boxShadow: ["0 0 0 0 rgba(var(--color-primary-rgb), 0.4)", "0 0 0 12px rgba(var(--color-primary-rgb), 0)"],
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
      },
    },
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
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Security You Can Trust</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built with institutional-grade security standards and continuously audited for vulnerabilities.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div key={index} variants={itemVariants}>
                <motion.div variants={pulseVariants} animate="pulse">
                  <Card className="p-6 bg-card border border-border text-center h-full">
                    <motion.div
                      className="mb-4 p-3 w-fit bg-primary/10 rounded-lg mx-auto"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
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
