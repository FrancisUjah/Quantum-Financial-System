"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Mail, CheckCircle, Wallet, BarChart3, ArrowRight } from "lucide-react"

const steps = [
  {
    number: 1,
    title: "Create Account",
    description: "Sign up with email and secure password authentication.",
    icon: Mail,
  },
  {
    number: 2,
    title: "Verify Identity",
    description: "Complete KYC verification with advanced biometric security.",
    icon: CheckCircle,
  },
  {
    number: 3,
    title: "Connect Wallet",
    description: "Link your preferred blockchain wallet securely.",
    icon: Wallet,
  },
  {
    number: 4,
    title: "Manage Assets",
    description: "Start trading, transferring, and managing your portfolio.",
    icon: BarChart3,
  },
]

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Get Started in 4 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground">
            Quick onboarding process designed for security and ease of use.
          </p>
        </motion.div>

        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon
            const isLast = index === steps.length - 1
            return (
              <div key={step.number}>
                <motion.div variants={itemVariants}>
                  <Card className="p-6 md:p-8 bg-card border border-border hover:border-primary/50 transition-colors">
                    <div className="flex gap-6 items-start">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full font-bold">
                          {step.number}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className="w-5 h-5 text-primary" />
                          <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                        </div>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
                {!isLast && (
                  <motion.div
                    className="flex justify-center py-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90" />
                  </motion.div>
                )}
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
