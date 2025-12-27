"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Wallet } from "lucide-react"

export default function WalletConnect() {
  return (
    <section className="py-20 px-4">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
          Ready to Secure Your Assets?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
          Join thousands of users who trust quantum-grade security for their digital wealth management.
        </p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg rounded-full w-full sm:w-auto gap-2"
            >
              <Wallet className="w-5 h-5" />
              Connect Wallet
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/5 px-8 py-6 text-lg rounded-full w-full sm:w-auto bg-transparent"
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>

        <p className="text-sm text-muted-foreground mt-8">No credit card required. Setup takes less than 5 minutes.</p>
      </motion.div>
    </section>
  )
}
