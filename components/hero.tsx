"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{
            y: [0, -30, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Announcement badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 text-secondary-foreground rounded-full border border-accent/30 mb-8"
        >
          <span className="w-2 h-2 bg-accent rounded-full" />
          <span className="text-sm font-medium">Now Available: Enterprise Plan</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight text-balance"
        >
          Secure Your Digital Future with Quantum-Grade Finance
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Decentralized asset management with military-grade encryption. Fast transfers, real-time insights, and
          complete transparency.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg rounded-full"
          >
            Get Started
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/5 px-8 py-6 text-lg rounded-full bg-transparent"
          >
            Connect Wallet
          </Button>
        </motion.div>

        {/* Hero Image */}
        <motion.div variants={itemVariants} className="relative w-full h-80 md:h-96 mb-8">
          <Image
            src="/quantum-encryption-digital-security-concept.jpg"
            alt="Quantum-grade security visualization"
            fill
            className="object-contain"
            priority
          />
        </motion.div>

        {/* Trust metrics */}
        <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 md:gap-8 pt-12 border-t border-border">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">$2.4B+</p>
            <p className="text-sm text-muted-foreground mt-1">Assets Secured</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">500K+</p>
            <p className="text-sm text-muted-foreground mt-1">Active Users</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">99.99%</p>
            <p className="text-sm text-muted-foreground mt-1">Uptime SLA</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
